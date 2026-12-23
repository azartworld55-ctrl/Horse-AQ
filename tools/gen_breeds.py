#!/usr/bin/env python3
"""Generates all Horse-AQ (hs) v1.0 data-driven assets.

Outputs (packs/behavior_pack unless said):
- entities/hs_<breed>.json (14 breeds: 10 + 4 mythical)
- entity/hs_<breed>.entity.json, render_controllers, textures (adult + baby)
- entities/hs_npc_*.json, entity/hs_npc_*.entity.json
- entities/hs_cart.json / hs_carriage.json / hs_plow.json + models + textures
- items/hs_*.json + textures/items + textures/item_texture.json
- blocks/hs_*.json + textures/blocks + textures/terrain_texture.json + loot_tables/blocks
- recipes/hs_*.json
- texts/{ru_RU,en_US}.lang in both packs

Run: python3 tools/gen_breeds.py
"""
import colorsys
import json
import pathlib
import shutil

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
BREEDS_JSON = ROOT / "src/breeds.json"
REF = ROOT / "docs/reference/resource_pack/textures/entity/horse2/horse_brown.png"
BABY_REF = ROOT / "docs/reference/resource_pack/textures/entity/horse2/horse_brown_baby.png"
HORSE_GEO_SRC = ROOT / "tools/horse_v3_base.geo.json"
BP = ROOT / "packs/behavior_pack"
RP = ROOT / "packs/resource_pack"
TEX_OUT = RP / "textures/entity/hs"
NS = "hs"


