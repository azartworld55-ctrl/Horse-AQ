#!/usr/bin/env python3
"""Horse-AQ v2.0 generator: layered blueprints -> .mcstructure + worldgen.

Outputs:
- tools/blueprints/<name>.json           (layered JSON blueprints, editable)
- packs/behavior_pack/structures/hs/<name>.mcstructure
- packs/behavior_pack/structures/hs/<name>_clear.mcstructure (event cleanup)
- packs/behavior_pack/features/hs_<name>.json
- packs/behavior_pack/feature_rules/hs_<name>_rule.json
- packs/behavior_pack/blocks/hs_altar_*.json + items + loot tables + textures
- packs/behavior_pack/items/hs_map_*.json + textures + lang entries
- src/structures_meta.json               (sizes and Russian titles for scripts)
- packs/resource_pack/textures/{item,terrain}_texture.json (appended)

Run after tools/gen_breeds.py: python3 tools/gen_structures.py
"""
import json
import math
import pathlib
import shutil
import struct

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
BP = ROOT / "packs/behavior_pack"
RP = ROOT / "packs/resource_pack"
NS = "hs"
BP_STRUCT = BP / "structures" / NS
BLUEPRINTS = ROOT / "tools/blueprints"
META_OUT = ROOT / "src/structures_meta.json"

PALETTE_VERSION = 18168865  # 1.21.60.33


# ---------------------------------------------------------------------------
# Minimal little-endian NBT writer (Bedrock .mcstructure, format_version 1)
# ---------------------------------------------------------------------------

class Tag:
    type_id = 0

    def payload(self):
        raise NotImplementedError

    def named(self, name: bytes):
        return bytes([self.type_id]) + struct.pack("<H", len(name)) + name + self.payload()


class Byte(Tag):
    type_id = 1

    def __init__(self, v):
        self.v = v

    def payload(self):
        return struct.pack("<b", self.v)


class Short(Tag):
    type_id = 2

    def __init__(self, v):
        self.v = v

    def payload(self):
        return struct.pack("<h", self.v)


class Int(Tag):
    type_id = 3

    def __init__(self, v):
        self.v = v

    def payload(self):
        return struct.pack("<i", self.v)


class Long(Tag):
    type_id = 4

    def __init__(self, v):
        self.v = v

    def payload(self):
        return struct.pack("<q", self.v)


class Float(Tag):
    type_id = 5

    def __init__(self, v):
        self.v = v

    def payload(self):
        return struct.pack("<f", self.v)


class Double(Tag):
    type_id = 6

    def __init__(self, v):
        self.v = v

    def payload(self):
        return struct.pack("<d", self.v)


class String(Tag):
    type_id = 8

    def __init__(self, v):
        self.v = v

    def payload(self):
        b = self.v.encode("utf-8")
        return struct.pack("<H", len(b)) + b


class List(Tag):
    type_id = 9

    def __init__(self, elem_type, items):
        self.elem_type = elem_type
        self.items = items

    def payload(self):
        return struct.pack("<Bi", self.elem_type, len(self.items)) + b"".join(i.payload() for i in self.items)


class Compound(Tag):
    type_id = 10

    def __init__(self, value=None):
        self.value = value or {}

    def payload(self):
        out = b""
        for k, v in self.value.items():
            kb = k.encode("utf-8") if isinstance(k, str) else k
            out += v.named(kb)
        return out + b"\x00"


class IntArray(Tag):
    type_id = 11

    def __init__(self, vals):
        self.vals = vals

    def payload(self):
        return struct.pack("<i", len(self.vals)) + struct.pack("<" + "i" * len(self.vals), *self.vals)


def nbt_root(size, block_indices, palette, block_pos_data, entities):
    pal = []
    for name in palette:
        pal.append(Compound({
            "name": String(name),
            "states": Compound({}),
            "version": Int(PALETTE_VERSION),
        }))
    default = Compound({
        "block_palette": List(10, pal),
        "block_position_data": Compound(block_pos_data),
    })
    structure = Compound({
        "block_indices": List(9, [List(3, [Int(i) for i in layer]) for layer in block_indices]),
        "entities": List(10, entities),
        "palette": Compound({"default": default}),
    })
    root = Compound({
        "format_version": Int(1),
        "size": List(3, [Int(size[0]), Int(size[1]), Int(size[2])]),
        "structure": structure,
        "structure_world_origin": List(3, [Int(0), Int(0), Int(0)]),
    })
    return root.named(b"")


def chest_entity_data(loot, x, y, z):
    items = []
    for slot, (item_id, count) in enumerate(loot):
        items.append(Compound({
            "Name": String(item_id),
            "Count": Byte(min(64, count)),
            "Damage": Short(0),
            "Slot": Byte(slot),
            "WasPickedUp": Byte(0),
        }))
    return Compound({
        "id": String("Chest"),
        "x": Int(x),
        "y": Int(y),
        "z": Int(z),
        "Findable": Byte(0),
        "IsMovable": Byte(1),
        "Items": List(10, items),
    })


# ---------------------------------------------------------------------------
# Blueprint grid + layered JSON export
# ---------------------------------------------------------------------------

class Grid:
    def __init__(self, name, title, w, h, d):
        self.name = name
        self.title = title
        self.w = w
        self.h = h
        self.d = d
        self.cells = {}
        self.chests = []  # (x, y, z, [(id, n)], ...)
        self.entities = []  # dicts {id, pos:[x,y,z], rot:[yaw,pitch]}
        self.uid = 1

    def set(self, x, y, z, block):
        if block is None:
            return
        x, y, z = int(x), int(y), int(z)
        if 0 <= x < self.w and 0 <= y < self.h and 0 <= z < self.d:
            if block == "minecraft:air":
                self.cells.pop((x, y, z), None)
            else:
                self.cells[(x, y, z)] = block

    def get(self, x, y, z):
        return self.cells.get((int(x), int(y), int(z)), "minecraft:air")

    def fill(self, x0, y0, z0, x1, y1, z1, block):
        for x in range(min(x0, x1), max(x0, x1) + 1):
            for y in range(min(y0, y1), max(y0, y1) + 1):
                for z in range(min(z0, z1), max(z0, z1) + 1):
                    self.set(x, y, z, block)

    def hollow(self, x0, y0, z0, x1, y1, z1, block, walls=True, floor=True, roof=True):
        for x in range(min(x0, x1), max(x0, x1) + 1):
            for y in range(min(y0, y1), max(y0, y1) + 1):
                for z in range(min(z0, z1), max(z0, z1) + 1):
                    on_x = x in (x0, x1)
                    on_z = z in (z0, z1)
                    on_y0 = y == y0
                    on_y1 = y == y1
                    if on_y0 and not floor:
                        continue
                    if on_y1 and not roof:
                        continue
                    if on_x or on_z:
                        if walls or on_y0 or on_y1:
                            self.set(x, y, z, block)

    def ring(self, y, x0, z0, x1, z1, block):
        for x in range(x0, x1 + 1):
            self.set(x, y, z0, block)
            self.set(x, y, z1, block)
        for z in range(z0, z1 + 1):
            self.set(x0, y, z, block)
            self.set(x1, y, z, block)

    def pillar(self, x, z, y0, y1, block):
        for y in range(y0, y1 + 1):
            self.set(x, y, z, block)

    def chest(self, x, y, z, loot):
        self.set(x, y, z, "minecraft:chest")
        self.chests.append((x, y, z, loot))

    def entity(self, entity_id, x, y, z, yaw=0.0, pitch=0.0):
        self.entities.append({"id": entity_id, "pos": [float(x), float(y), float(z)], "rot": [float(yaw), float(pitch)]})

    def layers(self):
        """Returns layers[y][z][x] as palette chars."""
        chars = {}
        rev = {}
        next_char = 0
        alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@$%&*+=?!~"
        for cell in self.cells.values():
            if cell not in chars:
                chars[cell] = alphabet[next_char] if next_char < len(alphabet) else f"<{next_char}>"
                rev[chars[cell]] = cell
                next_char += 1
        layers = []
        for y in range(self.h):
            rows = []
            for z in range(self.d):
                row = []
                for x in range(self.w):
                    row.append(chars.get(self.get(x, y, z), " "))
                rows.append("".join(row))
            layers.append(rows)
        return layers, rev

    def to_blueprint(self):
        layers, rev = self.layers()
        return {
            "name": self.name,
            "title": self.title,
            "size": [self.w, self.h, self.d],
            "palette": rev,
            "layers": layers,
            "chests": [{"pos": [x, y, z], "loot": [[i, n] for i, n in loot]} for x, y, z, loot in self.chests],
            "entities": self.entities,
        }


