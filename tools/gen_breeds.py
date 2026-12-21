#!/usr/bin/env python3
"""Generates the 10 Horse-AQ breeds from src/breeds.json.

Outputs:
- packs/behavior_pack/entities/horse_aq_<id>.json   (behavior entity)
- packs/resource_pack/entity/horse_aq_<id>.entity.json (client entity)
- packs/resource_pack/render_controllers/horse_aq.render_controllers.json
- packs/resource_pack/textures/entity/horse_aq/<id>.png (64x64 adult coat)
- packs/resource_pack/textures/entity/horse_aq/<id>_baby.png (64x64 foal coat)
- name lines in packs/*/texts/{en_US,ru_RU}.lang

Run: python3 tools/gen_breeds.py
"""
import colorsys
import json
import pathlib

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
BREEDS_JSON = ROOT / "src/breeds.json"
REF = ROOT / "docs/reference/resource_pack/textures/entity/horse2/horse_brown.png"
BABY_REF = ROOT / "docs/reference/resource_pack/textures/entity/horse2/horse_brown_baby.png"
BP = ROOT / "packs/behavior_pack"
RP = ROOT / "packs/resource_pack"
TEX_OUT = RP / "textures/entity/horse_aq"
NS = "horse_aq"


def versioned_range(values):
    lo, hi = values
    return {"range_min": lo, "range_max": hi}


