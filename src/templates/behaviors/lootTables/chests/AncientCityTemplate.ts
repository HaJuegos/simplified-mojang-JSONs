import { FinalEntityBuilderTemplate } from "../../../../builders/behaviors/entities/EntityTemplateBuilder";
import { createBPLootTable } from "../../../../builders/behaviors/lootTables/LootTablesTemplateBuilder";

/**
 * Plantilla vanilla del LootTable para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const AncientCityTemplate = createBPLootTable({
    pools: [
        {
            rolls: {
                min: 5,
                max: 10
            },
            bonusRolls: 0,
            entries: [
                {
                    type: "item",
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 2
                            }
                        }
                    ],
                    name: "minecraft:enchanted_golden_apple",
                    weight: 1
                },
                {
                    type: "item",
                    name: "minecraft:music_disc_otherside",
                    weight: 1
                },
                {
                    type: "item",
                    weight: 2,
                    functions: [
                        {
                            function: "set_count",
                            count: 1
                        }
                    ],
                    name: "minecraft:compass"
                },
                {
                    type: "item",
                    weight: 2,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 2
                            }
                        }
                    ],
                    name: "minecraft:sculk_catalyst"
                },
                {
                    type: "item",
                    weight: 2,
                    functions: [
                        {
                            function: "set_count",
                            count: 1
                        },
                        {
                            function: "set_damage",
                            damage: {
                                min: 0.8,
                                max: 1
                            }
                        },
                        {
                            function: "enchant_with_levels",
                            levels: {
                                min: 30,
                                max: 50
                            },
                            treasure: true
                        }
                    ],
                    name: "minecraft:diamond_hoe"
                },
                {
                    type: "item",
                    weight: 2,
                    functions: [
                        {
                            function: "set_count",
                            count: 1
                        }
                    ],
                    name: "minecraft:lead"
                },
                {
                    type: "item",
                    weight: 2,
                    functions: [
                        {
                            function: "set_count",
                            count: 1
                        }
                    ],
                    name: "minecraft:diamond_horse_armor"
                },
                {
                    type: "item",
                    weight: 2,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 5
                            }
                        }
                    ],
                    name: "minecraft:leather"
                },
                {
                    type: "item",
                    weight: 2,
                    name: "minecraft:music_disc_13"
                },
                {
                    type: "item",
                    weight: 2,
                    name: "minecraft:music_disc_cat"
                },
                {
                    type: "item",
                    weight: 2,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: {
                                min: 30,
                                max: 50
                            },
                            treasure: true
                        }
                    ],
                    name: "minecraft:diamond_leggings"
                },
                {
                    type: "item",
                    weight: 3,
                    functions: [
                        {
                            function: "specific_enchants",
                            enchants: [
                                {
                                    id: "swift_sneak",
                                    level: [
                                        1,
                                        3
                                    ]
                                }
                            ]
                        }
                    ],
                    name: "minecraft:book"
                },
                {
                    type: "item",
                    weight: 3,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 4,
                                max: 10
                            }
                        }
                    ],
                    name: "minecraft:sculk"
                },
                {
                    type: "item",
                    weight: 3,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 3
                            }
                        }
                    ],
                    name: "minecraft:sculk_sensor"
                },
                {
                    type: "item",
                    weight: 3,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 4
                            }
                        }
                    ],
                    name: "minecraft:candle"
                },
                {
                    type: "item",
                    weight: 3,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 15
                            }
                        }
                    ],
                    name: "minecraft:amethyst_shard"
                },
                {
                    type: "item",
                    weight: 3,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 3
                            }
                        }
                    ],
                    name: "minecraft:experience_bottle"
                },
                {
                    type: "item",
                    weight: 3,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 15
                            }
                        }
                    ],
                    name: "minecraft:glow_berries"
                },
                {
                    type: "item",
                    weight: 3,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: {
                                min: 20,
                                max: 39
                            },
                            treasure: true
                        }
                    ],
                    name: "minecraft:iron_leggings"
                },
                {
                    type: "item",
                    weight: 4,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 3
                            }
                        }
                    ],
                    name: "minecraft:echo_shard"
                },
                {
                    type: "item",
                    weight: 4,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 3
                            }
                        }
                    ],
                    name: "minecraft:disc_fragment_5"
                },
                {
                    type: "item",
                    weight: 5,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 3
                            }
                        },
                        {
                            function: "set_potion",
                            id: "strong_regeneration"
                        }
                    ],
                    name: "minecraft:potion"
                },
                {
                    type: "item",
                    weight: 5,
                    functions: [
                        {
                            function: "enchant_randomly"
                        }
                    ],
                    name: "minecraft:book"
                },
                {
                    type: "item",
                    weight: 5,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 3,
                                max: 10
                            }
                        }
                    ],
                    name: "minecraft:book"
                },
                {
                    type: "item",
                    weight: 5,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 15
                            }
                        }
                    ],
                    name: "minecraft:bone"
                },
                {
                    type: "item",
                    weight: 5,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 15
                            }
                        }
                    ],
                    name: "minecraft:soul_torch"
                },
                {
                    type: "item",
                    weight: 7,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 6,
                                max: 15
                            }
                        }
                    ],
                    name: "minecraft:coal"
                },
                {
                    type: "item",
                    name: "minecraft:chiseled_soulshale",
                    weight: 3
                }
            ]
        },
        {
            rolls: 1,
            entries: [
                {
                    type: "empty",
                    weight: 75
                },
                {
                    type: "item",
                    name: "minecraft:ward_armor_trim_smithing_template",
                    weight: 4
                },
                {
                    type: "item",
                    name: "minecraft:silence_armor_trim_smithing_template",
                    weight: 1
                }
            ]
        }
    ]
});