def write_mcstructure(grid, path):
    palette = []
    index_of = {}

    def pidx(block):
        if block not in index_of:
            index_of[block] = len(palette)
            palette.append(block)
        return index_of[block]

    # palette index of air is always 0
    pidx("minecraft:air")
    n = grid.w * grid.h * grid.d
    layer0 = [0] * n
    layer1 = [-1] * n
    pos_data = {}
    chest_by_pos = {(x, y, z): loot for x, y, z, loot in grid.chests}
    for x in range(grid.w):
        for y in range(grid.h):
            for z in range(grid.d):
                idx = x * (grid.h * grid.d) + y * grid.d + z
                block = grid.get(x, y, z)
                layer0[idx] = pidx(block)
                if block == "minecraft:chest":
                    loot = chest_by_pos.get((x, y, z), [])
                    pos_data[str(idx)] = Compound({
                        "block_entity_data": chest_entity_data(loot, x, y, z),
                    })
    entities = []
    for ent in grid.entities:
        px, py, pz = ent["pos"]
        entities.append(Compound({
            "identifier": String(ent["id"]),
            "Pos": List(5, [Float(px), Float(py), Float(pz)]),
            "Rotation": List(5, [Float(ent["rot"][0]), Float(ent["rot"][1])]),
            "UniqueID": Long(grid.uid),
        }))
        grid.uid += 1
    data = nbt_root([grid.w, grid.h, grid.d], [layer0, layer1], palette, pos_data, entities)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    return len(data)


def write_clear_structure(size, path):
    """All-air template (floor kept): size is [w, h-1, d] placed at y+1."""
    w, h, d = size[0], max(1, size[1] - 1), size[2]
    n = w * h * d
    root = nbt_root(
        [w, h, d],
        [[0] * n, [-1] * n],
        ["minecraft:air"],
        {},
        [],
    )
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(root)


# ---------------------------------------------------------------------------
# Structures
# ---------------------------------------------------------------------------

S = "minecraft:"

def build_royal_stable():
    g = Grid("royal_stable", "Королевская конюшня", 25, 12, 17)
    # floor + foundation
    g.fill(0, 0, 0, 24, 0, 16, S + "stone_bricks")
    g.fill(11, 0, 0, 13, 0, 5, S + "oak_planks")
    # lower walls and upper walls
    g.hollow(1, 1, 1, 23, 10, 15, S + "spruce_planks", walls=True, floor=False, roof=False)
    for y in (1, 2):
        g.hollow(1, y, 1, 23, y, 15, S + "stone_bricks", walls=True, floor=False, roof=False)
    # corner logs
    for x, z in ((1, 1), (23, 1), (1, 15), (23, 15), (1, 8), (23, 8), (12, 1), (12, 15)):
        g.pillar(x, z, 1, 10, S + "dark_oak_log")
    # door
    g.fill(11, 1, 1, 13, 3, 1, "minecraft:air")
    g.fill(11, 4, 1, 13, 4, 1, S + "dark_oak_slab")
    # windows
    for x in (4, 8, 16, 20):
        for y in (3, 4):
            g.set(x, y, 1, S + "glass_pane")
            g.set(x, y, 15, S + "glass_pane")
    for z in (5, 11):
        for y in (3, 4):
            g.set(1, y, z, S + "glass_pane")
            g.set(23, y, z, S + "glass_pane")
    # second floor slab
    g.fill(2, 5, 2, 22, 5, 14, S + "spruce_planks")
    g.fill(4, 5, 4, 8, 5, 8, "minecraft:air")  # hay tower shaft
    # upper windows
    for x in (5, 9, 15, 19):
        for y in (7, 8):
            g.set(x, y, 1, S + "glass_pane")
            g.set(x, y, 15, S + "glass_pane")
    # roof
    g.fill(0, 10, 0, 24, 10, 16, S + "dark_oak_slab")
    g.fill(2, 11, 2, 22, 11, 14, S + "dark_oak_planks")
    g.fill(6, 11, 6, 18, 11, 10, S + "dark_oak_slab")
    # hay tower (left corner), rises above the roof
    g.fill(1, 1, 1, 4, 10, 4, S + "hay_block")
    for y in (1, 10):
        g.fill(1, y, 1, 4, y, 4, S + "stone_bricks")
    g.fill(1, 11, 1, 4, 11, 4, S + "spruce_slab")
    # balcony
    g.fill(8, 5, 0, 16, 5, 0, S + "spruce_slab")
    for x in range(8, 17, 2):
        g.set(x, 6, 0, S + "oak_fence")
    g.fill(8, 6, 0, 16, 6, 0, S + "oak_fence")
    # inner stalls and care
    for x in (4, 8, 12):
        g.set(x, 1, 14, "hs:stall")
    g.set(16, 1, 14, "hs:stall")
    g.set(16, 1, 13, S + "red_carpet")
    g.set(6, 1, 12, "hs:feed_trough")
    g.set(10, 1, 12, "hs:water_trough")
    g.set(14, 1, 13, "hs:salt_lick")
    g.set(18, 1, 13, "hs:saddle_rack")
    g.entity("hs:andalusian", 16.5, 1.0, 14.5, 180.0)
    # forge room (right side)
    g.fill(19, 1, 2, 19, 4, 7, S + "cobblestone_wall")
    g.set(19, 1, 5, "minecraft:air")
    g.set(19, 2, 5, "minecraft:air")
    g.set(19, 3, 5, "minecraft:air")
    g.set(21, 1, 3, S + "anvil")
    g.set(22, 1, 3, S + "grindstone")
    g.set(21, 1, 5, S + "campfire")
    g.set(22, 1, 6, S + "barrel")
    g.chest(21, 1, 6, [
        ["hs:map_royal_stable", 1],
        ["minecraft:emerald", 6],
        ["hs:veltrap_red", 1],
        ["hs:iron_horseshoe", 2],
        ["hs:sugar_cube", 3],
    ])
    g.entity("hs:farrier", 21.5, 1.0, 4.5, 0.0)
    # upstairs chest
    g.chest(20, 6, 12, [
        ["minecraft:golden_apple", 2],
        ["hs:oat_mash", 3],
        ["hs:map_mill", 1],
    ])
    g.set(3, 1, 12, S + "barrel")
    g.set(3, 2, 12, S + "lantern")
    return g