def entity_json(breed):
    ident = f"{NS}:{breed['id']}"
    g = f"{NS}:"
    return {
        "format_version": "1.26.0",
        "minecraft:entity": {
            "description": {
                "identifier": ident,
                "spawn_category": "creature",
                "is_spawnable": True,
                "is_summonable": True,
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
                            {"item": "hay_block", "growth": 0.15},
                            {"item": "apple", "growth": 0.05},
                            {"item": "carrot", "growth": 0.05},
                            {"item": "golden_carrot", "growth": 0.05},
                            {"item": "golden_apple", "growth": 0.2},
                            {"item": "appleEnchanted", "growth": 0.2},
                        ],
                        "grow_up": {"event": g + "grow_up", "target": "self"},
                    },
                    "minecraft:behavior.follow_parent": {"priority": 4, "speed_multiplier": 1.0},
                    "minecraft:collision_box": {"width": 1.96, "height": 2.24},
                },
                g + "adult": {
                    "minecraft:collision_box": {"width": 1.4, "height": 1.6},
                    "minecraft:experience_reward": {
                        "on_bred": "Math.Random(1,7)",
                        "on_death": "query.last_hit_by_player ? Math.Random(1,3) : 0",
                    },
                    "minecraft:loot": {"table": "loot_tables/entities/horse.json"},
                    "minecraft:behavior.run_around_like_crazy": {"priority": 1, "speed_multiplier": 1.2},
                    "minecraft:behavior.breed": {"priority": 2, "speed_multiplier": 1.0},
                },
                g + "wild": {
                    "minecraft:rideable": {
                        "seat_count": 1,
                        "family_types": ["player", "baby_undead"],
                        "interact_text": "action.interact.mount",
                        "seats": [{"position": [0.0, 1.1, -0.2]}],
                    },
                    "minecraft:behavior.mount_pathing": {
                        "priority": 2,
                        "speed_multiplier": 1.5,
                        "target_dist": 0.0,
                        "track_target": True,
                    },
                    "minecraft:tamemount": {
                        "min_temper": 0,
                        "max_temper": 100,
                        "feed_text": "action.interact.feed",
                        "ride_text": "action.interact.mount",
                        "feed_items": [
                            {"item": "wheat", "temper_mod": 3},
                            {"item": "sugar", "temper_mod": 3},
                            {"item": "apple", "temper_mod": 3},
                            {"item": "carrot", "temper_mod": 3},
                            {"item": "golden_carrot", "temper_mod": 5},
                            {"item": "golden_apple", "temper_mod": 10},
                            {"item": "appleenchanted", "temper_mod": 10},
                        ],
                        "auto_reject_items": [
                            {"item": "horsearmorleather"},
                            {"item": "horsearmoriron"},
                            {"item": "horsearmorgold"},
                            {"item": "horsearmordiamond"},
                            {"item": "minecraft:copper_horse_armor"},
                            {"item": "minecraft:netherite_horse_armor"},
                            {"item": "saddle"},
                        ],
                        "tame_event": {"event": g + "on_tame", "target": "self"},
                    },
                },
                g + "tamed": {
                    "minecraft:is_tamed": {},
                    "minecraft:rideable": {
                        "seat_count": 1,
                        "crouching_skip_interact": True,
                        "family_types": ["player"],
                        "interact_text": "action.interact.ride.horse",
                        "seats": [{"position": [0.0, 1.1, -0.2]}],
                    },
                    "minecraft:interact": {
                        "interactions": [
                            {
                                "on_interact": {
                                    "filters": {
                                        "all_of": [
                                            {
                                                "test": "has_equipment_tag",
                                                "subject": "self",
                                                "domain": "inventory",
                                                "operator": "not",
                                                "value": "minecraft:horse_armor",
                                            },
                                            {
                                                "test": "has_equipment_tag",
                                                "subject": "player",
                                                "domain": "hand",
                                                "value": "minecraft:horse_armor",
                                            },
                                            {
                                                "test": "is_sneak_held",
                                                "subject": "other",
                                                "value": False,
                                            },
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
                                            {
                                                "test": "rider_count",
                                                "subject": "self",
                                                "operator": "equals",
                                                "value": 0,
                                            },
                                            {
                                                "test": "has_equipment_tag",
                                                "subject": "self",
                                                "domain": "inventory",
                                                "value": "minecraft:horse_armor",
                                            },
                                            {
                                                "test": "has_equipment",
                                                "subject": "other",
                                                "domain": "hand",
                                                "value": "shears",
                                            },
                                            {
                                                "test": "is_sneak_held",
                                                "subject": "other",
                                                "value": False,
                                            },
                                        ]
                                    }
                                },
                                "hurt_item": 1,
                                "drop_item_slot": "1",
                                "drop_item_y_offset": 1.1,
                                "interact_text": "action.interact.removehorsearmor",
                                "play_sounds": ["armor.unequip_generic"],
                                "vibration": "shear",
                            },
                            {
                                "on_interact": {
                                    "filters": {
                                        "all_of": [
                                            {
                                                "test": "has_equipment",
                                                "subject": "self",
                                                "domain": "inventory",
                                                "operator": "not",
                                                "value": "saddle",
                                            },
                                            {
                                                "test": "has_equipment",
                                                "subject": "other",
                                                "domain": "hand",
                                                "value": "saddle",
                                            },
                                            {
                                                "test": "is_sneak_held",
                                                "subject": "other",
                                                "value": False,
                                            },
                                        ]
                                    },
                                    "target": "self",
                                },
                                "equip_item_slot": "0",
                                "interact_text": "action.interact.saddle",
                            },
                            {
                                "on_interact": {
                                    "filters": {
                                        "all_of": [
                                            {
                                                "test": "rider_count",
                                                "subject": "self",
                                                "operator": "equals",
                                                "value": 0,
                                            },
                                            {
                                                "test": "has_equipment",
                                                "subject": "self",
                                                "domain": "inventory",
                                                "value": "saddle",
                                            },
                                            {
                                                "test": "has_equipment",
                                                "subject": "other",
                                                "domain": "hand",
                                                "value": "shears",
                                            },
                                            {
                                                "test": "is_sneak_held",
                                                "subject": "other",
                                                "value": False,
                                            },
                                        ]
                                    }
                                },
                                "hurt_item": 1,
                                "drop_item_slot": "0",
                                "drop_item_y_offset": 1.1,
                                "interact_text": "action.interact.removesaddle",
                                "play_sounds": ["unsaddle"],
                                "vibration": "shear",
                            },
                        ]
                    },
                    "minecraft:inventory": {"inventory_size": 2, "container_type": "horse"},
                    "minecraft:breedable": {
                        "require_tame": True,
                        "breeds_with": {ident: {}},
                        "breed_items": ["golden_carrot", "golden_apple", "appleEnchanted"],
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
            "components": {
                "minecraft:is_hidden_when_invisible": {},
                "minecraft:ambient_sound_interval": {
                    "event_name": "ambient",
                    "event_names": [
                        {"condition": "query.is_baby", "event_name": "ambient.baby"}
                    ],
                    "range": 16.0,
                    "value": 12.0,
                },
                "minecraft:equippable": {
                    "slots": [
                        {
                            "slot": 0,
                            "item": "saddle",
                            "accepted_items": ["saddle"],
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
                            ],
                        },
                    ]
                },
                "minecraft:type_family": {"family": ["horse", "mob", NS + "_horse"]},
                "minecraft:collision_box": {"width": 1.4, "height": 1.6},
                "minecraft:breathable": {"total_supply": 15, "suffocate_time": 0},
                "minecraft:health": {"value": versioned_range(breed["health"])},
                "minecraft:hurt_on_condition": {
                    "damage_conditions": [
                        {
                            "filters": {"test": "in_lava", "subject": "self"},
                            "cause": "lava",
                            "damage_per_tick": 4,
                        }
                    ]
                },
                "minecraft:movement": {"value": versioned_range(breed["speed"])},
                "minecraft:navigation.walk": {
                    "can_path_over_water": True,
                    "avoid_water": True,
                    "avoid_damage_blocks": True,
                    "using_door_annotation": True,
                },
                "minecraft:movement.basic": {},
                "minecraft:jump.static": {},
                "minecraft:nameable": {},
                "minecraft:offspring": {
                    "inherit_tamed": False,
                    "parent_centric_attribute_blending": [
                        "minecraft:health",
                        "minecraft:movement",
                        "minecraft:horse.jump_strength",
                    ],
                    "offspring_pairs": {ident: ident},
                    "mutation_factor": {"extra_variant": 0.0, "variant": 0.0},
                    "mutation_strategy": "random",
                    "random_variant_mutation_interval": [0, 0],
                    "random_extra_variant_mutation_interval": [0, 0],
                },
                "minecraft:spawn_egg_interaction": {},
                "minecraft:horse.jump_strength": {"value": versioned_range(breed["jump"])},
                "minecraft:leashable": {
                    "presets": [
                        {
                            "filter": {
                                "test": "is_family",
                                "subject": "other",
                                "value": "happy_ghast",
                            },
                            "spring_type": "quad_dampened",
                        }
                    ]
                },
                "minecraft:balloonable": {},
                "minecraft:healable": {
                    "items": [
                        {"item": "wheat", "heal_amount": 2},
                        {"item": "sugar", "heal_amount": 1},
                        {"item": "hay_block", "heal_amount": 20},
                        {"item": "apple", "heal_amount": 3},
                        {"item": "carrot", "heal_amount": 3},
                        {"item": "golden_carrot", "heal_amount": 4},
                        {"item": "golden_apple", "heal_amount": 10},
                        {"item": "enchanted_golden_apple", "heal_amount": 10},
                    ]
                },
                "minecraft:despawn": {"despawn_from_distance": {}},
                "minecraft:behavior.float": {
                    "priority": 0,
                    "chance_per_tick_to_float": 0.0,
                    "time_under_water_to_dismount_passengers": 2.0,
                },
                "minecraft:buoyant": {
                    "base_buoyancy": 1.0,
                    "apply_gravity": False,
                    "liquid_blocks": [
                        "minecraft:water",
                        "minecraft:flowing_water",
                        "minecraft:lava",
                        "minecraft:flowing_lava",
                    ],
                },
                "minecraft:behavior.panic": {"priority": 3, "speed_multiplier": 1.2},
                "minecraft:behavior.tempt": {
                    "priority": 5,
                    "speed_multiplier": 1.2,
                    "items": ["golden_apple", "appleEnchanted", "golden_carrot"],
                },
                "minecraft:behavior.random_stroll": {"priority": 6, "speed_multiplier": 0.7},
                "minecraft:behavior.look_at_player": {
                    "priority": 7,
                    "look_distance": 6.0,
                    "probability": 0.02,
                },
                "minecraft:behavior.random_look_around": {"priority": 8},
                "minecraft:physics": {},
                "minecraft:conditional_bandwidth_optimization": {},
            },
            "events": {
                "minecraft:entity_spawned": {
                    "sequence": [
                        {
                            "randomize": [
                                {
                                    "weight": 36,
                                    "add": {
                                        "component_groups": [g + "adult", g + "wild"]
                                    },
                                },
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
                g + "saddled": {
                    "add": {"component_groups": [g + "saddled"]},
                    "play_sound": {"sound": "saddle"},
                },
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
        "walk",
        "look_at_player",
        {"rear": "variable.stand_anim > 0.0"},
        {"eat": "!query.is_standing"},
        {"tail": "variable.shake_tail"},
    ],
    "scale": "query.is_baby ? 2.0 : 1.0",
}


def client_entity_json(breed):
    ident = f"{NS}:{breed['id']}"
    horse2 = "textures/entity/horse2"
    return {
        "format_version": "1.10.0",
        "minecraft:client_entity": {
            "description": {
                "identifier": ident,
                "min_engine_version": "1.17.10",
                "materials": {"default": "horse_leather_armor"},
                "textures": {
                    "base": f"textures/entity/{NS}/{breed['id']}",
                    "baby_base": f"textures/entity/{NS}/{breed['id']}_baby",
                    "markings_none": f"{horse2}/horse_markings_none",
                    "markings_white": f"{horse2}/horse_markings_white",
                    "markings_whitefield": f"{horse2}/horse_markings_whitefield",
                    "markings_whitedots": f"{horse2}/horse_markings_whitedots",
                    "markings_blackdots": f"{horse2}/horse_markings_blackdots",
                    "baby_markings_white": f"{horse2}/baby_horse_markings_white",
                    "baby_markings_whitefield": f"{horse2}/baby_horse_markings_whitefield",
                    "baby_markings_whitedots": f"{horse2}/baby_horse_markings_whitedots",
                    "baby_markings_blackdots": f"{horse2}/baby_horse_markings_blackdots",
                    "armor_none": f"{horse2}/armor/horse_armor_none",
                    "armor_leather": f"{horse2}/armor/horse_armor_leather",
                    "armor_iron": f"{horse2}/armor/horse_armor_iron",
                    "armor_gold": f"{horse2}/armor/horse_armor_gold",
                    "armor_diamond": f"{horse2}/armor/horse_armor_diamond",
                    "armor_copper": f"{horse2}/armor/horse_armor_copper",
                    "armor_netherite": f"{horse2}/armor/horse_armor_netherite",
                },
                "geometry": {
                    "default": "geometry.horse.v3",
                    "baby": "geometry.horse.baby",
                },
                "animations": {
                    "baby_transform": "animation.horse.v3.baby_transform",
                    "walk": "animation.horse.v3.walk",
                    "eat": "animation.horse.v3.eat",
                    "rear": "animation.horse.v3.rear",
                    "tail": "animation.horse.v3.tail",
                    "look_at_player": "animation.horse.v3.look_at_player",
                },
                "scripts": CLIENT_SCRIPTS,
                "render_controllers": ["controller.render.horse_aq"],
                "spawn_egg": {"texture": "spawn_egg_horse"},
            }
        },
    }


def render_controller_json():
    return {
        "format_version": "1.8.0",
        "render_controllers": {
            "controller.render.horse_aq": {
                "part_visibility": [
                    {"Saddle": "query.is_saddled"},
                    {"Bit*": "query.is_saddled"},
                    {"Bridle": "query.is_saddled"},
                    {"Reins*": "query.is_saddled && query.has_rider"},
                    {"Bag*": False},
                    {"MuleEar*": False},
                ],
                "arrays": {
                    "textures": {
                        "Array.markings": [
                            "Texture.markings_none",
                            "Texture.markings_white",
                            "Texture.markings_whitefield",
                            "Texture.markings_whitedots",
                            "Texture.markings_blackdots",
                        ],
                        "Array.baby_markings": [
                            "Texture.markings_none",
                            "Texture.baby_markings_white",
                            "Texture.baby_markings_whitefield",
                            "Texture.baby_markings_whitedots",
                            "Texture.baby_markings_blackdots",
                        ],
                        "Array.armor": [
                            "Texture.armor_none",
                            "Texture.armor_leather",
                            "Texture.armor_iron",
                            "Texture.armor_gold",
                            "Texture.armor_diamond",
                            "Texture.armor_copper",
                            "Texture.armor_netherite",
                        ],
                    }
                },
                "geometry": "query.is_baby ? Geometry.baby : Geometry.default",
                "materials": [{"*": "Material.default"}],
                "textures": [
                    "query.is_baby ? Texture.baby_base : Texture.base",
                    "query.is_baby ? Array.baby_markings[query.mark_variant] : Array.markings[query.mark_variant]",
                    "query.is_baby ? Texture.armor_none : Array.armor[variable.armor_texture_slot]",
                ],
                "color": {
                    "r": "variable.armor_texture_slot ? query.armor_color_slot(4, 0) : this",
                    "g": "variable.armor_texture_slot ? query.armor_color_slot(4, 1) : this",
                    "b": "variable.armor_texture_slot ? query.armor_color_slot(4, 2) : this",
                    "a": "variable.armor_texture_slot ? query.armor_color_slot(4, 3) : this",
                },
            }
        },
    }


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
                    rr, gg, bb = hsv_shift(
                        r, g, b, spot.get("hue", 0.0), spot.get("sat", 1.0), spot.get("val", 1.0)
                    )
            elif pattern == "dapple":
                n = _hash(x, y, seed)
                if n < density:
                    rr, gg, bb = hsv_shift(rr, gg, bb, 0.0, 0.5, 1.22)
                elif n < density * 1.7:
                    rr, gg, bb = hsv_shift(rr, gg, bb, 0.0, 0.9, 0.8)
            px[x, y] = (rr, gg, bb, a)
    return img


def update_lang(path, breeds):
    prefix_entity = f"entity.{NS}."
    prefix_egg = f"item.spawn_egg.entity.{NS}."
    lines = []
    if path.is_file():
        for line in path.read_text(encoding="utf-8").splitlines():
            if line.startswith(prefix_entity) or line.startswith(prefix_egg):
                continue
            lines.append(line)
    for br in breeds:
        ident = f"{NS}:{br['id']}"
        ru = br["name"]["ru"]
        en = br["name"]["en"]
        is_ru = path.name.startswith("ru_")
        if is_ru:
            lines.append(f"entity.{ident}.name={ru}")
            lines.append(f"item.spawn_egg.entity.{ident}.name=Яйцо призыва: {ru}")
        else:
            lines.append(f"entity.{ident}.name={en}")
            lines.append(f"item.spawn_egg.entity.{ident}.name=Spawn Egg: {en}")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return path


def main():
    data = json.loads(BREEDS_JSON.read_text(encoding="utf-8"))
    breeds = data["breeds"]
    if len(breeds) != 10:
        raise SystemExit(f"expected 10 breeds, got {len(breeds)}")
    if not REF.is_file():
        raise SystemExit(f"reference texture missing: {REF}")
    if not BABY_REF.is_file():
        raise SystemExit(f"reference texture missing: {BABY_REF}")
    src = Image.open(REF)
    baby_src = Image.open(BABY_REF)

    (BP / "entities").mkdir(parents=True, exist_ok=True)
    (RP / "entity").mkdir(parents=True, exist_ok=True)
    (RP / "render_controllers").mkdir(parents=True, exist_ok=True)
    TEX_OUT.mkdir(parents=True, exist_ok=True)

    for i, br in enumerate(breeds):
        bid = br["id"]
        bp_path = BP / "entities" / f"{NS}_{bid}.json"
        bp_path.write_text(json.dumps(entity_json(br), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        rp_path = RP / "entity" / f"{NS}_{bid}.entity.json"
        rp_path.write_text(json.dumps(client_entity_json(br), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        coat = make_coat(src, br, i + 1)
        coat_path = TEX_OUT / f"{bid}.png"
        coat.save(coat_path)
        baby_coat = make_coat(baby_src, br, i + 1)
        baby_path = TEX_OUT / f"{bid}_baby.png"
        baby_coat.save(baby_path)
        print(
            f"breed: {NS}:{bid} -> {bp_path.relative_to(ROOT)}, {rp_path.relative_to(ROOT)}, "
            f"{coat_path.relative_to(ROOT)}, {baby_path.relative_to(ROOT)}"
        )

    rc_path = RP / "render_controllers" / f"{NS}.render_controllers.json"
    rc_path.write_text(json.dumps(render_controller_json(), indent=2) + "\n", encoding="utf-8")

    for lang in (
        RP / "texts/en_US.lang",
        RP / "texts/ru_RU.lang",
        BP / "texts/en_US.lang",
        BP / "texts/ru_RU.lang",
    ):
        update_lang(lang, breeds)

    print(f"render controller: {rc_path.relative_to(ROOT)}")
    print(f"lang updated; breeds: {len(breeds)}")


if __name__ == "__main__":
    main()