def dump(path: pathlib.Path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def clean_dir(path: pathlib.Path):
    if path.exists():
        shutil.rmtree(path)
    path.mkdir(parents=True, exist_ok=True)


# --------------------------------------------------------------------------
# Entities: breeds
# --------------------------------------------------------------------------

def versioned_range(values):
    lo, hi = values
    return {"range_min": lo, "range_max": hi}


TAME_FOODS = [
    {"item": "wheat", "temper_mod": 3},
    {"item": "sugar", "temper_mod": 3},
    {"item": "apple", "temper_mod": 3},
    {"item": "carrot", "temper_mod": 3},
    {"item": "bread", "temper_mod": 3},
    {"item": "golden_carrot", "temper_mod": 5},
    {"item": "golden_apple", "temper_mod": 10},
    {"item": "appleenchanted", "temper_mod": 10},
    {"item": "hs:oats", "temper_mod": 3},
    {"item": "hs:clover", "temper_mod": 4},
    {"item": "hs:sweet_carrot", "temper_mod": 5},
    {"item": "hs:oat_sheaf", "temper_mod": 6},
    {"item": "hs:oat_mash", "temper_mod": 8},
    {"item": "hs:sugar_cube", "temper_mod": 5},
    {"item": "hs:rye", "temper_mod": 4},
    {"item": "hs:barley", "temper_mod": 5},
    {"item": "hs:sunflower", "temper_mod": 4},
    {"item": "hs:grain_mix", "temper_mod": 8},
]


def entity_json(breed):
    ident = f"{NS}:{breed['id']}"
    g = f"{NS}:"
    scale = breed.get("scale", 1.0)
    base = {
        "minecraft:is_hidden_when_invisible": {},
        "minecraft:ambient_sound_interval": {
            "event_name": "ambient",
            "event_names": [{"condition": "query.is_baby", "event_name": "ambient.baby"}],
            "range": 16.0,
            "value": 12.0,
        },
        "minecraft:type_family": {"family": ["horse", "mob", NS + "_horse"]},
        "minecraft:scale": {"value": scale},
        "minecraft:collision_box": {"width": 1.4, "height": 1.6},
        "minecraft:breathable": {"total_supply": 15, "suffocate_time": 0},
        "minecraft:health": {"value": versioned_range(breed["health"])},
        "minecraft:movement": {"value": versioned_range(breed["speed"])},
        "minecraft:horse.jump_strength": {"value": versioned_range(breed["jump"])},
        "minecraft:physics": {},
        "minecraft:pushable": {"is_pushable": True, "is_pushable_by_piston": True},
        "minecraft:navigation.walk": {
            "can_path_over_water": True,
            "avoid_water": True,
            "avoid_damage_blocks": True,
            "can_walk": True,
            "can_breach": True,
            "can_sink": False,
        },
        "minecraft:movement.basic": {},
        "minecraft:jump.static": {},
        "minecraft:nameable": {},
        "minecraft:spawn_egg_interaction": {},
        "minecraft:leashable": {"presets": []},
        "minecraft:balloonable": {},
        "minecraft:despawn": {"despawn_from_distance": {}},
        "minecraft:behavior.float": {"priority": 0, "chance_per_tick_to_float": 0.0},
        "minecraft:buoyant": {
            "base_buoyancy": 1.0,
            "apply_gravity": False,
            "liquid_blocks": ["minecraft:water", "minecraft:flowing_water"],
        },
        "minecraft:behavior.panic": {"priority": 3, "speed_multiplier": 1.2},
        "minecraft:behavior.tempt": {"priority": 5, "speed_multiplier": 1.2, "items": ["golden_apple", "golden_carrot", "hs:oat_mash", "hs:grain_mix"]},
        "minecraft:behavior.random_stroll": {"priority": 6, "speed_multiplier": 0.7},
        "minecraft:behavior.look_at_player": {"priority": 7, "look_distance": 6.0, "probability": 0.02},
        "minecraft:behavior.random_look_around": {"priority": 8},
        "minecraft:conditional_bandwidth_optimization": {},
        "minecraft:equippable": {
            "slots": [
                {
                    "slot": 0,
                    "item": "saddle",
                    "accepted_items": ["saddle", "hs:saddle_race", "hs:saddle_battle", "hs:saddle_pack", "hs:saddle_royal"],
                    "on_equip": {"event": g + "saddled"},
                    "on_unequip": {"event": g + "unsaddled"},
                },
                {
                    "slot": 1,
                    "item": "horsearmoriron",
                    "accepted_items": [
                        "horsearmorleather",
                        "horsearmoriron",
                        "horsearmorgold",
                        "horsearmordiamond",
                        "minecraft:copper_horse_armor",
                        "minecraft:netherite_horse_armor",
                        "hs:copper_horse_armor",
                        "hs:emerald_horse_armor",
                        "hs:netherite_horse_armor",
                    ],
                },
            ]
        },
        "minecraft:offspring": {
            "inherit_tamed": False,
            "parent_centric_attribute_blending": ["minecraft:health", "minecraft:movement", "minecraft:horse.jump_strength"],
            "offspring_pairs": {ident: ident},
            "mutation_factor": {"extra_variant": 0.0, "variant": 0.0},
            "mutation_strategy": "random",
            "random_variant_mutation_interval": [0, 0],
            "random_extra_variant_mutation_interval": [0, 0],
        },
    }
    if breed.get("perk") == "fire":
        base["minecraft:fire_immune"] = {}
    return {
        "format_version": "1.26.0",
        "minecraft:entity": {
            "description": {
                "identifier": ident,
                "spawn_category": "creature",
                "is_spawnable": True,
                "is_summonable": True,
                "properties": {
                    "hs:veltrap": {"type": "int", "range": [0, 16], "default": 0, "client_sync": True},
                    "hs:lamp": {"type": "bool", "default": False, "client_sync": True},
                    "hs:bags": {"type": "bool", "default": False, "client_sync": True},
                },
            },
            "component_groups": {
                g + "baby": {
                    "minecraft:is_baby": {},
                    "minecraft:scale": {"value": 0.5},
                    "minecraft:ageable": {
                        "duration": 1200,
                        "feed_items": [
                            {"item": "wheat", "growth": 0.016667},
                            {"item": "sugar", "growth": 0.025},
                            {"item": "apple", "growth": 0.05},
                            {"item": "carrot", "growth": 0.05},
                            {"item": "golden_carrot", "growth": 0.05},
                            {"item": "golden_apple", "growth": 0.2},
                            {"item": "hs:oats", "growth": 0.05},
                            {"item": "hs:clover", "growth": 0.05},
                            {"item": "hs:sweet_carrot", "growth": 0.08},
                            {"item": "hs:oat_sheaf", "growth": 0.15},
                            {"item": "hs:oat_mash", "growth": 0.2},
                            {"item": "hs:rye", "growth": 0.06},
                            {"item": "hs:barley", "growth": 0.06},
                            {"item": "hs:sunflower", "growth": 0.05},
                            {"item": "hs:grain_mix", "growth": 0.2},
                        ],
                        "grow_up": {"event": g + "grow_up", "target": "self"},
                    },
                    "minecraft:behavior.follow_parent": {"priority": 4, "speed_multiplier": 1.0},
                },
                g + "adult": {
                    "minecraft:experience_reward": {
                        "on_bred": "Math.Random(1,7)",
                        "on_death": "query.last_hit_by_player ? Math.Random(1,3) : 0",
                    },
                    "minecraft:loot": {"table": "loot_tables/entities/horse.json"},
                    "minecraft:behavior.breed": {"priority": 2, "speed_multiplier": 1.0},
                },
                g + "wild": {
                    "minecraft:rideable": {
                        "seat_count": 1,
                        "family_types": ["player"],
                        "interact_text": "action.interact.mount",
                        "seats": [{"position": [0.0, 1.1, -0.2]}],
                    },
                    "minecraft:behavior.mount_pathing": {"priority": 2, "speed_multiplier": 1.5, "target_dist": 0.0, "track_target": True},
                    "minecraft:tamemount": {
                        "min_temper": 0,
                        "max_temper": 100,
                        "feed_text": "action.interact.feed",
                        "ride_text": "action.interact.mount",
                        "feed_items": TAME_FOODS,
                        "auto_reject_items": [
                            {"item": "horsearmorleather"},
                            {"item": "horsearmoriron"},
                            {"item": "horsearmorgold"},
                            {"item": "horsearmordiamond"},
                            {"item": "saddle"},
                        ],
                        "tame_event": {"event": g + "on_tame", "target": "self"},
                    },
                },
                g + "tamed": {
                    "minecraft:is_tamed": {},
                    "minecraft:interact": {
                        "interactions": [
                            {
                                "on_interact": {
                                    "filters": {
                                        "all_of": [
                                            {"test": "has_equipment_tag", "subject": "self", "domain": "inventory", "operator": "not", "value": "minecraft:horse_armor"},
                                            {"test": "has_equipment_tag", "subject": "player", "domain": "hand", "value": "minecraft:horse_armor"},
                                        ]
                                    },
                                    "target": "self",
                                },
                                "equip_item_slot": "1",
                                "interact_text": "action.interact.equiphorsearmor",
                                "play_sounds": ["armor.equip_generic"],
                            },
                            {
                                "on_interact": {
                                    "filters": {
                                        "all_of": [
                                            {"test": "has_equipment", "subject": "self", "domain": "inventory", "operator": "not", "value": "saddle"},
                                            {"test": "has_equipment", "subject": "player", "domain": "hand", "value": "saddle"},
                                        ]
                                    },
                                    "target": "self",
                                },
                                "equip_item_slot": "0",
                                "interact_text": "action.interact.saddle",
                            },
                        ]
                    },
                    "minecraft:rideable": {
                        "seat_count": 1,
                        "crouching_skip_interact": True,
                        "family_types": ["player"],
                        "interact_text": "action.interact.ride.horse",
                        "seats": [{"position": [0.0, 1.1, -0.2]}],
                    },
                    "minecraft:inventory": {"inventory_size": 2, "container_type": "horse"},
                    "minecraft:breedable": {
                        "require_tame": True,
                        "breeds_with": {ident: {}},
                        "breed_items": ["golden_carrot", "golden_apple", "appleEnchanted", "hs:oat_mash", "hs:sugar_cube", "hs:sweet_carrot", "hs:grain_mix"],
                    },
                },
                g + "saddled": {
                    "minecraft:is_saddled": {},
                    "minecraft:input_ground_controlled": {},
                    "minecraft:can_power_jump": {},
                    "minecraft:behavior.player_ride_tamed": {},
                },
                g + "mark_none": {"minecraft:mark_variant": {"value": 0}},
                g + "mark_white_details": {"minecraft:mark_variant": {"value": 1}},
                g + "mark_white_fields": {"minecraft:mark_variant": {"value": 2}},
                g + "mark_white_dots": {"minecraft:mark_variant": {"value": 3}},
                g + "mark_black_dots": {"minecraft:mark_variant": {"value": 4}},
            },
            "components": base,
            "events": {
                "minecraft:entity_spawned": {
                    "sequence": [
                        {
                            "randomize": [
                                {"weight": 36, "add": {"component_groups": [g + "adult", g + "wild"]}},
                                {"weight": 9, "add": {"component_groups": [g + "baby"]}},
                            ]
                        },
                        {
                            "randomize": [
                                {"weight": 1, "add": {"component_groups": [g + "mark_none"]}},
                                {"weight": 1, "add": {"component_groups": [g + "mark_white_details"]}},
                                {"weight": 1, "add": {"component_groups": [g + "mark_white_fields"]}},
                                {"weight": 1, "add": {"component_groups": [g + "mark_white_dots"]}},
                                {"weight": 1, "add": {"component_groups": [g + "mark_black_dots"]}},
                            ]
                        },
                    ]
                },
                "minecraft:entity_born": {"add": {"component_groups": [g + "baby"]}},
                g + "spawn_adult": {"add": {"component_groups": [g + "adult", g + "wild"]}},
                g + "spawn_tame_adult": {"add": {"component_groups": [g + "adult", g + "tamed"]}},
                g + "on_tame": {
                    "remove": {"component_groups": [g + "wild"]},
                    "add": {"component_groups": [g + "tamed"]},
                },
                g + "grow_up": {
                    "remove": {"component_groups": [g + "baby"]},
                    "add": {"component_groups": [g + "adult", g + "wild"]},
                },
                g + "saddled": {"add": {"component_groups": [g + "saddled"]}, "play_sound": {"sound": "saddle"}},
                g + "unsaddled": {"remove": {"component_groups": [g + "saddled"]}},
            },
        },
    }


CLIENT_SCRIPTS = {
    "initialize": ["variable.eat_anim = 0.0;"],
    "pre_animation": [
        "variable.armor_texture_slot = query.armor_texture_slot(4);",
        "variable.eat_anim = math.clamp(variable.eat_anim + (query.is_grazing ? ((1.0 - variable.eat_anim) * 0.4 + 0.05) : -variable.eat_anim * 0.4 - 0.05) * query.delta_time * 20.0, 0.0, 1.0);",
        "variable.head_x_rot = query.target_x_rotation + (query.modified_move_speed > 0.2 ? (math.cos(query.modified_distance_moved * 11.46) * 11.46 * query.modified_move_speed + query.modified_move_speed * 11.46) : 0.0);",
        "variable.inverse_max_stand_eat = (1.0 - math.max(variable.stand_anim, variable.eat_anim));",
        "variable.leg_stand_factor = math.cos((query.modified_distance_moved * 38.38) + 180.0);",
        "variable.leg_x_rot_anim = variable.leg_stand_factor * 45.8 * query.modified_move_speed;",
    ],
    "animate": [
        {"walk": "query.modified_move_speed <= 0.32 || query.is_baby"},
        {"trot": "query.modified_move_speed > 0.08 && query.modified_move_speed <= 0.32 && !query.is_baby"},
        {"gallop": "query.modified_move_speed > 0.32 && !query.is_baby"},
        "look_at_player",
        {"rear": "variable.stand_anim > 0.0"},
        {"rear_up": "query.is_standing && !query.is_baby"},
        {"eat": "!query.is_standing"},
        {"tail": "variable.shake_tail"},
        {"wings": "!query.is_baby"},
    ],
    "scale": "query.is_baby ? 2.0 : 1.0",
}


MAGIC_TEXTURES = {
    "pegasus": "extras_wings",
    "infernal": "extras_horn_ash",
    "phantom_steed": "extras_horn_storm",
    "unicorn": "extras_horn_unicorn",
}

ARMOR_KEYS = ["none", "leather", "iron", "gold", "diamond", "copper", "netherite", "emerald"]
MARKINGS_KEYS = ["none", "white", "whitefield", "whitedots", "blackdots"]


def client_entity_json(breed):
    ident = f"{NS}:{breed['id']}"
    tex = f"textures/entity/{NS}"
    textures = {
        "base": f"{tex}/{breed['id']}",
        "baby_base": f"{tex}/{breed['id']}_baby",
        "none": f"{tex}/extras_none",
        "magic": f"{tex}/{MAGIC_TEXTURES.get(breed['id'], 'extras_none')}",
        "lamp_none": f"{tex}/extras_none",
        "lamp": f"{tex}/extras_lamp",
        "bags_none": f"{tex}/extras_none",
        "bags": f"{tex}/extras_bags",
    }
    for mk in MARKINGS_KEYS:
        textures[f"markings_{mk}"] = f"{tex}/markings_{mk}"
    for ak in ARMOR_KEYS:
        textures[f"armor_{ak}"] = f"{tex}/armor_{ak}"
    for cid, _cru, _col in VELTRAP_COLORS:
        textures[f"veltrap_{cid}"] = f"{tex}/veltrap_{cid}"
    return {
        "format_version": "1.10.0",
        "minecraft:client_entity": {
            "description": {
                "identifier": ident,
                "min_engine_version": "1.17.10",
                "materials": {"default": "horse_leather_armor"},
                "textures": textures,
                "geometry": {"default": "geometry.hs_horse", "baby": "geometry.horse.baby"},
                "animations": {
                    "baby_transform": "animation.horse.v3.baby_transform",
                    "walk": "animation.horse.v3.walk",
                    "trot": "animation.hs.trot",
                    "gallop": "animation.hs.gallop",
                    "eat": "animation.horse.v3.eat",
                    "rear": "animation.horse.v3.rear",
                    "rear_up": "animation.hs.rear_up",
                    "tail": "animation.horse.v3.tail",
                    "look_at_player": "animation.horse.v3.look_at_player",
                    "wings": "animation.hs.wings",
                },
                "scripts": CLIENT_SCRIPTS,
                "render_controllers": ["controller.render.horse_hs"],
                "spawn_egg": {"texture": "spawn_egg_horse"},
            }
        },
    }


def render_controller_json():
    return {
        "format_version": "1.8.0",
        "render_controllers": {
            "controller.render.horse_hs": {
                "part_visibility": [
                    {"Saddle": "query.is_saddled"},
                    {"Bit*": "query.is_saddled"},
                    {"Bridle": "query.is_saddled"},
                    {"Reins*": "query.is_saddled && query.has_rider"},
                    {"Bag*": "query.property('hs:bags') && !query.is_baby"},
                    {"MuleEar*": False},
                    {"Blanket": "query.property('hs:veltrap') > 0 && !query.is_baby"},
                    {"Lamp": "query.property('hs:lamp') && !query.is_baby"},
                    {"Wing*": True},
                    {"Horn*": True},
                ],
                "arrays": {
                    "textures": {
                        "Array.markings": [f"Texture.markings_{mk}" for mk in MARKINGS_KEYS],
                        "Array.armor": [f"Texture.armor_{ak}" for ak in ARMOR_KEYS],
                        "Array.veltrap": ["Texture.veltrap_none"] + [f"Texture.veltrap_{cid}" for cid, _ru, _col in VELTRAP_COLORS],
                        "Array.lamp": ["Texture.lamp_none", "Texture.lamp"],
                        "Array.bags": ["Texture.bags_none", "Texture.bags"],
                    }
                },
                "geometry": "query.is_baby ? Geometry.baby : Geometry.default",
                "materials": [{"*": "Material.default"}],
                "textures": [
                    "query.is_baby ? Texture.baby_base : Texture.base",
                    "query.is_baby ? Texture.none : Array.markings[query.mark_variant]",
                    "query.is_baby ? Texture.none : Array.armor[variable.armor_texture_slot]",
                    "query.is_baby ? Texture.none : Texture.magic",
                    "query.is_baby ? Texture.none : Array.veltrap[query.property('hs:veltrap')]",
                    "query.is_baby ? Texture.none : Array.lamp[query.property('hs:lamp')]",
                    "query.is_baby ? Texture.none : Array.bags[query.property('hs:bags')]",
                ],
                "color": {
                    "r": "variable.armor_texture_slot ? query.armor_color_slot(4, 0) : this",
                    "g": "variable.armor_texture_slot ? query.armor_color_slot(4, 1) : this",
                    "b": "variable.armor_texture_slot ? query.armor_color_slot(4, 2) : this",
                    "a": "variable.armor_texture_slot ? query.armor_color_slot(4, 3) : this",
                },
            },
            "controller.render.hs_utility": {
                "geometry": "Geometry.default",
                "materials": [{"*": "Material.default"}],
                "textures": ["Texture.default"],
            },
        },
    }


# --------------------------------------------------------------------------
# Textures: coats
# --------------------------------------------------------------------------

def hsv_shift(r, g, b, hue=0.0, sat=1.0, val=1.0):
    hh, ss, vv = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    hh = (hh + hue) % 1.0
    ss = min(1.0, ss * sat)
    vv = min(1.0, vv * val)
    rr, gg, bb = colorsys.hsv_to_rgb(hh, ss, vv)
    return int(rr * 255), int(gg * 255), int(bb * 255)


def _hash(x, y, seed):
    v = (x * 73856093) ^ (y * 19349663) ^ (seed * 83492791)
    v = (v ^ (v >> 13)) * 1274126177 & 0xFFFFFFFF
    return ((v ^ (v >> 16)) & 0xFFFF) / 65535.0


def make_coat(src, breed, seed):
    img = src.convert("RGBA")
    px = img.load()
    coat = breed["coat"]
    hue, sat, val = coat.get("hue", 0.0), coat.get("sat", 1.0), coat.get("val", 1.0)
    pattern = coat.get("pattern")
    density = coat.get("density", 0.0)
    spot = coat.get("spot")
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            rr, gg, bb = hsv_shift(r, g, b, hue, sat, val)
            if pattern == "spots" and spot:
                if _hash(x // 2, y // 2, seed) < density:
                    rr, gg, bb = hsv_shift(r, g, b, spot.get("hue", 0.0), spot.get("sat", 1.0), spot.get("val", 1.0))
            elif pattern == "dapple":
                n = _hash(x, y, seed)
                if n < density:
                    rr, gg, bb = hsv_shift(rr, gg, bb, 0.0, 0.5, 1.22)
                elif n < density * 1.7:
                    rr, gg, bb = hsv_shift(rr, gg, bb, 0.0, 0.9, 0.8)
            px[x, y] = (rr, gg, bb, a)
    return img


# --------------------------------------------------------------------------
# Pixel icons
# --------------------------------------------------------------------------

def hex_rgb(h):
    h = h.lstrip("#")
    return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)


def new_icon():
    return Image.new("RGBA", (16, 16), (0, 0, 0, 0))


def put(px, x, y, c):
    if 0 <= x < 16 and 0 <= y < 16:
        px[x, y] = (c[0], c[1], c[2], 255)


def rect(px, x0, y0, x1, y1, c):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            put(px, x, y, c)


def make_icon(kind, main, accent, extra=None):
    img = new_icon()
    px = img.load()
    m = hex_rgb(main)
    a = hex_rgb(accent)
    e = hex_rgb(extra) if extra else m
    if kind == "grain":  # oats: stalk with seeds
        for i in range(3, 14):
            put(px, 8, i, a)
        for y in (4, 7, 10):
            put(px, 7, y, m); put(px, 9, y - 1, m); put(px, 6, y - 1, m); put(px, 10, y, m)
    elif kind == "leaf":  # clover
        for cx, cy in ((6, 6), (10, 6), (6, 10), (10, 10)):
            rect(px, cx - 2, cy - 2, cx + 1, cy + 1, m)
        rect(px, 8, 8, 8, 14, a)
    elif kind == "root":  # carrot
        for i in range(4, 13):
            put(px, i, 15 - i, m); put(px, i + 1, 15 - i, m)
        put(px, 4, 3, a); put(px, 5, 2, a); put(px, 6, 2, a); put(px, 12, 3, a)
    elif kind == "bale":
        rect(px, 2, 4, 13, 12, m)
        for x in (5, 8, 11):
            rect(px, x, 4, x, 12, a)
        rect(px, 2, 4, 13, 5, e)
    elif kind == "bowl":
        rect(px, 3, 8, 12, 9, a); rect(px, 4, 10, 11, 11, a); rect(px, 5, 12, 10, 13, a)
        rect(px, 4, 6, 11, 7, m); put(px, 6, 5, m); put(px, 9, 5, m)
    elif kind == "cube":
        rect(px, 4, 4, 11, 11, m); rect(px, 4, 4, 11, 5, e); rect(px, 4, 11, 11, 11, a)
    elif kind == "whip":
        for i in range(2, 14):
            put(px, i, 15 - i, a); put(px, i + 1, 15 - i, a)
        rect(px, 2, 11, 4, 14, m)
        for y in (2, 3, 4):
            put(px, 14, y, e)
    elif kind == "rope":
        pts = [(8, 2), (11, 3), (13, 6), (13, 9), (11, 12), (8, 13), (5, 12), (3, 9), (3, 6), (5, 3)]
        for (x, y) in pts:
            rect(px, x - 1, y - 1, x, y, m)
        put(px, 7, 14, a); put(px, 9, 14, a)
    elif kind == "horn":
        for y in range(2, 14):
            w = 2 + (y - 2) // 4
            rect(px, 8 - w, y, 8 + w, y, m)
        rect(px, 4, 11, 11, 13, a)
        put(px, 8, 2, e); put(px, 7, 3, e)
    elif kind == "scroll":
        rect(px, 3, 3, 12, 13, m)
        for y in (5, 7, 9, 11):
            rect(px, 5, y, 10, y, a)
        rect(px, 3, 2, 12, 3, e); rect(px, 3, 13, 12, 14, e)
    elif kind == "saddle":
        rect(px, 2, 4, 13, 6, m); rect(px, 4, 2, 11, 3, m)
        rect(px, 3, 7, 5, 12, m); rect(px, 10, 7, 12, 12, m)
        rect(px, 6, 8, 9, 10, a); rect(px, 1, 13, 14, 14, a)
    elif kind == "horseshoe":
        for (x, y) in [(4, 3), (5, 2), (6, 2), (9, 2), (10, 2), (11, 3), (3, 4), (3, 5), (3, 6), (3, 7), (3, 8), (4, 9), (5, 10), (12, 4), (12, 5), (12, 6), (12, 7), (12, 8), (11, 9), (10, 10), (6, 11), (7, 11), (8, 11), (9, 11)]:
            put(px, x, y, m); put(px, x + (1 if x < 8 else 0), y, m)
        for (x, y) in [(3, 4), (12, 4), (5, 11), (10, 11)]:
            put(px, x, y, a)
    elif kind == "cloth":
        rect(px, 2, 3, 13, 13, m)
        for y in range(3, 14, 2):
            for x in range(2, 14, 2):
                put(px, x, y, a)
        rect(px, 2, 3, 13, 4, e); rect(px, 2, 12, 13, 13, e)
    elif kind == "armor":
        rect(px, 4, 2, 11, 5, m); rect(px, 2, 4, 4, 8, m); rect(px, 11, 4, 13, 8, m)
        rect(px, 5, 6, 10, 13, m); rect(px, 7, 8, 8, 12, a); rect(px, 5, 13, 10, 14, a)
    elif kind == "lamp":
        rect(px, 5, 2, 10, 3, a); rect(px, 4, 4, 11, 11, m)
        rect(px, 6, 6, 9, 9, e); rect(px, 5, 12, 10, 13, a)
    elif kind == "cart":
        rect(px, 2, 5, 13, 9, m); rect(px, 2, 5, 13, 6, a)
        rect(px, 4, 10, 6, 12, a); rect(px, 9, 10, 11, 12, a)
        rect(px, 7, 2, 8, 4, e)
    elif kind == "plank":
        rect(px, 2, 4, 13, 11, m)
        for y in (6, 8, 10):
            rect(px, 2, y, 13, y, a)
    elif kind == "trough":
        rect(px, 1, 6, 14, 7, m); rect(px, 2, 8, 13, 10, a); rect(px, 1, 11, 14, 12, m)
        rect(px, 5, 5, 10, 6, e)
    elif kind == "post":
        rect(px, 7, 4, 8, 14, m); rect(px, 2, 5, 13, 6, a); rect(px, 3, 7, 12, 7, e)
    elif kind == "gate":
        rect(px, 2, 4, 13, 5, m); rect(px, 2, 10, 13, 11, m)
        rect(px, 3, 4, 4, 14, a); rect(px, 11, 4, 12, 14, a)
        for x in (7, 8):
            rect(px, x, 5, x, 10, a)
    elif kind == "rack":
        rect(px, 2, 3, 13, 4, m); rect(px, 3, 4, 4, 14, a); rect(px, 11, 4, 12, 14, a)
        rect(px, 5, 5, 10, 8, e); rect(px, 5, 9, 10, 10, m)
    elif kind == "salt":
        rect(px, 3, 5, 12, 12, m); rect(px, 4, 3, 11, 4, e)
        for (x, y) in ((5, 7), (9, 6), (7, 9), (11, 9), (5, 10)):
            put(px, x, y, a)
    elif kind == "ingot":
        rect(px, 3, 6, 12, 10, m); rect(px, 4, 5, 11, 5, e); rect(px, 3, 10, 12, 11, a)
        rect(px, 5, 7, 10, 7, e)
    elif kind == "bottle":
        rect(px, 6, 2, 9, 4, e); rect(px, 5, 5, 10, 12, m); rect(px, 6, 7, 9, 11, a)
    elif kind == "rye":  # rye: thin stalk with drooping ear
        for i in range(4, 14):
            put(px, 8, i, a)
        for y in (4, 6, 8, 10, 12):
            put(px, 7, y, m); put(px, 8, y, m); put(px, 9, y - 1, m); put(px, 10, y - 1, e)
    elif kind == "barley":  # barley: ear with long awns
        for i in range(4, 14):
            put(px, 8, i, a)
        for y in (4, 6, 8, 10):
            put(px, 7, y, m); put(px, 9, y, m); put(px, 6, max(1, y - 2), m); put(px, 10, max(1, y - 2), m)
    elif kind == "sunflower":
        for (x, y) in ((7, 2), (8, 2), (6, 3), (9, 3), (5, 5), (10, 5), (5, 6), (10, 6), (6, 8), (9, 8), (7, 9), (8, 9)):
            put(px, x, y, m)
        rect(px, 7, 5, 8, 6, a)
        for y in range(10, 16):
            put(px, 8, y, e)
        put(px, 6, 12, e); put(px, 10, 11, e)
    elif kind == "herb":  # bundle of grass tied with a ribbon
        for x0, x1 in ((4, 5), (7, 6), (11, 10)):
            for i in range(12):
                put(px, x0 + (x1 - x0) * i // 12, 13 - i, m)
        rect(px, 5, 11, 10, 12, a)
        put(px, 6, 4, e); put(px, 10, 3, e)
    elif kind == "seeds":
        for (x, y) in ((4, 5), (6, 4), (8, 6), (10, 5), (5, 8), (7, 9), (9, 8), (11, 9), (6, 11), (8, 12), (10, 11)):
            put(px, x, y, m); put(px, x + 1, y + 1, a)
    elif kind == "book":
        rect(px, 3, 2, 12, 13, m); rect(px, 4, 3, 11, 12, e)
        rect(px, 5, 5, 10, 5, a); rect(px, 5, 7, 10, 7, a); rect(px, 5, 9, 9, 9, a)
        rect(px, 3, 2, 3, 13, a); rect(px, 11, 2, 12, 2, a); rect(px, 11, 13, 12, 13, a)
    else:
        rect(px, 3, 3, 12, 12, m); rect(px, 5, 5, 10, 10, a)
    return img


# --------------------------------------------------------------------------
# Items / blocks / recipes definitions
# --------------------------------------------------------------------------

VELTRAP_COLORS = [
    ("white", "Белый", "#f2f2f2"), ("orange", "Оранжевый", "#f0882a"), ("magenta", "Пурпурный", "#c74fbf"),
    ("light_blue", "Голубой", "#5ab8e8"), ("yellow", "Жёлтый", "#f2d94a"), ("lime", "Лаймовый", "#7ad64a"),
    ("pink", "Розовый", "#f29ab8"), ("gray", "Серый", "#5a5d62"), ("light_gray", "Светло-серый", "#a6a6ad"),
    ("cyan", "Бирюзовый", "#2a9a9a"), ("purple", "Фиолетовый", "#7a3fc0"), ("blue", "Синий", "#3a4ec7"),
    ("brown", "Коричневый", "#7a5230"), ("green", "Зелёный", "#3f7a2f"), ("red", "Красный", "#c03636"),
    ("black", "Чёрный", "#232323"),
]

# (id, ru, en, category, icon kind, main, accent, extra)
ITEMS = [
    ("oats", "Овёс", "Oats", "items", "grain", "#d9b45a", "#8a6a2a", None),
    ("oat_sheaf", "Овсяный сноп", "Oat Sheaf", "items", "bale", "#d9a94a", "#8a5f22", "#f0d27a"),
    ("clover", "Клевер", "Clover", "items", "leaf", "#3f9a4a", "#2f6a35", None),
    ("sweet_carrot", "Сладкая морковь", "Sweet Carrot", "items", "root", "#f08a2a", "#3f9a4a", None),
    ("oat_mash", "Овсяная мешанка", "Oat Mash", "items", "bowl", "#d9b45a", "#7a5230", None),
    ("sugar_cube", "Сахарный кубик", "Sugar Cube", "items", "cube", "#f4f4f4", "#ffffff", "#d8d8d8"),
    ("oat_seeds", "Семена овса", "Oat Seeds", "nature", "seeds", "#d9b45a", "#8a6a2a", None),
    ("rye", "Рожь", "Rye", "items", "rye", "#b89a4a", "#6a5a2a", "#d9c27a"),
    ("barley", "Ячмень", "Barley", "items", "barley", "#d9c27a", "#7a6a2a", "#f0e0a0"),
    ("sunflower", "Подсолнух", "Sunflower", "items", "sunflower", "#f2c83a", "#5a3a1a", "#3f9a4a"),
    ("rye_seeds", "Семена ржи", "Rye Seeds", "nature", "seeds", "#b89a4a", "#6a5a2a", None),
    ("barley_seeds", "Семена ячменя", "Barley Seeds", "nature", "seeds", "#d9c27a", "#7a6a2a", None),
    ("sunflower_seeds", "Семена подсолнуха", "Sunflower Seeds", "nature", "seeds", "#5a3a1a", "#efe2bd", None),
    ("grain_mix", "Зерновая мешанка", "Grain Mix", "items", "bowl", "#c9a04a", "#7a5230", None),
    ("herb_bundle", "Пучок трав", "Herb Bundle", "items", "herb", "#4a9a3a", "#b89a5a", "#9ad06a"),
    ("whip", "Хлыст", "Whip", "equipment", "whip", "#7a5230", "#3a2a1a", "#d9d9d9"),
    ("lasso", "Лассо", "Lasso", "equipment", "rope", "#d9c08a", "#8a6a3a", None),
    ("mythic_horn", "Мифический рог", "Mythic Horn", "equipment", "horn", "#e8d27a", "#7a5a9a", "#fff2a8"),
    ("horse_scroll", "Свиток лошадей", "Horse Scroll", "equipment", "scroll", "#efe2bd", "#7a5a2a", "#c9a85a"),
    ("contract_book", "Книга контрактов", "Contract Book", "equipment", "book", "#8a5a2a", "#efe2bd", "#c9a85a"),
    ("name_book", "Книга кличек", "Name Book", "equipment", "book", "#3a5a8a", "#efe2bd", "#f0d27a"),
    ("saddle_race", "Скаковое седло", "Racing Saddle", "equipment", "saddle", "#b8562a", "#f0d27a", "#3a2a1a"),
    ("saddle_battle", "Боевое седло", "Battle Saddle", "equipment", "saddle", "#575b63", "#d9d9d9", "#2a2d33"),
    ("saddle_pack", "Вьючное седло", "Pack Saddle", "equipment", "saddle", "#8a6a3a", "#c9b27a", "#4a3a20"),
    ("saddle_royal", "Королевское седло", "Royal Saddle", "equipment", "saddle", "#8a2a5a", "#f0d27a", "#4a1030"),
    ("copper_horseshoe", "Медная подкова", "Copper Horseshoe", "equipment", "horseshoe", "#c97a4a", "#f0a06a", None),
    ("iron_horseshoe", "Железная подкова", "Iron Horseshoe", "equipment", "horseshoe", "#c9ccd1", "#f2f4f7", None),
    ("gold_horseshoe", "Золотая подкова", "Gold Horseshoe", "equipment", "horseshoe", "#f2d24a", "#fff2a0", None),
    ("diamond_horseshoe", "Алмазная подкова", "Diamond Horseshoe", "equipment", "horseshoe", "#5ae0d8", "#c8fff8", None),
    ("netherite_horseshoe", "Незеритовая подкова", "Netherite Horseshoe", "equipment", "horseshoe", "#4a4550", "#8a8494", None),
    ("winter_horseshoe", "Зимняя подкова", "Winter Horseshoe", "equipment", "horseshoe", "#9ad0f0", "#e8f6ff", None),
    ("light_horseshoe", "Лёгкая подкова", "Light Horseshoe", "equipment", "horseshoe", "#e8d9a0", "#fff8d8", None),
    ("copper_horse_armor", "Медная конская броня", "Copper Horse Armor", "equipment", "armor", "#c97a4a", "#f0a06a", "#8a4a2a"),
    ("emerald_horse_armor", "Изумрудная конская броня", "Emerald Horse Armor", "equipment", "armor", "#3fc06a", "#9af0b0", "#1f7a3a"),
    ("netherite_horse_armor", "Незеритовая конская броня", "Netherite Horse Armor", "equipment", "armor", "#4a4550", "#8a8494", "#2a2630"),
    ("saddle_lamp", "Фонарь на седло", "Saddle Lamp", "equipment", "lamp", "#8a6a3a", "#5a4020", "#ffd86a"),
    ("cart", "Грузовая телега", "Cargo Cart", "equipment", "cart", "#8a6a3a", "#5a4020", "#d9c08a"),
    ("carriage", "Пассажирская карета", "Carriage", "equipment", "cart", "#8a2a2a", "#5a1a1a", "#f0d27a"),
    ("plow", "Плуг", "Plow", "equipment", "plank", "#8a8a8a", "#5a5a5a", "#c9c9c9"),
]

for cid, cru, col in VELTRAP_COLORS:
    ITEMS.append((f"veltrap_{cid}", f"Вальтрап ({cru.lower()})", f"Veltrap ({cid})", "equipment", "cloth", col, "#ffffff" if cid not in ("white", "yellow", "lime", "light_blue") else "#555555", "#2a2a2a"))

BLOCKS = [
    ("feed_trough", "Кормушка с сеном", "Feed Trough", "trough", "#8a6a3a", "#d9b45a", "#5a4020"),
    ("water_trough", "Поилка с водой", "Water Trough", "trough", "#7a7a82", "#3f9ad0", "#4a4a52"),
    ("hitching_post", "Перекладина для привязи", "Hitching Post", "post", "#8a6a3a", "#c9a86a", "#5a4020"),
    ("stall", "Стойло", "Stall", "plank", "#a98a5a", "#7a5a3a", "#d9c08a"),
    ("paddock_gate", "Ворота для загона", "Paddock Gate", "gate", "#a98a5a", "#7a5a3a", "#d9c08a"),
    ("saddle_rack", "Подставка для сёдел", "Saddle Rack", "rack", "#8a6a3a", "#c9a86a", "#b8562a"),
    ("salt_lick", "Блок-лизунец соли", "Salt Lick", "salt", "#e8e4dc", "#ffffff", "#c9c2b0"),
]

# Crops: blocks with growth stages. The seed item places the crop block.
# stages = number of growth states (0 .. stages-1)
CROPS = [
    {"id": "oat_crop", "produce": "hs:oats", "seed": "hs:oat_seeds", "stages": 4, "kind": "oats",
     "main": "#d9b45a", "accent": "#4a8a3a", "soil": ["minecraft:farmland"], "ripe": [2, 3]},
    {"id": "clover_plant", "produce": "hs:clover", "seed": "hs:clover", "stages": 3, "kind": "clover",
     "main": "#3f9a4a", "accent": "#f0d8f0", "soil": ["minecraft:grass_block", "minecraft:dirt", "minecraft:podzol", "minecraft:moss_block"], "ripe": [2, 3]},
    {"id": "sweet_carrot_crop", "produce": "hs:sweet_carrot", "seed": "hs:sweet_carrot", "stages": 4, "kind": "carrot",
     "main": "#f08a2a", "accent": "#3f9a4a", "soil": ["minecraft:farmland"], "ripe": [2, 3]},
    {"id": "rye_crop", "produce": "hs:rye", "seed": "hs:rye_seeds", "stages": 4, "kind": "rye",
     "main": "#b89a4a", "accent": "#6a8a3a", "soil": ["minecraft:farmland"], "ripe": [3]},
    {"id": "barley_crop", "produce": "hs:barley", "seed": "hs:barley_seeds", "stages": 4, "kind": "barley",
     "main": "#d9c27a", "accent": "#8a9a3a", "soil": ["minecraft:farmland"], "ripe": [3]},
    {"id": "sunflower_crop", "produce": "hs:sunflower", "seed": "hs:sunflower_seeds", "stages": 4, "kind": "sunflower",
     "main": "#f2c83a", "accent": "#3f8a3a", "soil": ["minecraft:farmland"], "ripe": [3]},
]

# recipes: id -> dict(kind="shaped"/"shapeless", ...)
RECIPES = {
    "saddle": {"shapeless": ["leather", "leather", "leather", "leather", "iron_ingot"], "result": "minecraft:saddle", "count": 1},
    "oat_seeds": {"shapeless": ["hs:oats"], "result": "hs:oat_seeds", "count": 2},
    "oats_from_sheaf": {"shapeless": ["hs:oat_sheaf"], "result": "hs:oats", "count": 9},
    "oat_sheaf": {"shaped": ["OOO", "OOO", "OOO"], "key": {"O": "hs:oats"}, "result": "hs:oat_sheaf", "count": 1},
    "sweet_carrot": {"shapeless": ["carrot", "sugar"], "result": "hs:sweet_carrot", "count": 1},
    "oat_mash": {"shapeless": ["bowl", "hs:oats", "apple", "sugar"], "result": "hs:oat_mash", "count": 1},
    "sugar_cube": {"shapeless": ["sugar", "sugar"], "result": "hs:sugar_cube", "count": 1},
    "whip": {"shapeless": ["stick", "string", "leather"], "result": "hs:whip", "count": 1},
    "lasso": {"shapeless": ["string", "string", "string", "leather"], "result": "hs:lasso", "count": 1},
    "mythic_horn": {"shapeless": ["goat_horn", "diamond", "gold_ingot"], "result": "hs:mythic_horn", "count": 1},
    "horse_scroll": {"shapeless": ["paper", "paper", "feather"], "result": "hs:horse_scroll", "count": 1},
    "contract_book": {"shapeless": ["book", "paper", "feather"], "result": "hs:contract_book", "count": 1},
    "name_book": {"shapeless": ["book", "paper", "gold_nugget"], "result": "hs:name_book", "count": 1},
    "saddle_race": {"shapeless": ["saddle", "leather", "feather"], "result": "hs:saddle_race", "count": 1},
    "saddle_battle": {"shapeless": ["saddle", "iron_ingot", "leather"], "result": "hs:saddle_battle", "count": 1},
    "saddle_pack": {"shapeless": ["saddle", "chest", "leather"], "result": "hs:saddle_pack", "count": 1},
    "saddle_royal": {"shapeless": ["saddle", "gold_ingot", "diamond", "red_dye"], "result": "hs:saddle_royal", "count": 1},
    "saddle_lamp": {"shapeless": ["lantern", "iron_ingot"], "result": "hs:saddle_lamp", "count": 1},
    "copper_horseshoe": {"shaped": ["I I", "I I"], "key": {"I": "copper_ingot"}, "result": "hs:copper_horseshoe", "count": 1},
    "iron_horseshoe": {"shaped": ["I I", "I I"], "key": {"I": "iron_ingot"}, "result": "hs:iron_horseshoe", "count": 1},
    "gold_horseshoe": {"shaped": ["I I", "I I"], "key": {"I": "gold_ingot"}, "result": "hs:gold_horseshoe", "count": 1},
    "diamond_horseshoe": {"shaped": ["I I", "I I"], "key": {"I": "diamond"}, "result": "hs:diamond_horseshoe", "count": 1},
    "netherite_horseshoe": {"shaped": ["I I", "I I"], "key": {"I": "netherite_ingot"}, "result": "hs:netherite_horseshoe", "count": 1},
    "winter_horseshoe": {"shapeless": ["iron_ingot", "iron_ingot", "snowball", "snowball"], "result": "hs:winter_horseshoe", "count": 1},
    "light_horseshoe": {"shapeless": ["iron_ingot", "iron_ingot", "feather", "feather"], "result": "hs:light_horseshoe", "count": 1},
    "copper_horse_armor": {"shaped": ["X X", "XXX", "X X"], "key": {"X": "copper_ingot"}, "result": "hs:copper_horse_armor", "count": 1},
    "emerald_horse_armor": {"shaped": ["X X", "XXX", "X X"], "key": {"X": "emerald"}, "result": "hs:emerald_horse_armor", "count": 1},
    "netherite_horse_armor": {"shaped": ["X X", "XXX", "X X"], "key": {"X": "netherite_ingot"}, "result": "hs:netherite_horse_armor", "count": 1},
    "cart": {"shaped": ["P P", "PCP", "P P"], "key": {"P": "planks", "C": "chest"}, "result": "hs:cart", "count": 1},
    "carriage": {"shapeless": ["hs:cart", "planks", "planks", "wool"], "result": "hs:carriage", "count": 1},
    "plow": {"shapeless": ["iron_ingot", "iron_ingot", "iron_ingot", "stick", "stick"], "result": "hs:plow", "count": 1},
    "feed_trough": {"shapeless": ["planks", "planks", "planks", "hay_block"], "result": "hs:feed_trough", "count": 1},
    "water_trough": {"shapeless": ["planks", "planks", "planks", "bucket"], "result": "hs:water_trough", "count": 1},
    "hitching_post": {"shapeless": ["fence", "fence", "planks"], "result": "hs:hitching_post", "count": 1},
    "stall": {"shapeless": ["planks", "planks", "planks", "planks"], "result": "hs:stall", "count": 2},
    "paddock_gate": {"shapeless": ["fence", "fence", "planks", "planks"], "result": "hs:paddock_gate", "count": 2},
    "saddle_rack": {"shapeless": ["fence", "planks", "stick", "stick"], "result": "hs:saddle_rack", "count": 1},
    "salt_lick": {"shapeless": ["sugar", "sugar", "sand", "gravel"], "result": "hs:salt_lick", "count": 1},
    "sunflower_seeds": {"shapeless": ["hs:sunflower"], "result": "hs:sunflower_seeds", "count": 2},
    "grain_mix": {"shapeless": ["bowl", "hs:rye", "hs:barley", "sugar"], "result": "hs:grain_mix", "count": 1},
    "herb_bundle": {"shapeless": ["fern", "short_grass", "hs:clover"], "result": "hs:herb_bundle", "count": 1},
}

for cid, cru, col in VELTRAP_COLORS:
    RECIPES[f"veltrap_{cid}"] = {"shapeless": [f"{cid}_wool", f"{cid}_wool"], "result": f"hs:veltrap_{cid}", "count": 1}


def item_json(item_id, category, block=None):
    comps = {
        "minecraft:icon": f"hs_{item_id}",
        "minecraft:max_stack_size": 64 if category == "items" else 1,
    }
    if category == "items":
        comps["minecraft:max_stack_size"] = 64
    if block:
        comps["minecraft:block_placer"] = {"block": f"{NS}:{block}"}
        comps["minecraft:max_stack_size"] = 64
    return {
        "format_version": "1.21.90",
        "minecraft:item": {
            "description": {
                "identifier": f"{NS}:{item_id}",
                "menu_category": {"category": category},
            },
            "components": comps,
        },
    }


def recipe_json(rid, rec):
    if "shaped" in rec:
        data = {
            "format_version": "1.20.10",
            "minecraft:recipe_shaped": {
                "description": {"identifier": f"{NS}:{rid}"},
                "tags": ["crafting_table"],
                "pattern": rec["shaped"],
                "key": {k: {"item": v} for k, v in rec["key"].items()},
                "unlock": {"context": "AlwaysUnlocked"},
                "result": {"item": rec["result"], "count": rec.get("count", 1)},
            },
        }
    else:
        data = {
            "format_version": "1.20.10",
            "minecraft:recipe_shapeless": {
                "description": {"identifier": f"{NS}:{rid}"},
                "tags": ["crafting_table"],
                "ingredients": [{"item": v} for v in rec["shapeless"]],
                "unlock": {"context": "AlwaysUnlocked"},
                "result": {"item": rec["result"], "count": rec.get("count", 1)},
            },
        }
    return data


def block_json(bid, category="construction"):
    return {
        "format_version": "1.26.0",
        "minecraft:block": {
            "description": {
                "identifier": f"{NS}:{bid}",
                "menu_category": {"category": category},
            },
            "components": {
                "minecraft:geometry": "minecraft:geometry.full_block",
                "minecraft:material_instances": {
                    "*": {"texture": f"hs_{bid}", "render_method": "opaque"},
                },
                "minecraft:destructible_by_mining": {"seconds_to_destroy": 1.5},
                "minecraft:destructible_by_explosion": {"explosion_resistance": 3.0},
                "minecraft:map_color": "#8a6a3a",
                "minecraft:loot": f"loot_tables/blocks/{NS}_{bid}.json",
            },
        },
    }


def block_texture(kind, main, accent, extra):
    img = make_icon(kind, main, accent, extra).resize((16, 16), Image.NEAREST)
    # tile-friendly background border
    px = img.load()
    m = hex_rgb(main)
    a = hex_rgb(accent)
    for i in range(16):
        px[i, 0] = (m[0], m[1], m[2], 255)
        px[0, i] = (m[0], m[1], m[2], 255)
        px[15, i] = (a[0], a[1], a[2], 255)
        px[i, 15] = (a[0], a[1], a[2], 255)
    return img


# --------------------------------------------------------------------------
# Crops (blocks with growth stages)
# --------------------------------------------------------------------------

def crop_texture(kind, stage, max_stage):
    img = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
    px = img.load()
    grow = stage / max(1, max_stage - 1)
    green = hex_rgb("#4a8a3a")
    green_d = hex_rgb("#2f6a2a")
    if kind == "oats":
        h = 3 + int(grow * 10)
        for x, off in ((5, 0), (8, 1), (11, 0)):
            for y in range(15, 15 - h - off, -1):
                put(px, x, y, green if y % 3 else green_d)
            if stage >= 1:
                top = 15 - h - off
                if stage == max_stage - 1:
                    for yy in range(top, min(16, top + 4)):
                        put(px, x - 1, yy, hex_rgb("#d9b45a")); put(px, x + 1, yy + 1, hex_rgb("#f0d27a"))
                else:
                    put(px, x, top, hex_rgb("#b9d06a"))
        if stage >= 1:
            put(px, 7, 12, green_d); put(px, 9, 11, green_d); put(px, 4, 10, green)
    elif kind == "clover":
        r = 1 + int(grow * 4)
        for cx, cy in ((5, 11), (10, 11), (7, 8), (9, 12)):
            rr = max(1, r - (1 if cy == 8 else 0))
            for dy in range(-rr, rr + 1):
                for dx in range(-rr, rr + 1):
                    if abs(dx) + abs(dy) <= rr + 1:
                        put(px, cx + dx, cy + dy, green_d if (dx + dy) % 2 else green)
        if stage == max_stage - 1:
            for (fx, fy) in ((5, 10), (10, 10), (7, 7)):
                put(px, fx, fy, hex_rgb("#f0d8f0")); put(px, fx + 1, fy + 1, hex_rgb("#f2a8c8"))
    elif kind == "rye":
        h = 3 + int(grow * 10)
        g1, g2 = hex_rgb("#7a8a3a"), hex_rgb("#566a2a")
        for x, off in ((5, 0), (8, 1), (11, 0)):
            for y in range(15, 15 - h - off, -1):
                put(px, x, y, g1 if y % 3 else g2)
            if stage >= 1:
                top = 15 - h - off
                if stage == max_stage - 1:
                    for yy in range(top, min(16, top + 5)):
                        put(px, x, yy, hex_rgb("#b89a4a")); put(px, x - 1, yy + 1, hex_rgb("#d9c27a"))
                else:
                    put(px, x, top, hex_rgb("#9ab06a"))
    elif kind == "barley":
        h = 3 + int(grow * 9)
        g1, g2 = hex_rgb("#9aa83a"), hex_rgb("#6a7a2a")
        for x, off in ((6, 0), (8, 1), (10, 0)):
            for y in range(15, 15 - h - off, -1):
                put(px, x, y, g1 if y % 2 else g2)
            if stage >= 1:
                top = 15 - h - off
                if stage == max_stage - 1:
                    for yy in range(top, min(16, top + 4)):
                        put(px, x, yy, hex_rgb("#e0cc7a")); put(px, x - 1, yy + 2, hex_rgb("#f0e0a0"))
                else:
                    put(px, x, top, hex_rgb("#c9d87a"))
    elif kind == "sunflower":
        stem_h = 3 + int(grow * 8)
        g1, g2 = hex_rgb("#3f8a3a"), hex_rgb("#2f6a2a")
        for y in range(15, 15 - stem_h, -1):
            put(px, 8, y, g1 if y % 2 else g2)
        put(px, 6, max(0, 15 - stem_h // 2), g1); put(px, 10, max(0, 15 - stem_h // 2), g1)
        if stage == max_stage - 1:
            top = 15 - stem_h
            for (dx, dy) in ((0, -4), (1, -4), (-1, -3), (2, -3), (-1, -2), (2, -2), (0, -1), (1, -1)):
                put(px, 8 + dx, max(0, top + dy), hex_rgb("#f2c83a"))
            rect(px, 8, max(0, top - 3), 9, max(0, top - 2), hex_rgb("#5a3a1a"))
        elif stage >= 1:
            put(px, 8, max(0, 14 - stem_h), hex_rgb("#c9d87a")); put(px, 9, max(0, 14 - stem_h), hex_rgb("#c9d87a"))
    else:  # carrot
        h = 3 + int(grow * 9)
        for x in (6, 8, 10):
            for y in range(15, 15 - h, -1):
                if (x + y) % 3 != 0:
                    put(px, x, y, green if y % 2 else green_d)
        if stage == max_stage - 1:
            rect(px, 6, 12, 9, 14, hex_rgb("#f08a2a")); put(px, 7, 13, hex_rgb("#ffb84a"))
        elif stage >= 1:
            put(px, 7, 14, hex_rgb("#f08a2a"))
    return img


def crop_block_json(crop):
    cid = crop["id"]
    stages = crop["stages"]
    def mat(st):
        return {"*": {"texture": f"hs_{cid}_{st}", "render_method": "alpha_test", "face_dimming": False, "ambient_occlusion": False}}
    comps = {
        "minecraft:collision_box": False,
        "minecraft:selection_box": {"origin": [-8, 0, -8], "size": [16, 8, 16]},
        "minecraft:geometry": "minecraft:geometry.cross",
        "minecraft:material_instances": mat(0),
        "minecraft:light_dampening": 0,
        "minecraft:placement_filter": {"conditions": [{"allowed_faces": ["up"], "block_filter": crop["soil"]}]},
        "minecraft:destructible_by_mining": {"seconds_to_destroy": 0},
        "minecraft:destructible_by_explosion": {"explosion_resistance": 0},
        "minecraft:loot": f"loot_tables/blocks/{NS}_{cid}_young.json",
        "minecraft:map_color": crop["main"],
    }
    perms = []
    for st in range(1, stages):
        pc = {
            "minecraft:material_instances": mat(st),
            "minecraft:selection_box": {"origin": [-8, 0, -8], "size": [16, round(8 + 8 * st / (stages - 1), 1), 16]},
        }
        if st == stages - 1:
            pc["minecraft:loot"] = f"loot_tables/blocks/{NS}_{cid}_ripe.json"
        perms.append({"condition": f"q.block_state('hs:growth') == {st}", "components": pc})
    return {
        "format_version": "1.26.0",
        "minecraft:block": {
            "description": {
                "identifier": f"{NS}:{cid}",
                "states": {"hs:growth": list(range(stages))},
                "menu_category": {"category": "none"},
            },
            "components": comps,
            "permutations": perms,
        },
    }


def crop_loot(seed_item, produce_item, ripe):
    def pool(item, lo, hi):
        e = {"type": "item", "name": item, "weight": 1}
        if lo != 1 or hi != 1:
            e["functions"] = [{"function": "set_count", "count": {"min": lo, "max": hi}}]
        return {"rolls": 1, "entries": [e]}
    if ripe:
        return {"pools": [pool(produce_item, 2, 3), pool(seed_item, 1, 1)]}
    return {"pools": [pool(seed_item, 1, 1)]}


def make_emerald_armor():
    img = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    px = img.load()
    base = (63, 192, 106)
    light = (154, 240, 176)
    dark = (31, 122, 58)
    for y in range(64):
        for x in range(64):
            c = base
            if (x // 4 + y // 4) % 4 == 0:
                c = light
            elif x % 8 == 0 or y % 8 == 0:
                c = dark
            px[x, y] = (c[0], c[1], c[2], 255)
    return img


# --------------------------------------------------------------------------
# Horse geometry and overlay textures (wings, horns, gear, armor, markings)
# --------------------------------------------------------------------------


def _wide():
    return Image.new("RGBA", (128, 64), (0, 0, 0, 0))


def _wide_coat(img):
    out = _wide()
    out.paste(img.convert("RGBA"), (0, 0))
    return out


def _pack_extras(sizes):
    placed = {}
    x, y, row_h = 64, 0, 0
    for name, w, h in sizes:
        if x + w > 128:
            x = 64
            y += row_h
            row_h = 0
        placed[name] = (x, y, w, h)
        x += w
        row_h = max(row_h, h)
    return placed


EXTRAS_SIZES = [("wing_main", 20, 11), ("wing_low", 16, 6), ("horn", 8, 8), ("lamp", 8, 6), ("blanket", 45, 21), ("bag", 24, 15)]
EXTRAS_UV = _pack_extras(EXTRAS_SIZES)


def build_horse_geometry():
    geo = json.loads(HORSE_GEO_SRC.read_text(encoding="utf-8"))
    g = geo["minecraft:geometry"][0]
    g["description"]["identifier"] = "geometry.hs_horse"
    g["description"]["texture_width"] = 128
    g["description"]["texture_height"] = 64
    bones = [b for b in g["bones"] if b["name"] not in ("BagL", "BagR")]

    def add(name, parent, pivot, cubes):
        bones.append({"name": name, "parent": parent, "pivot": pivot, "cubes": cubes})

    def uvz(zone):
        u, v, _w, _h = EXTRAS_UV[zone]
        return [u, v]

    add("BagL", "Body", [5, 20, 6], [{"origin": [5, 13, 2], "size": [4, 7, 8], "uv": uvz("bag")}])
    add("BagR", "Body", [-5, 20, 6], [{"origin": [-9, 13, 2], "size": [4, 7, 8], "uv": uvz("bag"), "mirror": True}])
    add("WingL", "Body", [4.5, 20, 2], [
        {"origin": [5, 20, -2], "size": [9, 10, 1], "uv": uvz("wing_main")},
        {"origin": [5, 17, 3], "size": [7, 5, 1], "uv": uvz("wing_low")},
    ])
    add("WingR", "Body", [-4.5, 20, 2], [
        {"origin": [-14, 20, -2], "size": [9, 10, 1], "uv": uvz("wing_main"), "mirror": True},
        {"origin": [-12, 17, 3], "size": [7, 5, 1], "uv": uvz("wing_low"), "mirror": True},
    ])
    add("HornL", "Head", [2, 33, -8], [{"origin": [1.5, 33, -9], "size": [2, 6, 2], "uv": uvz("horn")}])
    add("HornR", "Head", [-2, 33, -8], [{"origin": [-3.5, 33, -9], "size": [2, 6, 2], "uv": uvz("horn"), "mirror": True}])
    add("Blanket", "Body", [0, 16, 3], [{"origin": [-5.2, 12, -3], "size": [10.4, 8.5, 12], "uv": uvz("blanket")}])
    add("Lamp", "Saddle", [5.2, 22, -2], [{"origin": [4.2, 21, -3], "size": [2, 4, 2], "uv": uvz("lamp")}])
    g["bones"] = bones
    return geo


def _fill_zone(img, zone, fn):
    u, v, w, h = EXTRAS_UV[zone]
    px = img.load()
    for yy in range(h):
        for xx in range(w):
            c = fn(xx, yy, w, h)
            if c and c[3] > 0:
                px[u + xx, v + yy] = c


def make_extras_none():
    return _wide()


def make_extras_wings():
    img = _wide()

    def feather(x, y, w, h):
        t = y / max(1, h - 1)
        if x in (0, w - 1) or y == h - 1:
            return (188, 200, 220, 255)
        if y % 3 == 0:
            return (205, 215, 232, 255)
        r = 248 - int(20 * t)
        return (r, r - 4, r - 12, 255)

    _fill_zone(img, "wing_main", feather)
    _fill_zone(img, "wing_low", feather)
    return img


def make_horn(low, high):
    img = _wide()

    def fn(x, y, w, h):
        t = y / max(1, h - 1)
        c = tuple(int(low[i] + (high[i] - low[i]) * t) for i in range(3))
        if x <= 0:
            c = tuple(max(0, v - 30) for v in c)
        return (*c, 255)

    _fill_zone(img, "horn", fn)
    return img


def make_extras_lamp():
    img = _wide()

    def fn(x, y, w, h):
        if y in (0, h - 1) or x in (0, w - 1):
            return (58, 52, 46, 255)
        if 1 <= y <= 2:
            return (98, 84, 60, 255)
        if 2 <= x <= w - 3 and 2 <= y <= h - 3:
            return (255, 224, 110, 255) if (x + y) % 2 else (255, 196, 70, 255)
        return (76, 64, 52, 255)

    _fill_zone(img, "lamp", fn)
    return img


def make_extras_bags():
    img = _wide()

    def fn(x, y, w, h):
        if y < 2 or y == h - 1:
            return (86, 56, 30, 255)
        if x in (w // 2 - 1, w // 2) and y > 2:
            return (214, 180, 90, 255)
        return (132, 86, 46, 255) if (x * 7 + y * 13) % 5 else (120, 76, 40, 255)

    _fill_zone(img, "bag", fn)
    return img


def make_veltrap(color_hex):
    img = _wide()
    base = hex_rgb(color_hex)
    dark = tuple(max(0, int(v * 0.72)) for v in base)

    def fn(x, y, w, h):
        if y <= 1 or y >= h - 2:
            return (238, 232, 214, 255)
        if (x // 3 + y // 3) % 2 == 0:
            return (*base, 255)
        return (*dark, 255)

    _fill_zone(img, "blanket", fn)
    return img


def _horse_rects():
    geo = json.loads(HORSE_GEO_SRC.read_text(encoding="utf-8"))
    g = geo["minecraft:geometry"][0]
    rects = {}
    for b in g["bones"]:
        for c in b.get("cubes", []):
            sx, sy, sz = [int(round(v)) for v in c["size"]]
            u, v = [int(round(t)) for t in c["uv"]]
            rects.setdefault(b["name"], []).append((u, v, 2 * (sx + sz), sz + sy))
    return rects


HORSE_RECTS = _horse_rects()


def make_markings(kind):
    img = _wide()
    if kind == "none":
        return img
    px = img.load()
    rects = []
    for name in ("Body", "Neck", "Head", "Muzzle", "LegBL", "LegBR", "LegFL", "LegFR", "Tail"):
        rects += HORSE_RECTS.get(name, [])
    seeds = {"white": (1, 0.10), "whitefield": (2, 0.26), "whitedots": (3, 0.08), "blackdots": (4, 0.08)}
    seed, dens = seeds.get(kind, (1, 0.1))
    col = (38, 32, 30) if kind == "blackdots" else (246, 246, 246)
    for (u, v, w, h) in rects:
        for y in range(v, min(64, v + h)):
            for x in range(u, min(64, u + w)):
                n = _hash(x // 2, y // 2, seed)
                ok = n < dens
                if ok and kind in ("white", "whitefield"):
                    ok = _hash(x // 4, y // 4, seed + 7) < 0.75
                if ok:
                    px[x, y] = (*col, 255)
    return img


ARMOR_PALETTES = {
    "leather": ((139, 90, 43), (176, 124, 68)),
    "iron": ((196, 200, 206), (238, 241, 245)),
    "gold": ((238, 204, 68), (255, 240, 150)),
    "diamond": ((86, 216, 210), (188, 255, 250)),
    "copper": ((198, 120, 70), (240, 172, 112)),
    "netherite": ((72, 67, 78), (122, 117, 132)),
    "emerald": ((58, 188, 104), (150, 240, 176)),
}


def make_armor(kind):
    img = _wide()
    if kind == "none":
        return img
    base, light = ARMOR_PALETTES[kind]
    dark = tuple(max(0, int(v * 0.7)) for v in base)
    px = img.load()
    for (u, v, w, h) in HORSE_RECTS["Body"]:
        for y in range(v, min(64, v + h)):
            for x in range(u, min(64, u + w)):
                c = base
                if (y - v) in (0, h - 1) or (x - u) in (0, w - 1):
                    c = light
                elif (x - u) % 6 == 2 and (y - v) % 6 == 2:
                    c = dark
                elif (x - u) % 8 == 0:
                    c = light if (x + y) % 3 else base
                px[x, y] = (*c, 255)
    for (u, v, w, h) in HORSE_RECTS["Head"]:
        for y in range(v, min(v + 4, 64)):
            for x in range(u, min(64, u + w)):
                c = light if (x - u) % 5 == 0 else base
                px[x, y] = (*c, 255)
    return img


def write_horse_visuals():
    dump(RP / "models/entity" / "hs_horse.geo.json", build_horse_geometry())
    make_extras_none().save(TEX_OUT / "extras_none.png")
    make_extras_wings().save(TEX_OUT / "extras_wings.png")
    make_horn((70, 30, 24), (255, 170, 60)).save(TEX_OUT / "extras_horn_ash.png")
    make_horn((40, 50, 90), (200, 230, 255)).save(TEX_OUT / "extras_horn_storm.png")
    make_horn((170, 130, 40), (255, 246, 190)).save(TEX_OUT / "extras_horn_unicorn.png")
    make_extras_lamp().save(TEX_OUT / "extras_lamp.png")
    make_extras_bags().save(TEX_OUT / "extras_bags.png")
    for mk in MARKINGS_KEYS:
        make_markings(mk).save(TEX_OUT / f"markings_{mk}.png")
    for ak in ARMOR_KEYS:
        make_armor(ak).save(TEX_OUT / f"armor_{ak}.png")
    for cid, _ru, col in VELTRAP_COLORS:
        make_veltrap(col).save(TEX_OUT / f"veltrap_{cid}.png")


def write_animations():
    data = {
        "format_version": "1.8.0",
        "animations": {
            "animation.hs.wings": {
                "loop": True,
                "animation_length": 0.6,
                "bones": {
                    "WingL": {"rotation": {"0.0": [0, 0, -12], "0.3": [0, 0, 24], "0.6": [0, 0, -12]}},
                    "WingR": {"rotation": {"0.0": [0, 0, 12], "0.3": [0, 0, -24], "0.6": [0, 0, 12]}},
                },
            },
            "animation.hs.gallop": {
                "loop": True,
                "animation_length": 0.4,
                "bones": {
                    "Body": {
                        "rotation": {"0.0": [-3, 0, 0], "0.2": [1, 0, 0], "0.4": [-3, 0, 0]},
                        "position": {"0.0": [0, 0, 0], "0.2": [0, 1.4, 0], "0.4": [0, 0, 0]},
                    },
                    "Neck": {"rotation": {"0.0": [16, 0, 0], "0.2": [10, 0, 0], "0.4": [16, 0, 0]}},
                    "Head": {"rotation": {"0.0": [-8, 0, 0], "0.2": [-4, 0, 0], "0.4": [-8, 0, 0]}},
                    "Tail": {"rotation": {"0.0": [-20, 0, 6], "0.2": [-26, 0, -6], "0.4": [-20, 0, 6]}},
                },
            },
            "animation.hs.rear_up": {
                "loop": True,
                "animation_length": 0.5,
                "bones": {
                    "Body": {"rotation": [ -42, 0, 0 ]},
                    "LegBL": {"rotation": [ 42, 0, 0 ]},
                    "LegBR": {"rotation": [ 42, 0, 0 ]},
                    "LegFL": {"rotation": {"0.0": [-72, 0, 0], "0.25": [-24, 0, 0], "0.5": [-72, 0, 0]}},
                    "LegFR": {"rotation": {"0.0": [-24, 0, 0], "0.25": [-72, 0, 0], "0.5": [-24, 0, 0]}},
                    "Neck": {"rotation": [ 18, 0, 0 ]},
                    "Tail": {"rotation": [ 45, 0, 0 ]},
                },
            },
            "animation.hs.trot": {
                "loop": True,
                "animation_length": 0.3,
                "bones": {
                    "Body": {
                        "rotation": {"0.0": [-1, 0, 0], "0.15": [1, 0, 0], "0.3": [-1, 0, 0]},
                        "position": {"0.0": [0, 0.4, 0], "0.15": [0, 0, 0], "0.3": [0, 0.4, 0]},
                    },
                    "Neck": {"rotation": [4, 0, 0]},
                    "Tail": {"rotation": {"0.0": [-8, 0, 8], "0.15": [-8, 0, -8], "0.3": [-8, 0, 8]}},
                },
            },
        },
    }
    dump(RP / "animations" / "hs_horse.animations.json", data)


# --------------------------------------------------------------------------
# NPC + utility entities (carts, plow) + models
# --------------------------------------------------------------------------

def npc_bp(npc_id, name):
    ident = f"{NS}:{npc_id}"
    return {
        "format_version": "1.26.0",
        "minecraft:entity": {
            "description": {"identifier": ident, "is_spawnable": True, "is_summonable": True, "spawn_category": "creature"},
            "components": {
                "minecraft:type_family": {"family": ["mob", "hs_npc", npc_id]},
                "minecraft:collision_box": {"width": 0.6, "height": 1.9},
                "minecraft:health": {"value": 40},
                "minecraft:movement": {"value": 0.25},
                "minecraft:movement.basic": {},
                "minecraft:navigation.walk": {"can_path_over_water": True, "avoid_water": True},
                "minecraft:jump.static": {},
                "minecraft:physics": {},
                "minecraft:pushable": {"is_pushable": True, "is_pushable_by_piston": True},
                "minecraft:breathable": {"total_supply": 15, "suffocate_time": 0},
                "minecraft:nameable": {"allow_name_tag_renaming": False},
                "minecraft:persistent": {},
                "minecraft:knockback_resistance": {"value": 1.0},
                "minecraft:behavior.float": {"priority": 0},
                "minecraft:behavior.look_at_player": {"priority": 4, "look_distance": 8.0, "probability": 0.05},
                "minecraft:behavior.random_stroll": {"priority": 6, "speed_multiplier": 0.5},
                "minecraft:behavior.random_look_around": {"priority": 7},
                "minecraft:damage_sensor": {"triggers": [{"cause": "all", "deals_damage": "no"}]},
                "minecraft:ambient_sound_interval": {"value": 20.0, "range": 8.0, "event_name": "ambient"},
            },
            "events": {},
        },
    }


def npc_client(npc_id, texture):
    return {
        "format_version": "1.10.0",
        "minecraft:client_entity": {
            "description": {
                "identifier": f"{NS}:{npc_id}",
                "min_engine_version": "1.17.10",
                "materials": {"default": "entity_alphatest"},
                "textures": {"default": texture},
                "geometry": {"default": "geometry.humanoid.custom"},
                "render_controllers": ["controller.render.hs_utility"],
                "spawn_egg": {"texture": "spawn_egg_horse"},
            }
        },
    }


def make_skin(main_hex, accent_hex, shirt_hex):
    img = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    px = img.load()
    skin = hex_rgb(main_hex)
    acc = hex_rgb(accent_hex)
    shirt = hex_rgb(shirt_hex)
    # head (0..32,0..16) + body/arms/legs regions (standard steve uv)
    for y in range(0, 16):
        for x in range(0, 64):
            if 8 <= x < 16 and 0 <= y < 8:  # top of head
                px[x, y] = (*skin, 255)
            elif 16 <= x < 24 and 8 <= y < 16:
                px[x, y] = (*shirt, 255)
            elif 40 <= x < 56 and 8 <= y < 16:
                px[x, y] = (*shirt, 255)
            elif (0 <= x < 32) and (16 <= y < 20):
                px[x, y] = (*acc, 255) if x % 4 < 2 else (*shirt, 255)
    # fill every opaque missing pixel with base to keep it simple
    for y in range(64):
        for x in range(64):
            if px[x, y][3] == 0:
                if y < 16:
                    px[x, y] = (*skin, 255)
                elif y < 32:
                    px[x, y] = (*shirt, 255)
                else:
                    px[x, y] = (*acc, 255)
    return img


def utility_geo(kind):
    # simple box models built on bones
    if kind == "cart":
        cubes = [
            {"origin": [-5, 4, -7], "size": [10, 5, 14], "uv": [0, 0]},
            {"origin": [-6, 1, -8], "size": [2, 4, 4], "uv": [0, 20]},
            {"origin": [4, 1, -8], "size": [2, 4, 4], "uv": [0, 20]},
            {"origin": [-6, 1, 4], "size": [2, 4, 4], "uv": [0, 20]},
            {"origin": [4, 1, 4], "size": [2, 4, 4], "uv": [0, 20]},
            {"origin": [-0.5, 9, -9], "size": [1, 1, 3], "uv": [12, 20]},
        ]
    elif kind == "carriage":
        cubes = [
            {"origin": [-7, 4, -10], "size": [14, 8, 20], "uv": [0, 0]},
            {"origin": [-8, 1, -10], "size": [2, 4, 5], "uv": [0, 30]},
            {"origin": [6, 1, -10], "size": [2, 4, 5], "uv": [0, 30]},
            {"origin": [-8, 1, 5], "size": [2, 4, 5], "uv": [0, 30]},
            {"origin": [6, 1, 5], "size": [2, 4, 5], "uv": [0, 30]},
            {"origin": [-0.5, 12, -11], "size": [1, 1, 3], "uv": [20, 30]},
        ]
    else:  # plow
        cubes = [
            {"origin": [-5, 2, -6], "size": [10, 3, 3], "uv": [0, 0]},
            {"origin": [-1, 4, -6], "size": [2, 6, 2], "uv": [0, 10]},
            {"origin": [-0.5, 6, -9], "size": [1, 1, 3], "uv": [8, 10]},
        ]
    return {
        "format_version": "1.12.0",
        "minecraft:geometry": [
            {
                "description": {"identifier": f"geometry.hs_{kind}", "texture_width": 64, "texture_height": 64, "visible_bounds_width": 3, "visible_bounds_height": 3, "visible_bounds_offset": [0, 1, 0]},
                "bones": [{"name": "body", "pivot": [0, 0, 0], "cubes": cubes}],
            }
        ],
    }


def utility_texture(main_hex, accent_hex, wheel_hex):
    img = Image.new("RGBA", (64, 64), (*hex_rgb(main_hex), 255))
    px = img.load()
    m = hex_rgb(main_hex)
    a = hex_rgb(accent_hex)
    w = hex_rgb(wheel_hex)
    for y in range(64):
        for x in range(64):
            if y < 32:
                px[x, y] = (*m, 255) if (x // 4 + y // 4) % 2 else (*m, 255)
            else:
                px[x, y] = (*w, 255)
    for y in range(32, 64):
        for x in range(0, 64, 8):
            px[x, y] = (*a, 255)
    return img


def utility_bp(eid, extra_components=None, inventory=None):
    ident = f"{NS}:{eid}"
    comps = {
        "minecraft:type_family": {"family": ["mob", "hs_utility", eid]},
        "minecraft:collision_box": {"width": 1.3, "height": 1.2},
        "minecraft:health": {"value": 30},
        "minecraft:physics": {},
        "minecraft:pushable": {"is_pushable": False, "is_pushable_by_piston": False},
        "minecraft:knockback_resistance": {"value": 1.0},
        "minecraft:damage_sensor": {"triggers": [{"cause": "all", "deals_damage": "no"}]},
        "minecraft:nameable": {"allow_name_tag_renaming": False},
        "minecraft:persistent": {},
    }
    if inventory:
        comps["minecraft:inventory"] = {"inventory_size": inventory, "container_type": "container"}
    if extra_components:
        comps.update(extra_components)
    return {
        "format_version": "1.26.0",
        "minecraft:entity": {
            "description": {"identifier": ident, "is_spawnable": False, "is_summonable": True},
            "components": comps,
            "events": {},
        },
    }


def utility_client(eid, kind):
    return {
        "format_version": "1.10.0",
        "minecraft:client_entity": {
            "description": {
                "identifier": f"{NS}:{eid}",
                "min_engine_version": "1.17.10",
                "materials": {"default": "entity_alphatest"},
                "textures": {"default": f"textures/entity/{NS}/{eid}"},
                "geometry": {"default": f"geometry.hs_{kind}"},
                "render_controllers": ["controller.render.hs_utility"],
            }
        },
    }


# --------------------------------------------------------------------------
# Language files
# --------------------------------------------------------------------------

def write_lang(breeds):
    def lines(lang):
        out = []
        if lang == "ru_RU":
            out.append(("pack.name", "Табуны и Сёдла"))
            out.append(("pack.description", "Табуны и Сёдла: породы, мифические скакуны, снаряжение, повозки и умный ИИ лошадей"))
        else:
            out.append(("pack.name", "Herds and Saddles"))
            out.append(("pack.description", "Herds and Saddles: breeds, mythical steeds, gear, wagons, smart horse AI"))
        for br in breeds:
            ident = f"{NS}:{br['id']}"
            nm = br["name"]["ru"] if lang == "ru_RU" else br["name"]["en"]
            out.append((f"entity.{ident}.name", nm))
            out.append((f"item.spawn_egg.entity.{ident}.name", f"Яйцо призыва: {nm}" if lang == "ru_RU" else f"Spawn Egg: {nm}"))
        out.append((f"entity.{NS}:trader.name", "Бродячий Коновод" if lang == "ru_RU" else "Wandering Horse Trader"))
        out.append((f"entity.{NS}:farrier.name", "Мастер-Шорник" if lang == "ru_RU" else "Master Farrier"))
        out.append((f"entity.{NS}:cart.name", "Грузовая телега" if lang == "ru_RU" else "Cargo Cart"))
        out.append((f"entity.{NS}:carriage.name", "Пассажирская карета" if lang == "ru_RU" else "Carriage"))
        out.append((f"entity.{NS}:plow.name", "Плуг" if lang == "ru_RU" else "Plow"))
        for it in ITEMS:
            nm = it[1] if lang == "ru_RU" else it[2]
            out.append((f"item.{NS}:{it[0]}.name", nm))
        for b in BLOCKS:
            nm = b[1] if lang == "ru_RU" else b[2]
            out.append((f"tile.{NS}:{b[0]}.name", nm))
        return out

    for lang in ("ru_RU", "en_US"):
        content = "\n".join(f"{k}={v}" for k, v in lines(lang)) + "\n"
        for pack in (RP, BP):
            p = pack / "texts" / f"{lang}.lang"
            p.write_text(content, encoding="utf-8")


# --------------------------------------------------------------------------
# Main
# --------------------------------------------------------------------------

def main():
    data = json.loads(BREEDS_JSON.read_text(encoding="utf-8"))
    breeds = data["breeds"]
    if len(breeds) != 14:
        raise SystemExit(f"expected 14 breeds, got {len(breeds)}")
    if not REF.is_file() or not BABY_REF.is_file():
        raise SystemExit("reference horse textures missing in docs/reference")
    src = Image.open(REF)
    baby_src = Image.open(BABY_REF)

    for d in (BP / "entities", BP / "items", BP / "recipes", BP / "blocks", BP / "loot_tables/blocks",
              RP / "entity", RP / "models/entity", RP / "render_controllers", RP / "textures/items", RP / "textures/blocks"):
        clean_dir(d)
    TEX_OUT.mkdir(parents=True, exist_ok=True)

    # --- breeds ---
    for i, br in enumerate(breeds):
        bid = br["id"]
        dump(BP / "entities" / f"{NS}_{bid}.json", entity_json(br))
        dump(RP / "entity" / f"{NS}_{bid}.entity.json", client_entity_json(br))
        _wide_coat(make_coat(src, br, i + 1)).save(TEX_OUT / f"{bid}.png")
        make_coat(baby_src, br, i + 1).save(TEX_OUT / f"{bid}_baby.png")

    dump(RP / "render_controllers" / f"{NS}.render_controllers.json", render_controller_json())

    # --- NPCs ---
    dump(BP / "entities" / f"{NS}_trader.json", npc_bp("trader", "trader"))
    dump(RP / "entity" / f"{NS}_trader.entity.json", npc_client("trader", f"textures/entity/{NS}/trader"))
    make_skin("#d9a06a", "#3a6a9a", "#c9b27a").save(TEX_OUT / "trader.png")
    dump(BP / "entities" / f"{NS}_farrier.json", npc_bp("farrier", "farrier"))
    dump(RP / "entity" / f"{NS}_farrier.entity.json", npc_client("farrier", f"textures/entity/{NS}/farrier"))
    make_skin("#c98a5a", "#5a4030", "#5a5a62").save(TEX_OUT / "farrier.png")

    # --- utility entities ---
    dump(BP / "entities" / f"{NS}_cart.json", utility_bp("cart", inventory=54, extra_components={
        "minecraft:rideable": {
            "seat_count": 2,
            "family_types": ["player"],
            "interact_text": "action.interact.ride.horse",
            "seats": [{"position": [0.0, 1.3, 0.4]}, {"position": [0.0, 1.3, -0.4]}],
        },
    }))
    dump(RP / "entity" / f"{NS}_cart.entity.json", utility_client("cart", "cart"))
    dump(RP / "models/entity" / "hs_cart.geo.json", utility_geo("cart"))
    utility_texture("#8a6a3a", "#5a4020", "#d9c08a").save(TEX_OUT / "cart.png")

    dump(BP / "entities" / f"{NS}_carriage.json", utility_bp("carriage", extra_components={
        "minecraft:rideable": {
            "seat_count": 3,
            "family_types": ["player", "mob"],
            "interact_text": "action.interact.ride.horse",
            "seats": [{"position": [0.0, 1.3, 0.4]}, {"position": [0.0, 1.3, -0.6]}, {"position": [0.0, 2.2, -1.2]}],
        },
        "minecraft:collision_box": {"width": 1.6, "height": 1.8},
    }))
    dump(RP / "entity" / f"{NS}_carriage.entity.json", utility_client("carriage", "carriage"))
    dump(RP / "models/entity" / "hs_carriage.geo.json", utility_geo("carriage"))
    utility_texture("#8a2a2a", "#5a1a1a", "#f0d27a").save(TEX_OUT / "carriage.png")

    dump(BP / "entities" / f"{NS}_plow.json", utility_bp("plow"))
    dump(RP / "entity" / f"{NS}_plow.entity.json", utility_client("plow", "plow"))
    dump(RP / "models/entity" / "hs_plow.geo.json", utility_geo("plow"))
    utility_texture("#8a8a8a", "#5a5a5a", "#c9c9c9").save(TEX_OUT / "plow.png")

    # --- horse geometry, wings/horns/gear/armor overlays + custom animations ---
    write_horse_visuals()
    write_animations()

    # --- items ---
    item_texture_data = {}
    for (iid, ru, en, category, kind, main, accent, extra) in ITEMS:
        dump(BP / "items" / f"{NS}_{iid}.json", item_json(iid, category))
        make_icon(kind, main, accent, extra).save(RP / "textures/items" / f"{NS}_{iid}.png")
        item_texture_data[f"hs_{iid}"] = {"textures": f"textures/items/{NS}_{iid}"}

    # --- blocks ---
    terrain_texture_data = {}
    for (bid, ru, en, kind, main, accent, extra) in BLOCKS:
        dump(BP / "blocks" / f"{NS}_{bid}.json", block_json(bid))
        dump(BP / "items" / f"{NS}_{bid}.json", item_json(bid, "construction", block=bid))
        item_texture_data[f"hs_{bid}"] = {"textures": f"textures/items/{NS}_{bid}"}
        block_texture(kind, main, accent, extra).save(RP / "textures/blocks" / f"{NS}_{bid}.png")
        terrain_texture_data[f"hs_{bid}"] = {"textures": f"textures/blocks/{NS}_{bid}"}
        dump(BP / "loot_tables/blocks" / f"{NS}_{bid}.json", {
            "pools": [{"rolls": 1, "entries": [{"type": "item", "name": f"{NS}:{bid}", "weight": 1}]}]
        })

    # --- crops ---
    for crop in CROPS:
        cid = crop["id"]
        dump(BP / "blocks" / f"{NS}_{cid}.json", crop_block_json(crop))
        for st in range(crop["stages"]):
            tname = f"hs_{cid}_{st}"
            crop_texture(crop["kind"], st, crop["stages"]).save(RP / "textures/blocks" / f"{tname}.png")
            terrain_texture_data[tname] = {"textures": f"textures/blocks/{tname}"}
        dump(BP / "loot_tables/blocks" / f"{NS}_{cid}_young.json", crop_loot(crop["seed"], crop["produce"], False))
        dump(BP / "loot_tables/blocks" / f"{NS}_{cid}_ripe.json", crop_loot(crop["seed"], crop["produce"], True))
        seed_id = crop["seed"].split(":", 1)[1]
        dump(BP / "items" / f"{NS}_{seed_id}.json", item_json(seed_id, "nature", block=cid))

    dump(RP / "textures/item_texture.json", {
        "resource_pack_name": "hs",
        "texture_name": "atlas.items",
        "texture_data": item_texture_data,
    })
    dump(RP / "textures/terrain_texture.json", {
        "resource_pack_name": "hs",
        "texture_name": "atlas.terrain",
        "padding": 8,
        "num_mip_levels": 4,
        "texture_data": terrain_texture_data,
    })

    # --- recipes ---
    for rid, rec in RECIPES.items():
        dump(BP / "recipes" / f"{NS}_{rid}.json", recipe_json(rid, rec))

    write_lang(breeds)
    print(f"generated: {len(breeds)} breeds, {len(ITEMS)} items, {len(BLOCKS)} blocks, {len(RECIPES)} recipes")


if __name__ == "__main__":
    main()