def build_water_mill():
    g = Grid("water_mill", "Водяная мельница и овсяная ферма", 25, 8, 17)
    g.fill(0, 0, 0, 24, 0, 16, S + "grass_block")
    # mill house
    g.fill(1, 0, 1, 9, 0, 9, S + "cobblestone")
    g.hollow(1, 1, 1, 9, 5, 9, S + "oak_planks", walls=True, floor=False, roof=False)
    g.hollow(1, 2, 1, 9, 2, 9, S + "cobblestone", walls=True, floor=False, roof=False)
    g.fill(4, 1, 1, 6, 3, 1, "minecraft:air")
    for x, z in ((1, 1), (9, 1), (1, 9), (9, 9)):
        g.pillar(x, z, 1, 5, S + "oak_log")
    g.set(2, 3, 9, S + "glass_pane")
    g.set(8, 3, 9, S + "glass_pane")
    g.fill(0, 6, 0, 10, 6, 10, S + "spruce_slab")
    g.fill(2, 7, 2, 8, 7, 8, S + "spruce_planks")
    g.set(4, 1, 5, S + "barrel")
    g.chest(6, 1, 7, [["hs:oat_seeds", 8], ["hs:oats", 12], ["hs:map_mill", 1]])
    g.set(7, 1, 3, S + "grindstone")
    # water wheel on the east wall
    for (dx, dy) in [(0, -2), (1, -1), (2, 0), (1, 1), (0, 2), (-1, 1), (-2, 0), (-1, -1)]:
        g.set(10 + dx, 4 + dy, 5, S + "oak_planks" if (dx + dy) % 2 == 0 else S + "dark_oak_fence")
    g.set(10, 4, 5, S + "oak_log")
    for dy in range(1, 7):
        g.set(11, dy, 5, S + "water")
    # oat field
    g.fill(12, 0, 2, 23, 0, 12, S + "farmland")
    for x in range(12, 24):
        for z in range(2, 13):
            if (x + z) % 2 == 0:
                g.set(x, 1, z, "hs:oat_crop")
    for x in range(11, 25):
        g.set(x, 1, 1, S + "oak_fence")
        g.set(x, 1, 13, S + "oak_fence")
    for z in range(1, 14):
        g.set(11, 1, z, S + "oak_fence")
    g.set(11, 1, 7, "hs:paddock_gate")
    g.set(11, 1, 8, "hs:paddock_gate")
    # barn (south-east)
    g.fill(14, 0, 13, 23, 0, 15, S + "oak_planks")
    g.hollow(14, 1, 13, 23, 4, 15, S + "oak_planks", walls=True, floor=False, roof=False)
    g.fill(14, 5, 13, 23, 5, 15, S + "dark_oak_slab")
    g.fill(18, 1, 13, 19, 2, 13, "minecraft:air")
    g.set(15, 1, 14, S + "hay_block")
    g.set(16, 1, 14, S + "hay_block")
    g.set(22, 1, 14, S + "barrel")
    g.chest(21, 1, 15, [["hs:oat_sheaf", 4], ["hs:sugar_cube", 2], ["hs:saddle_pack", 1]])
    # plow and working heavy horses
    g.entity("hs:plow", 17.5, 0.0, 5.5, 90.0)
    g.entity("hs:shire", 15.5, 0.0, 5.5, 90.0)
    g.entity("hs:clydesdale", 19.5, 0.0, 5.5, 90.0)
    # farm path
    g.fill(1, 0, 10, 10, 0, 11, S + "coarse_dirt")
    return g


def build_caravanserai():
    g = Grid("caravanserai", "Пустынный караван-сарай", 25, 10, 25)
    g.fill(0, 0, 0, 24, 0, 24, S + "smooth_sandstone")
    # outer walls
    g.hollow(0, 1, 0, 24, 5, 24, S + "sandstone", walls=True, floor=False, roof=False)
    g.hollow(0, 2, 0, 24, 2, 24, S + "terracotta", walls=True, floor=False, roof=False)
    for x, z in ((0, 0), (24, 0), (0, 24), (24, 24)):
        g.pillar(x, z, 1, 7, S + "cut_sandstone")
        g.set(x, 8, z, S + "chiseled_sandstone")
    # top trim
    g.ring(5, 0, 0, 24, 24, S + "sandstone_slab")
    for x in range(0, 25, 2):
        g.set(x, 6, 0, S + "sandstone")
        g.set(x, 6, 24, S + "sandstone")
    for z in range(0, 25, 2):
        g.set(0, 6, z, S + "sandstone")
        g.set(24, 6, z, S + "sandstone")
    # gate
    g.fill(10, 1, 0, 14, 4, 0, "minecraft:air")
    g.fill(10, 5, 0, 14, 5, 0, S + "chiseled_sandstone")
    # inner arcade
    for x, z in ((4, 4), (20, 4), (4, 20), (20, 20), (12, 4), (4, 12), (20, 12)):
        g.pillar(x, z, 1, 4, S + "sandstone")
        g.set(x, 5, z, S + "sandstone_slab")
    # palms
    for (x, z) in ((2, 2), (22, 2), (2, 22), (22, 22)):
        g.pillar(x, z, 1, 5, S + "jungle_log")
        for dx, dz in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            g.set(x + dx, 6, z + dz, S + "jungle_leaves")
        g.set(x, 7, z, S + "jungle_leaves")
    # bright awnings in the courtyard
    for i, x in enumerate(range(8, 17)):
        col = ["red_wool", "yellow_wool", "blue_wool", "purple_wool"][i % 4]
        for z in range(8, 12):
            g.set(x, 4, z, S + col)
        g.set(x, 3, 8, S + "oak_fence")
        g.set(x, 3, 11, S + "oak_fence")
    # pool
    g.fill(11, 0, 15, 13, 0, 17, S + "water")
    g.ring(1, 10, 14, 14, 18, S + "chiseled_sandstone")
    # market stall and trader
    g.fill(8, 1, 5, 10, 1, 6, S + "oak_slab")
    g.set(8, 1, 5, S + "barrel")
    g.set(10, 1, 6, S + "barrel")
    g.entity("hs:trader", 9.5, 1.0, 7.5, 180.0)
    # paddock
    g.fill(1, 0, 14, 8, 0, 22, S + "smooth_sandstone")
    for x in range(1, 9):
        g.set(x, 1, 14, S + "oak_fence")
        g.set(x, 1, 22, S + "oak_fence")
    for z in range(14, 23):
        g.set(1, 1, z, S + "oak_fence")
        g.set(8, 1, z, S + "oak_fence")
    g.set(4, 1, 22, "hs:paddock_gate")
    g.set(5, 1, 22, "hs:paddock_gate")
    g.set(2, 1, 16, "hs:stall")
    g.set(6, 1, 16, "hs:stall")
    g.set(3, 1, 19, "hs:feed_trough")
    g.set(5, 1, 19, "hs:water_trough")
    g.set(7, 1, 20, "hs:salt_lick")
    g.entity("hs:arabian", 2.5, 1.0, 16.5, 180.0)
    g.entity("hs:akhal_teke", 6.5, 1.0, 16.5, 180.0)
    # chests with caravan gifts
    g.chest(21, 1, 20, [
        ["hs:map_caravanserai", 1],
        ["hs:sugar_cube", 6],
        ["hs:light_horseshoe", 1],
        ["minecraft:emerald", 4],
    ])
    g.chest(21, 1, 21, [["hs:veltrap_yellow", 1], ["hs:veltrap_blue", 1], ["hs:oats", 8]])
    g.set(18, 1, 22, S + "barrel")
    g.set(17, 1, 3, S + "campfire")
    return g


def build_manor():
    g = Grid("manor", "Поместье", 21, 11, 17)
    g.fill(0, 0, 0, 20, 0, 16, S + "grass_block")
    # house
    g.fill(3, 0, 2, 17, 0, 14, S + "stone_bricks")
    g.fill(4, 0, 0, 6, 0, 1, S + "oak_planks")
    g.hollow(3, 1, 2, 17, 8, 14, S + "stone_bricks", walls=True, floor=False, roof=False)
    g.hollow(3, 5, 2, 17, 8, 14, S + "spruce_planks", walls=True, floor=False, roof=False)
    for x, z in ((3, 2), (17, 2), (3, 14), (17, 14), (10, 2), (10, 14)):
        g.pillar(x, z, 1, 8, S + "spruce_log")
    g.fill(9, 1, 2, 11, 3, 2, "minecraft:air")
    g.fill(9, 4, 2, 11, 4, 2, S + "spruce_slab")
    for x in (5, 7, 13, 15):
        for y in (3, 4):
            g.set(x, y, 2, S + "glass_pane")
            g.set(x, y, 14, S + "glass_pane")
    for z in (5, 9, 12):
        for y in (3, 4):
            g.set(3, y, z, S + "glass_pane")
            g.set(17, y, z, S + "glass_pane")
    for x in (5, 15):
        for y in (7, 8):
            g.set(x, y, 2, S + "glass_pane")
            g.set(x, y, 14, S + "glass_pane")
    # roof
    g.fill(2, 9, 1, 18, 9, 15, S + "dark_oak_slab")
    g.fill(4, 10, 3, 16, 10, 13, S + "spruce_planks")
    g.pillar(15, 11, 8, 10, S + "cobblestone")
    # second floor
    g.fill(4, 5, 3, 16, 5, 13, S + "spruce_planks")
    g.fill(6, 5, 6, 8, 5, 8, "minecraft:air")
    # interior
    g.chest(5, 1, 12, [["hs:map_royal_stable", 1], ["minecraft:golden_apple", 2], ["hs:oat_mash", 2]])
    g.chest(15, 6, 12, [["minecraft:emerald", 5], ["hs:veltrap_green", 1], ["hs:contract_book", 1]])
    g.set(6, 1, 4, S + "barrel")
    g.set(14, 1, 4, S + "barrel")
    g.set(9, 1, 13, S + "campfire")
    # garden path
    g.fill(9, 0, 0, 11, 0, 2, S + "oak_planks")
    for x, z, f in ((2, 4, "poppy"), (1, 7, "dandelion"), (2, 10, "cornflower"), (5, 0, "pink_tulip"),
                    (7, 1, "oxeye_daisy"), (13, 1, "azure_bluet"), (15, 0, "dandelion")):
        g.set(x, 1, z, S + f)
    # garden stable wing
    g.fill(18, 0, 7, 20, 0, 15, S + "spruce_planks")
    for z in range(7, 16, 2):
        g.pillar(18, z, 1, 4, S + "oak_fence")
        g.pillar(20, z, 1, 4, S + "oak_fence")
    g.fill(18, 5, 7, 20, 5, 15, S + "dark_oak_slab")
    g.set(19, 1, 13, "hs:stall")
    g.set(19, 1, 9, "hs:water_trough")
    g.set(19, 1, 11, "hs:feed_trough")
    g.set(18, 1, 15, "hs:saddle_rack")
    g.entity("hs:friesian", 19.5, 1.0, 13.5, 180.0)
    g.fill(0, 0, 8, 2, 0, 12, S + "oak_fence")
    g.set(2, 1, 10, "hs:hitching_post")
    return g


def build_ancient_arena():
    g = Grid("ancient_arena", "Руины Древней Арены", 21, 8, 21)
    g.fill(0, 0, 0, 20, 0, 20, S + "coarse_dirt")
    # arena floor (circle-ish)
    for x in range(21):
        for z in range(21):
            dx, dz = x - 10, z - 10
            r = math.sqrt(dx * dx + dz * dz)
            if r <= 9.2:
                block = S + ("mossy_stone_bricks" if (x * 7 + z * 3) % 5 == 0 else "stone_bricks" if (x + z) % 7 else "cracked_stone_bricks")
                g.set(x, 0, z, block)
            if 7.4 <= r <= 8.8:
                g.set(x, 1, z, S + "stone_brick_slab")
    # ruined pillars around the ring
    for i in range(12):
        a = i * math.pi / 6
        x = int(round(10 + math.cos(a) * 9.5))
        z = int(round(10 + math.sin(a) * 9.5))
        h = [5, 3, 4, 6, 2, 5, 4, 3, 6, 4, 2, 5][i]
        for y in range(1, h + 1):
            blk = S + ("mossy_stone_bricks" if (i + y) % 3 == 0 else "stone_bricks")
            g.set(x, y, z, blk)
        if h >= 4:
            g.set(x, h, z, S + "chiseled_stone_bricks")
    # gates north/south
    g.fill(9, 1, 0, 11, 3, 0, "minecraft:air")
    g.fill(9, 1, 20, 11, 3, 20, "minecraft:air")
    # center pedestal with altar
    g.fill(9, 0, 9, 11, 0, 11, S + "chiseled_stone_bricks")
    g.set(10, 1, 10, "hs:altar_arena")
    # side loot
    g.chest(3, 1, 10, [["hs:map_arena", 1], ["minecraft:bone", 3], ["minecraft:iron_ingot", 2], ["hs:saddle_battle", 1]])
    for x, z in ((4, 4), (16, 4), (4, 16), (16, 16)):
        g.set(x, 1, z, S + "glowstone")
    return g


def build_old_wagons():
    g = Grid("old_wagons", "Поле Старых Повозок", 19, 5, 15)
    g.fill(0, 0, 0, 18, 0, 14, S + "grass_block")
    for x in range(19):
        for z in range(15):
            if (x * 5 + z * 3) % 7 == 0:
                g.set(x, 0, z, S + "coarse_dirt")
            if (x + z) % 9 == 0:
                g.set(x, 1, z, S + "short_grass")
    def wagon(x0, z0, broken=True):
        g.fill(x0, 1, z0, x0 + 4, 1, z0 + 2, S + "spruce_planks")
        g.set(x0 + 1, 2, z0, S + "spruce_slab")
        g.set(x0 + 2, 2, z0, S + "spruce_slab")
        if not broken:
            g.set(x0 + 3, 2, z0, S + "spruce_slab")
        sub_b = S + "dark_oak_fence" if broken else S + "spruce_planks"
        g.set(x0, 1, z0 + 3, sub_b) if broken else None
        g.set(x0 + 1, 2, z0 + 1, S + "hay_block" if not broken else S + "air")
    wagon(2, 2)
    wagon(11, 8)
    g.fill(7, 1, 4, 8, 1, 5, S + "hay_block")
    g.fill(6, 1, 10, 7, 1, 10, S + "hay_block")
    g.pillar(14, 2, 1, 2, S + "oak_fence")
    g.pillar(15, 2, 1, 1, S + "oak_fence")
    g.chest(9, 1, 6, [
        ["hs:map_mill", 1],
        ["hs:iron_horseshoe", 1],
        ["minecraft:iron_ingot", 4],
        ["hs:oat_sheaf", 3],
    ])
    g.set(8, 1, 12, S + "barrel")
    g.set(16, 1, 4, S + "composter")
    g.entity("hs:plow", 14.5, 0.0, 11.5, 45.0)
    return g


def build_grotto():
    g = Grid("grotto", "Подземный Грот-Приют", 15, 8, 15)
    g.fill(0, 0, 0, 14, 0, 14, S + "moss_block")
    for x, y, z in ((0, 0, 0), (14, 0, 0), (0, 0, 14), (14, 0, 14), (0, 7, 0), (14, 7, 0), (0, 7, 14), (14, 7, 14)):
        g.set(x, y, z, S + "mossy_cobblestone")
    # rough walls
    for x in range(15):
        for z in range(15):
            if x in (0, 14) or z in (0, 14):
                for y in range(1, 7):
                    if (x * 3 + z * 5 + y) % 4 != 0:
                        blk = S + ("mossy_cobblestone" if (x + y + z) % 3 == 0 else "moss_block" if (x + z) % 2 else "cobblestone")
                        g.set(x, y, z, blk)
            elif x in (1, 2, 12, 13) and z in (1, 2, 12, 13):
                for y in range(1, 4):
                    g.set(x, y, z, S + "moss_block")
    # ceiling
    for x in range(1, 14):
        for z in range(1, 14):
            if (x * 2 + z * 3) % 5 != 0:
                g.set(x, 7, z, S + "moss_block")
    # waterfall and pool
    g.fill(5, 0, 2, 9, 0, 5, S + "water")
    for y in range(0, 8):
        g.set(7, y, 1, S + "water")
        g.set(7, y, 2, S + "water")
    # lush decor
    for x, z in ((3, 3), (11, 3), (3, 11), (11, 11)):
        g.set(x, 1, z, S + "azalea_leaves") if (x + z) % 2 else g.set(x, 1, z, S + "azalea_leaves_flowered")
        g.set(x, 2, z, S + "spruce_log")
    g.set(2, 2, 7, S + "glow_lichen")
    g.set(12, 2, 7, S + "glow_lichen")
    # old traveller camp
    g.set(10, 1, 10, S + "campfire")
    g.set(9, 1, 10, S + "oak_log")
    g.set(11, 1, 10, S + "oak_log")
    g.set(10, 1, 9, S + "oak_slab")
    g.chest(11, 1, 11, [
        ["minecraft:bread", 3],
        ["minecraft:golden_apple", 1],
        ["hs:herb_bundle", 2],
        ["hs:name_book", 1],
        ["minecraft:torch", 6],
    ])
    g.set(3, 1, 12, S + "barrel")
    g.set(12, 1, 6, S + "glowstone")
    g.set(4, 3, 7, S + "cave_vines")
    g.set(10, 3, 7, S + "cave_vines")
    return g


def build_unicorn_temple():
    g = Grid("unicorn_temple", "Храм Рога и Вишни", 19, 10, 19)
    g.fill(0, 0, 0, 18, 0, 18, S + "grass_block")
    g.fill(2, 0, 2, 16, 0, 16, S + "smooth_quartz")
    g.fill(1, 0, 1, 17, 0, 17, S + "quartz_block")
    # rotunda pillars
    for i in range(8):
        a = i * math.pi / 4 + math.pi / 8
        x = int(round(9 + math.cos(a) * 6.5))
        z = int(round(9 + math.sin(a) * 6.5))
        g.pillar(x, z, 1, 5, S + "quartz_pillar")
        g.set(x, 6, z, S + "chiseled_quartz_block")
    # dome
    g.fill(4, 7, 4, 14, 7, 14, S + "quartz_slab")
    g.fill(6, 8, 6, 12, 8, 12, S + "smooth_quartz")
    g.fill(8, 9, 8, 10, 9, 10, S + "chiseled_quartz_block")
    g.set(9, 9, 9, S + "glowstone")
    # altar
    g.set(9, 1, 9, "hs:altar_dawn")
    # pond
    g.fill(8, 0, 14, 10, 0, 16, S + "water")
    g.ring(1, 7, 13, 11, 17, S + "chiseled_quartz_block")
    g.set(8, 1, 13, S + "pink_tulip")
    g.set(10, 1, 13, S + "pink_tulip")
    # cherry grove corners
    for cx, cz in ((2, 2), (16, 2), (2, 16), (16, 16)):
        g.pillar(cx, cz, 1, 4, S + "cherry_log")
        for dx in (-1, 0, 1):
            for dz in (-1, 0, 1):
                if abs(dx) + abs(dz) <= 2:
                    g.set(cx + dx, 5, cz + dz, S + "cherry_leaves")
        g.set(cx, 6, cz, S + "cherry_leaves")
    g.chest(3, 1, 9, [["hs:map_unicorn", 1], ["minecraft:golden_apple", 2], ["hs:oat_mash", 2]])
    g.set(15, 1, 9, S + "barrel")
    for x, z in ((6, 13), (12, 13), (6, 5), (12, 5)):
        g.set(x, 1, z, S + "pink_tulip")
    return g


def build_pegasus_nest():
    g = Grid("pegasus_nest", "Облачное Гнездо", 17, 11, 17)
    for x in range(17):
        for z in range(17):
            if (x + z) % 6 == 0:
                g.set(x, 0, z, S + "cobblestone")
            else:
                g.set(x, 0, z, S + "stone")
    g.fill(3, 0, 3, 13, 0, 13, S + "stone_bricks")
    # ruined columns
    for i, (x, z, h) in enumerate(((2, 2, 6), (14, 2, 4), (2, 14, 5), (14, 14, 3), (8, 2, 5), (8, 14, 4))):
        for y in range(1, h + 1):
            g.set(x, y, z, S + ("quartz_pillar" if i % 2 == 0 else "chiseled_quartz_block" if y == h else "stone_bricks"))
        if h >= 5:
            g.set(x, h + 1, z, S + "glowstone")
    # altar and pedestal
    g.fill(7, 0, 7, 9, 0, 9, S + "quartz_block")
    g.set(8, 1, 8, "hs:altar_sky")
    # clouds and feathers
    for (x, z) in ((1, 8), (15, 8), (8, 1), (8, 15), (4, 4), (12, 12)):
        g.set(x, 3, z, S + "white_wool")
    g.fill(5, 4, 11, 6, 4, 11, S + "white_carpet")
    g.fill(11, 4, 5, 12, 4, 5, S + "white_carpet")
    g.chest(12, 1, 8, [["hs:map_pegasus", 1], ["minecraft:golden_carrot", 3], ["minecraft:hay_block", 1]])
    # cherry blossom accents
    g.set(4, 1, 12, S + "pink_tulip")
    g.set(12, 1, 4, S + "pink_tulip")
    return g


def build_ash_altar():
    g = Grid("ash_altar", "Алтарь Пепла", 17, 10, 17)
    g.fill(0, 0, 0, 16, 0, 16, S + "blackstone")
    # lava pool
    g.fill(6, 0, 6, 10, 0, 10, S + "lava")
    g.ring(1, 5, 5, 11, 11, S + "polished_blackstone")
    # basalt arch
    for x in (5, 11):
        for y in range(1, 8):
            g.set(x, y, 7, S + "polished_basalt" if y % 2 else S + "basalt")
        g.set(x, 1, 7, S + "magma")
    for x in range(5, 12):
        g.set(x, 8, 7, S + "polished_basalt")
    g.set(8, 7, 7, S + "shroomlight")
    g.set(8, 9, 7, S + "chiseled_polished_blackstone")
    # side pillars and altar
    for (x, z) in ((2, 2), (14, 2), (2, 14), (14, 14)):
        g.pillar(x, z, 1, 3, S + "polished_basalt")
        g.set(x, 4, z, S + "shroomlight")
        g.set(x, 1, z, S + "magma")
    g.fill(7, 0, 3, 9, 0, 5, S + "gilded_blackstone")
    g.set(8, 1, 4, "hs:altar_ash")
    g.chest(2, 1, 8, [["hs:map_infernal", 1], ["minecraft:golden_apple", 2], ["minecraft:netherite_ingot", 1]])
    g.set(14, 1, 8, S + "barrel")
    g.set(8, 1, 14, S + "campfire")
    return g


def build_moon_circle():
    g = Grid("moon_circle", "Лунный круг камней", 17, 6, 17)
    g.fill(0, 0, 0, 16, 0, 16, S + "grass_block")
    for x in range(17):
        for z in range(17):
            if (x - 8) ** 2 + (z - 8) ** 2 <= 49:
                g.set(x, 0, z, S + ("moss_block" if (x * 3 + z) % 4 == 0 else "mossy_cobblestone" if (x + z) % 3 == 0 else "stone_bricks"))
    # standing stones with lamps
    for i in range(8):
        a = i * math.pi / 4
        x = int(round(8 + math.cos(a) * 6))
        z = int(round(8 + math.sin(a) * 6))
        h = 3 if i % 2 == 0 else 2
        for y in range(1, h + 1):
            g.set(x, y, z, S + ("mossy_stone_bricks" if i % 3 == 0 else "stone_bricks"))
        g.set(x, h + 1, z, S + "glowstone")
    g.fill(7, 0, 7, 9, 0, 9, S + "chiseled_stone_bricks")
    g.set(8, 1, 8, "hs:altar_moon")
    g.set(4, 1, 12, S + "lantern")
    g.set(12, 1, 4, S + "lantern")
    g.chest(2, 1, 14, [["hs:map_moon", 1], ["minecraft:golden_carrot", 2], ["minecraft:glowstone", 2]])
    g.set(14, 1, 2, S + "barrel")
    return g


def build_fair():
    g = Grid("fair", "Ярмарка Коноводов", 19, 6, 17)
    g.fill(0, 0, 0, 18, 0, 16, S + "grass_block")
    g.fill(0, 0, 6, 18, 0, 10, S + "coarse_dirt")
    # three striped tents
    def tent(x0, z0, c1, c2):
        for x in range(x0, x0 + 5):
            for z in range(z0, z0 + 4):
                for y in range(1, 4):
                    back = z == z0
                    side = x in (x0, x0 + 4)
                    if back or (side and z < z0 + 3):
                        g.set(x, y, z, S + (c1 if (y + x) % 2 == 0 else c2) + "_wool")
        for x in range(x0 - 1, x0 + 6):
            for z in range(z0 - 1, z0 + 5):
                if abs(x - (x0 + 2)) + abs(z - (z0 + 1)) <= 4:
                    g.set(x, 4, z, S + (c1 if (x + z) % 2 == 0 else c2) + "_wool")
        g.set(x0 + 2, 5, z0 + 1, S + "oak_fence")
    tent(1, 1, "red", "white")
    tent(7, 1, "blue", "yellow")
    tent(13, 1, "purple", "pink")
    # counters and goods
    g.fill(2, 1, 4, 4, 1, 4, S + "oak_slab")
    g.fill(8, 1, 4, 10, 1, 4, S + "oak_slab")
    g.fill(14, 1, 4, 16, 1, 4, S + "oak_slab")
    g.set(2, 1, 4, S + "barrel")
    g.set(16, 1, 4, S + "barrel")
    # hitching posts and care
    for x in (3, 9, 15):
        g.set(x, 1, 12, "hs:hitching_post")
    g.set(5, 1, 13, "hs:water_trough")
    g.set(13, 1, 13, "hs:feed_trough")
    g.set(10, 1, 14, "hs:salt_lick")
    g.set(1, 1, 10, "hs:saddle_rack")
    # rare goods in fair chests
    g.chest(5, 1, 3, [
        ["hs:veltrap_yellow", 1],
        ["hs:veltrap_cyan", 1],
        ["hs:light_horseshoe", 1],
        ["hs:gold_horseshoe", 1],
        ["hs:map_caravanserai", 1],
    ])
    g.chest(10, 1, 3, [
        ["hs:veltrap_purple", 1],
        ["hs:veltrap_red", 1],
        ["hs:winter_horseshoe", 1],
        ["hs:sugar_cube", 5],
        ["minecraft:emerald", 6],
    ])
    g.chest(17, 1, 3, [["hs:map_arena", 1], ["hs:oat_mash", 2], ["hs:diamond_horseshoe", 1]])
    # lanterns
    for x, z in ((5, 6), (12, 6), (18, 11)):
        g.set(x, 1, z, S + "oak_fence")
        g.set(x, 2, z, S + "lantern")
    return g


def build_wagon_train():
    g = Grid("wagon_train", "Обоз Коновода", 19, 5, 11)
    g.fill(0, 0, 0, 18, 0, 10, S + "grass_block")
    g.fill(0, 0, 4, 18, 0, 6, S + "coarse_dirt")
    def wagon(x0, z0, roof=False):
        g.fill(x0, 1, z0, x0 + 4, 1, z0 + 2, S + "spruce_planks")
        for x in (x0, x0 + 4):
            g.set(x, 1, z0 - 1, S + "dark_oak_fence")
            g.set(x, 1, z0 + 3, S + "dark_oak_fence")
        if roof:
            g.fill(x0, 3, z0, x0 + 4, 3, z0 + 2, S + "white_wool")
            for x in (x0, x0 + 4):
                g.pillar(x, z0, 2, 2, S + "oak_fence")
                g.pillar(x, z0 + 2, 2, 2, S + "oak_fence")
    wagon(2, 3, roof=True)
    wagon(11, 3, roof=False)
    g.chest(4, 2, 3, [["hs:map_caravanserai", 1], ["minecraft:emerald", 4], ["hs:sugar_cube", 3], ["hs:oats", 8]])
    g.chest(13, 2, 4, [["hs:map_royal_stable", 1], ["hs:oat_mash", 2], ["hs:iron_horseshoe", 1]])
    g.set(8, 1, 5, S + "campfire")
    g.set(9, 1, 8, S + "barrel")
    g.set(1, 1, 8, S + "hay_block")
    g.set(17, 1, 8, S + "hay_block")
    g.set(8, 1, 2, S + "oak_fence")
    return g


def build_thieves_camp():
    g = Grid("thieves_camp", "Лагерь конокрадов", 15, 5, 15)
    g.fill(0, 0, 0, 14, 0, 14, S + "coarse_dirt")
    # dark tents
    def tent(x0, z0):
        for x in range(x0, x0 + 4):
            for z in range(z0, z0 + 4):
                for y in range(1, 4):
                    if z == z0 or x in (x0, x0 + 3):
                        g.set(x, y, z, S + ("black_wool" if (x + y) % 2 == 0 else "gray_wool"))
        for x in range(x0 - 1, x0 + 5):
            for z in range(z0 - 1, z0 + 5):
                if abs(x - (x0 + 1)) + abs(z - (z0 + 1)) <= 3:
                    g.set(x, 4, z, S + "black_wool")
    tent(1, 1)
    tent(10, 1)
    # cage for stolen horses
    for x in range(3, 10):
        for y in range(1, 3):
            if x in (3, 9):
                g.set(x, y, 9, S + "iron_bars")
                g.set(x, y, 13, S + "iron_bars")
    for z in range(9, 14):
        for y in range(1, 3):
            g.set(3, y, z, S + "iron_bars")
            g.set(9, y, z, S + "iron_bars")
    g.set(3, 1, 11, "hs:paddock_gate")
    g.set(9, 1, 11, "hs:paddock_gate")
    g.set(4, 1, 10, S + "hay_block")
    g.set(8, 1, 12, "hs:water_trough")
    # camp
    g.set(7, 1, 4, S + "campfire")
    g.set(6, 1, 4, S + "oak_log")
    g.set(8, 1, 4, S + "oak_log")
    g.chest(12, 1, 12, [
        ["hs:map_arena", 1],
        ["minecraft:emerald", 8],
        ["hs:saddle_race", 1],
        ["hs:sugar_cube", 4],
        ["hs:map_unicorn", 1],
    ])
    g.set(12, 1, 9, S + "barrel")
    g.set(1, 1, 12, "hs:saddle_rack")
    return g


STRUCTURES = [
    build_royal_stable, build_water_mill, build_caravanserai, build_manor, build_ancient_arena,
    build_old_wagons, build_grotto, build_unicorn_temple, build_pegasus_nest, build_ash_altar,
    build_moon_circle, build_fair, build_wagon_train, build_thieves_camp,
]

EVENT_STRUCTURES = {"fair", "wagon_train", "thieves_camp"}

# name -> feature rule config
FEATURE_RULES = {
    "royal_stable": {"biome": "plains", "denom": 80, "y": "q.heightmap(v.worldx, v.worldz)"},
    "water_mill": {"biome": "river", "denom": 70, "y": "q.heightmap(v.worldx, v.worldz)"},
    "caravanserai": {"biome": "desert", "denom": 80, "y": "q.heightmap(v.worldx, v.worldz)"},
    "manor": {"biome": "plains", "denom": 90, "y": "q.heightmap(v.worldx, v.worldz)"},
    "ancient_arena": {"biome": "savanna", "denom": 100, "y": "q.heightmap(v.worldx, v.worldz)"},
    "old_wagons": {"biome": "plains", "denom": 80, "y": "q.heightmap(v.worldx, v.worldz)"},
    "grotto": {"biome": "lush_caves", "denom": 50, "y": {"extent": [5, 35], "distribution": "uniform"}, "underground": True},
    "unicorn_temple": {"biome": "forest", "denom": 110, "y": "q.heightmap(v.worldx, v.worldz)"},
    "pegasus_nest": {"biome": "mountains", "denom": 70, "y": "q.heightmap(v.worldx, v.worldz)"},
    "ash_altar": {"biome": "nether", "denom": 70, "y": {"extent": [31, 60], "distribution": "uniform"}, "underground": True},
    "moon_circle": {"biome": "swamp", "denom": 70, "y": "q.heightmap(v.worldx, v.worldz)"},
}

ALLOWLIST = [
    "minecraft:air", "minecraft:short_grass", "minecraft:tall_grass", "minecraft:grass",
    "minecraft:fern", "minecraft:large_fern", "minecraft:dead_bush", "minecraft:snow_layer",
    "minecraft:water", "minecraft:flowing_water", "minecraft:lava", "minecraft:flowing_lava",
    "minecraft:stone", "minecraft:dirt", "minecraft:grass_block", "minecraft:coarse_dirt",
    "minecraft:sand", "minecraft:red_sand", "minecraft:sandstone", "minecraft:gravel",
    "minecraft:moss_block", "minecraft:podzol", "minecraft:netherrack", "minecraft:basalt",
    "minecraft:blackstone", "minecraft:lava", "minecraft:oak_leaves", "minecraft:spruce_leaves",
    "minecraft:birch_leaves", "minecraft:jungle_leaves", "minecraft:acacia_leaves",
    "minecraft:dark_oak_leaves", "minecraft:cherry_leaves", "minecraft:mangrove_leaves",
    "minecraft:oak_log", "minecraft:spruce_log", "minecraft:birch_log", "minecraft:jungle_log",
    "minecraft:acacia_log", "minecraft:dark_oak_log", "minecraft:cherry_log", "minecraft:mangrove_log",
    "minecraft:azalea_leaves", "minecraft:azalea_leaves_flowered", "minecraft:cave_vines",
    "minecraft:glow_lichen", "minecraft:moss_carpet", "minecraft:vine", "minecraft:sugar_cane",
    "minecraft:ice", "minecraft:packed_ice", "minecraft:terracotta", "minecraft:clay",
]


def feature_json(name):
    return {
        "format_version": "1.13.0",
        "minecraft:structure_template_feature": {
            "description": {"identifier": f"{NS}:{name}"},
            "structure_name": f"{NS}:{name}",
            "adjustment_radius": 4,
            "facing_direction": "random",
            "constraints": {
                "grounded": {},
                "unburied": {},
                "block_intersection": {"block_allowlist": ALLOWLIST},
            },
        },
    }


def feature_rule_json(name, cfg):
    return {
        "format_version": "1.13.0",
        "minecraft:feature_rules": {
            "description": {
                "identifier": f"{NS}:{name}_rule",
                "places_feature": f"{NS}:{name}",
            },
            "conditions": {
                "placement_pass": "first_pass",
                "minecraft:biome_filter": {
                    "test": "has_biome_tag",
                    "operator": "==",
                    "value": cfg["biome"],
                },
            },
            "distribution": {
                "iterations": 1,
                "x": {"extent": [0, 16], "distribution": "uniform"},
                "y": cfg["y"],
                "z": {"extent": [0, 16], "distribution": "uniform"},
                "scatter_chance": {"numerator": 1, "denominator": cfg["denom"]},
            },
        },
    }


# ---------------------------------------------------------------------------
# v2 content: altar blocks + old maps + icons
# ---------------------------------------------------------------------------

ALTARS = [
    ("altar_dawn", "Алтарь Рассвета", "Dawn Altar", "#f2e6c8", "#e8a0c8"),
    ("altar_sky", "Алтарь Неба", "Sky Altar", "#dfeaf2", "#8ab8e8"),
    ("altar_ash", "Алтарь Пепла", "Ash Altar", "#3a2a2a", "#e86a2a"),
    ("altar_moon", "Алтарь Луны", "Moon Altar", "#4a5a6a", "#b8d8f2"),
    ("altar_arena", "Камень Арены", "Arena Stone", "#8a8a7a", "#d8c070"),
]

MAPS = [
    ("map_royal_stable", "Старая карта: Королевская конюшня", "Old map: Royal Stable", "royal_stable", "#b08a4a", "#c83a3a"),
    ("map_mill", "Старая карта: Водяная мельница", "Old map: Water Mill", "water_mill", "#b08a4a", "#3a8ac8"),
    ("map_caravanserai", "Старая карта: Караван-сарай", "Old map: Caravanserai", "caravanserai", "#b08a4a", "#e8b83a"),
    ("map_arena", "Старая карта: Древняя арена", "Old map: Ancient Arena", "ancient_arena", "#b08a4a", "#8a3a3a"),
    ("map_unicorn", "Старая карта: Храм Рога и Вишни", "Old map: Unicorn Temple", "unicorn_temple", "#b08a4a", "#e88ab8"),
    ("map_pegasus", "Старая карта: Облачное гнездо", "Old map: Cloud Nest", "pegasus_nest", "#b08a4a", "#8ab8e8"),
    ("map_infernal", "Старая карта: Алтарь Пепла", "Old map: Ash Altar", "ash_altar", "#b08a4a", "#e8622a"),
    ("map_moon", "Старая карта: Лунный круг", "Old map: Moon Circle", "moon_circle", "#b08a4a", "#7888d8"),
]


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def make_map_icon(main, accent):
    img = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
    px = img.load()
    m = hex_rgb(main)
    a = hex_rgb(accent)
    dark = tuple(max(0, c - 45) for c in m)
    # parchment scroll
    for y in range(2, 14):
        for x in range(3, 13):
            px[x, y] = (*m, 255)
    for y in range(2, 14):
        px[3, y] = (*dark, 255)
        px[12, y] = (*dark, 255)
    for x in range(3, 13):
        px[x, 2] = (*dark, 255)
        px[x, 13] = (*dark, 255)
    # dashed path and cross
    for (x, y) in ((5, 11), (6, 10), (7, 9), (8, 8), (9, 7)):
        px[x, y] = (*dark, 255)
    for (x, y) in ((8, 5), (10, 5), (9, 4), (9, 6), (9, 5)):
        px[x, y] = (*a, 255)
    # wax seal
    px[11, 11] = (*a, 255)
    px[10, 12] = (*a, 255)
    return img


def make_altar_icon(main, accent, kind):
    img = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
    px = img.load()
    m = hex_rgb(main)
    a = hex_rgb(accent)
    dark = tuple(max(0, c - 40) for c in m)
    light = tuple(min(255, c + 35) for c in m)
    # pedestal
    for y in range(11, 15):
        for x in range(3, 13):
            px[x, y] = (*dark, 255)
    for y in range(10, 12):
        for x in range(4, 12):
            px[x, y] = (*m, 255)
    # altar top
    for x in range(2, 14):
        px[x, 9] = (*light, 255)
    # emblem
    if kind == "altar_dawn":
        for (x, y) in ((7, 3), (8, 3), (6, 4), (9, 4), (7, 5), (8, 5), (5, 5), (10, 5), (5, 6), (10, 6), (7, 6), (8, 6), (7, 7), (8, 7)):
            px[x, y] = (*a, 255)
    elif kind == "altar_sky":
        for (x, y) in ((8, 2), (7, 3), (8, 3), (9, 3), (6, 4), (7, 4), (8, 4), (9, 4), (10, 4), (5, 5), (6, 5), (7, 5), (8, 5), (9, 5), (10, 5), (11, 5), (7, 6), (8, 6), (9, 6)):
            px[x, y] = (*a, 255)
    elif kind == "altar_ash":
        for (x, y) in ((8, 2), (7, 3), (8, 3), (9, 3), (8, 4), (6, 5), (7, 5), (8, 5), (9, 5), (10, 5), (5, 6), (6, 6), (7, 6), (8, 6), (9, 6), (10, 6), (11, 6), (7, 7), (8, 7), (9, 7)):
            px[x, y] = (*a, 255)
    elif kind == "altar_moon":
        for (x, y) in ((9, 2), (8, 3), (7, 4), (7, 5), (7, 6), (8, 7), (9, 8), (5, 4), (6, 3), (4, 5)):
            px[x, y] = (*a, 255)
        for (x, y) in ((6, 4), (6, 5), (6, 6), (7, 7)):
            px[x, y] = (*dark, 255)
    else:  # arena
        for (x, y) in ((5, 3), (10, 3), (4, 4), (11, 4), (4, 5), (11, 5), (5, 6), (10, 6), (6, 7), (9, 7), (7, 8), (8, 8)):
            px[x, y] = (*a, 255)
        px[7, 5] = (*a, 255)
        px[8, 5] = (*a, 255)
    return img


def add_atlas_entries(path, entries):
    data = json.loads(path.read_text(encoding="utf-8"))
    data["texture_data"].update(entries)
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def append_lang(pairs):
    for lang in ("ru_RU", "en_US"):
        for pack in (BP, RP):
            p = pack / "texts" / f"{lang}.lang"
            existing = p.read_text(encoding="utf-8").splitlines() if p.exists() else []
            keys = {line.split("=", 1)[0] for line in existing if "=" in line}
            for key, ru, en in pairs:
                if key in keys:
                    continue
                existing.append(f"{key}={ru if lang == 'ru_RU' else en}")
            p.write_text("\n".join(existing) + "\n", encoding="utf-8")


def write_v2_content():
    item_atlas = {}
    terrain_atlas = {}
    lang_pairs = []
    # --- altars ---
    for bid, ru, en, main, accent in ALTARS:
        blk = {
            "format_version": "1.26.0",
            "minecraft:block": {
                "description": {
                    "identifier": f"{NS}:{bid}",
                    "menu_category": {"category": "construction"},
                },
                "components": {
                    "minecraft:geometry": "minecraft:geometry.full_block",
                    "minecraft:material_instances": {"*": {"texture": f"hs_{bid}", "render_method": "opaque"}},
                    "minecraft:destructible_by_mining": {"seconds_to_destroy": 1.5},
                    "minecraft:destructible_by_explosion": {"explosion_resistance": 6.0},
                    "minecraft:map_color": main,
                    "minecraft:loot": f"loot_tables/blocks/{NS}_{bid}.json",
                },
            },
        }
        (BP / "blocks").mkdir(parents=True, exist_ok=True)
        (BP / "blocks" / f"{NS}_{bid}.json").write_text(json.dumps(blk, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        item = {
            "format_version": "1.21.90",
            "minecraft:item": {
                "description": {"identifier": f"{NS}:{bid}", "menu_category": {"category": "construction"}},
                "components": {
                    "minecraft:icon": f"hs_{bid}",
                    "minecraft:max_stack_size": 64,
                    "minecraft:block_placer": {"block": f"{NS}:{bid}"},
                },
            },
        }
        (BP / "items" / f"{NS}_{bid}.json").write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        loot = {"pools": [{"rolls": 1, "entries": [{"type": "item", "name": f"{NS}:{bid}", "weight": 1}]}]}
        (BP / "loot_tables" / "blocks" / f"{NS}_{bid}.json").write_text(json.dumps(loot, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        (RP / "textures" / "blocks").mkdir(parents=True, exist_ok=True)
        make_altar_icon(main, accent, bid).save(RP / "textures/blocks" / f"{NS}_{bid}.png")
        make_altar_icon(main, accent, bid).save(RP / "textures/items" / f"{NS}_{bid}.png")
        item_atlas[f"hs_{bid}"] = {"textures": f"textures/items/{NS}_{bid}"}
        terrain_atlas[f"hs_{bid}"] = {"textures": f"textures/blocks/{NS}_{bid}"}
        lang_pairs.append((f"tile.{NS}:{bid}.name", ru, en))
        lang_pairs.append((f"item.{NS}:{bid}.name", ru, en))
    # --- old maps ---
    for iid, ru, en, _place, main, accent in MAPS:
        item = {
            "format_version": "1.21.90",
            "minecraft:item": {
                "description": {"identifier": f"{NS}:{iid}", "menu_category": {"category": "items"}},
                "components": {
                    "minecraft:icon": f"hs_{iid}",
                    "minecraft:max_stack_size": 1,
                },
            },
        }
        (BP / "items" / f"{NS}_{iid}.json").write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        make_map_icon(main, accent).save(RP / "textures/items" / f"{NS}_{iid}.png")
        item_atlas[f"hs_{iid}"] = {"textures": f"textures/items/{NS}_{iid}"}
        lang_pairs.append((f"item.{NS}:{iid}.name", ru, en))
    add_atlas_entries(RP / "textures/item_texture.json", item_atlas)
    add_atlas_entries(RP / "textures/terrain_texture.json", terrain_atlas)
    append_lang(lang_pairs)


def main():
    if not (RP / "textures/item_texture.json").exists():
        raise SystemExit("run python3 tools/gen_breeds.py first")
    if BLUEPRINTS.exists():
        shutil.rmtree(BLUEPRINTS)
    BLUEPRINTS.mkdir(parents=True, exist_ok=True)
    if BP_STRUCT.exists():
        shutil.rmtree(BP_STRUCT)
    BP_STRUCT.mkdir(parents=True, exist_ok=True)
    for d in (BP / "features", BP / "feature_rules"):
        if d.exists():
            shutil.rmtree(d)
        d.mkdir(parents=True, exist_ok=True)
    meta = {}
    total_bytes = 0
    for builder in STRUCTURES:
        g = builder()
        bp = g.to_blueprint()
        (BLUEPRINTS / f"{g.name}.json").write_text(json.dumps(bp, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        total_bytes += write_mcstructure(g, BP_STRUCT / f"{g.name}.mcstructure")
        if g.name in EVENT_STRUCTURES:
            write_clear_structure([g.w, g.h, g.d], BP_STRUCT / f"{g.name}_clear.mcstructure")
        if g.name in FEATURE_RULES:
            # Bedrock requires the file name to match the identifier path
            # (identifier hs:<name> -> file <name>.json).
            (BP / "features" / f"{g.name}.json").write_text(
                json.dumps(feature_json(g.name), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            (BP / "feature_rules" / f"{g.name}_rule.json").write_text(
                json.dumps(feature_rule_json(g.name, FEATURE_RULES[g.name]), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        meta[g.name] = {
            "title": g.title,
            "size": [g.w, g.h, g.d],
            "event": g.name in EVENT_STRUCTURES,
            "clear": f"{NS}:{g.name}_clear" if g.name in EVENT_STRUCTURES else None,
        }
    places = {place: {"item": iid, "title": ru} for iid, ru, _en, place, _m, _a in MAPS}
    META_OUT.write_text(json.dumps({"structures": meta, "places": places}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    write_v2_content()
    print(f"generated: {len(STRUCTURES)} structures ({total_bytes} bytes), {len(FEATURE_RULES)} feature rules, {len(ALTARS)} altars, {len(MAPS)} maps")


if __name__ == "__main__":
    main()
