import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { SpawnCategoryEntities } from "../../../types/behaviors/entities/EntitiesEnums";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Frostbite para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FrostbiteTemplate = createBPEntity({
    id: MinecraftEntityTypes.Frostbite,
    description: {
        spawnCategory: SpawnCategoryEntities.Monster,
        isSpawneable: true,
        isSummonable: true
    },
    properties: {
        "minecraft:is_mode_switcher_enabled": {
            clientSync: false,
            default: false,
            type: "bool"
        },
        "minecraft:is_ranged_mode": {
            clientSync: true,
            default: false,
            type: "bool"
        }
    },
    componentsGroups: {
        "minecraft:can_break_doors": [
            new BPEntityComponents.SetAnnotationBreakDoor()
        ],
        "minecraft:adult_frostbite": [
            new BPEntityComponents.SetCollisionBox({ height: 1.9, width: 0.6 }),
            new BPEntityComponents.SetBehaviorMountPathing({
                priority: 2,
                targetDist: 0,
                speedMultiplier: 1.25,
                trackTarget: true
            }),
            new BPEntityComponents.SetExperienceReward({
                onDeath: `${MoLang.lastHitByPlayer()} ? 5 + (${MoLang.equipmentCount()} * Math.Random(1,3)) : 0`
            }),
            new BPEntityComponents.SetRideable({
                familyTypes: ["baby_undead"],
                seatCount: 1,
                seats: [
                    {
                        lockRiderRotation: 0,
                        position: [0, 1.175, -0.35]
                    }
                ]
            }),
            new BPEntityComponents.SetTypeFamily({
                family: [
                    "frostbite",
                    "zombie",
                    "undead",
                    "monster",
                    "mob"
                ]
            })
        ],
        "minecraft:frostbite_baby": [
            new BPEntityComponents.SetExperienceReward({
                onDeath: `${MoLang.lastHitByPlayer()} ? 12 + (${MoLang.equipmentCount()} * Math.Random(1,3)) : 0`
            }),
            new BPEntityComponents.SetIsBaby(),
            new BPEntityComponents.SetMovement({ value: 0.35 }),
            new BPEntityComponents.SetCollisionBox({ height: 0.98, width: 0.49 }),
            new BPEntityComponents.SetTypeFamily({
                family: [
                    "frostbite",
                    "baby_undead",
                    "zombie",
                    "undead",
                    "monster",
                    "mob"
                ]
            })
        ],
        "minecraft:frostbite_baby_jockey": [
            new BPEntityComponents.SetBehaviorFindMount({
                maxFailedAttempts: 20,
                priority: 1,
                startDelay: 15,
                withinRadius: 16
            })
        ],
        "minecraft:mode_switcher": [
            new BPEntityComponents.SetTargetNearbySensor({
                insideRange: 3,
                onInsideRange: { event: "minecraft:switch_to_melee", target: "self" },
                onOutsideRange: { event: "minecraft:switch_to_ranged", target: "self" },
                outsideRange: 5
            })
        ],
        "minecraft:melee_mode": [
            new BPEntityComponents.SetAttack({
                damage: 3,
                effectDuration: 3,
                effectName: "freezing",
                effectAmplifier: 1
            }),
            new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                canSpreadOnFire: true,
                requireCompletePath: true,
                priority: 3,
                cooldownTime: 1.5
            })
        ],
        "minecraft:ranged_equipment": [
            new BPEntityComponents.SetEquipment({
                slotDropChance: [
                    { dropChance: 1, slot: "slot.weapon.offhand" }
                ],
                table: "loot_tables/entities/frostbite_ranged_equipment.json"
            })
        ],
        "minecraft:ranged_mode": [
            new BPEntityComponents.SetShooter({ def: "minecraft:ice_ball" })
        ],
        "minecraft:ranged_mode_easy": [
            new BPEntityComponents.SetBehaviorRangedAttack({
                attackInterval: { min: 3, max: 3 },
                attackRange: { min: 0, max: 16 },
                inRangeMovementMode: "follow_target",
                priority: 3,
                swing: true,
                targetInSightTime: 0.5
            })
        ],
        "minecraft:ranged_mode_normal": [
            new BPEntityComponents.SetBehaviorRangedAttack({
                attackInterval: { min: 1, max: 2 },
                attackRange: { min: 0, max: 16 },
                inRangeMovementMode: "follow_target",
                priority: 3,
                swing: true,
                targetInSightTime: 0.5
            })
        ],
        "minecraft:ranged_mode_hard": [
            new BPEntityComponents.SetBehaviorRangedAttack({
                attackInterval: { min: 0.75, max: 1.5 },
                attackRange: { min: 0, max: 16 },
                inRangeMovementMode: "follow_target",
                priority: 3,
                swing: true,
                targetInSightTime: 0.5
            })
        ],
        "minecraft:look_to_start_transformations": [
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        event: "minecraft:start_transforming_into_zombie",
                        filters: EntityFilters.isUnderwater()
                    }
                ]
            })
        ],
        "minecraft:start_zombie_transformation": [
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: { event: "minecraft:stop_transforming", filters: EntityFilters.isUnderwater(false) }
            }),
            new BPEntityComponents.SetTimer({
                looping: false,
                time: { min: 30, max: 30 },
                timeDownEvent: { event: "minecraft:convert_to_zombie" }
            })
        ],
        "minecraft:convert_to_zombie": [
            new BPEntityComponents.SetIsShaking(),
            new BPEntityComponents.SetTransformation({
                delay: { value: 15 },
                preserveEquipment: true,
                into: "minecraft:zombie<minecraft:as_adult>",
                transformationSound: ["convert_to_zombie"]
            })
        ],
        "minecraft:convert_to_baby_zombie": [
            new BPEntityComponents.SetIsShaking(),
            new BPEntityComponents.SetTransformation({
                delay: { value: 15 },
                preserveEquipment: true,
                into: "minecraft:zombie<minecraft:as_baby>",
                transformationSound: ["convert_to_zombie"]
            })
        ]
    },
    components: [
        new BPEntityComponents.SetBehaviorHurtByTarget({
            entityTypes: [
                { filters: EntityFilters.isFamily("breeze", "other", "not") }
            ],
            priority: 1
        }),
        new BPEntityComponents.SetBehaviorNearestAttackableTarget({
            priority: 2,
            reselectTargets: true,
            mustSee: true,
            withinRadius: 25,
            mustSeeForgetDuration: 17,
            entityTypes: [
                {
                    filters: EntityFilters.anyOf(
                        EntityFilters.isFamily("player", "other"),
                        EntityFilters.isFamily("snowgolem", "other"),
                        EntityFilters.isFamily("irongolem", "other")
                    ),
                    maxDist: 35
                },
                {
                    filters: EntityFilters.anyOf(
                        EntityFilters.isFamily("villager", "other"),
                        EntityFilters.isFamily("wandering_trader", "other")
                    ),
                    maxDist: 35,
                    mustSee: false
                },
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.isFamily("baby_turtle", "other"),
                        EntityFilters.inWater(false, "other")
                    ),
                    maxDist: 35
                }
            ]
        }),
        new BPEntityComponents.SetBehaviorEquipItem({ priority: 3 }),
        new BPEntityComponents.SetBehaviorStompTurtleEgg({
            priority: 4,
            goalRadius: 1.14,
            searchHeight: 2,
            interval: 20,
            searchRange: 10,
            speedMultiplier: 1
        }),
        new BPEntityComponents.SetBehaviorPickupItems({
            priority: 6,
            canPickupAnyItem: true,
            excludedItems: ["minecraft:glow_ink_sac"],
            pickupBasedOnChance: true,
            goalRadius: 2,
            maxDist: 3,
            speedMultiplier: 1
        }),
        new BPEntityComponents.SetBehaviorRandomStroll({ priority: 7, speedMultiplier: 1 }),
        new BPEntityComponents.SetBehaviorLookAtPlayer({ priority: 8, lookDistance: 6 }),
        new BPEntityComponents.SetBehaviorRandomLookAround({ priority: 9 }),
        new BPEntityComponents.SetBlockMovementSlowdownImmunity({
            blocks: ["minecraft:powder_snow"]
        }),
        new BPEntityComponents.SetBreathable({
            breathesAir: true,
            breathesWater: true,
            suffocateTime: 0,
            totalSupply: 15
        }),
        new BPEntityComponents.SetBurnsInDaylight(),
        new BPEntityComponents.SetCanClimb(),
        new BPEntityComponents.SetCanStandOnPowderSnow(),
        new BPEntityComponents.SetCanStandOnBrittleIce(),
        new BPEntityComponents.SetConditionalBandwidthOptimization(),
        new BPEntityComponents.SetDespawn({
            despawnFromDistance: {}
        }),
        new BPEntityComponents.SetEquipItem({
            excludedItems: [
                { item: "minecraft:banner:15" },
                { item: "minecraft:wolf_armor" },
                { tags: "q.any_tag('minecraft:horse_armor', 'minecraft:nautilus_armor')" }
            ]
        }),
        new BPEntityComponents.SetEnvironmentSensor({
            triggers: [
                {
                    event: "minecraft:start_transforming_into_zombie",
                    filters: EntityFilters.isUnderwater()
                },
                {
                    event: "minecraft:enable_mode_switcher",
                    filters: EntityFilters.allOf(
                        EntityFilters.hasEquipment("minecraft:ice_ball", "hand"),
                        EntityFilters.boolProperty("minecraft:is_mode_switcher_enabled", false)
                    )
                },
                {
                    event: "minecraft:disable_mode_switcher",
                    filters: EntityFilters.allOf(
                        EntityFilters.hasEquipment("minecraft:ice_ball", "hand", "self", "!="),
                        EntityFilters.boolProperty("minecraft:is_mode_switcher_enabled")
                    )
                }
            ]
        }),
        new BPEntityComponents.SetFreezingImmune(),
        new BPEntityComponents.SetHealth({ max: 24, value: 24 }),
        new BPEntityComponents.SetHurtOnCondition({
            damageConditions: [
                {
                    cause: "lava",
                    damagePerTick: 4,
                    filters: EntityFilters.inLava()
                }
            ]
        }),
        new BPEntityComponents.SetIsHiddenWhenInvisible(),
        new BPEntityComponents.SetJumpStatic(),
        new BPEntityComponents.SetLoot({ table: "loot_tables/entities/frostbite.json" }),
        new BPEntityComponents.SetMobEffectImmunity({
            mobEffects: ["freezing"]
        }),
        new BPEntityComponents.SetMovement({ value: 0.21 }),
        new BPEntityComponents.SetMovementBasic(),
        new BPEntityComponents.SetNameable(),
        new BPEntityComponents.SetNavigationWalk({
            canBreakDoors: true,
            isAmphibious: true,
            canPassDoors: true,
            canWalk: true
        }),
        new BPEntityComponents.SetOffspring({
            offspringPairs: { "minecraft:frostbite": "minecraft:frostbite" }
        }),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetRotationLockedToVehicle(),
        new BPEntityComponents.SetShareables({
            items: [
                {
                    item: "minecraft:ice_ball",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_sword",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_sword",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_sword",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_sword",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_sword",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:stone_sword",
                    priority: 7,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:wooden_sword",
                    priority: 8,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_spear",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_spear",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_spear",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_spear",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_spear",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:stone_spear",
                    priority: 7,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:wooden_spear",
                    priority: 8,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_helmet",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_helmet",
                    priority: 1,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_helmet",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:chainmail_helmet",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_helmet",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_helmet",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:leather_helmet",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:turtle_helmet",
                    priority: 7,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:skull:0",
                    priority: 8,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:skull:1",
                    priority: 8,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:carved_pumpkin",
                    priority: 8,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_chestplate",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_chestplate",
                    priority: 1,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_chestplate",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:chainmail_chestplate",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_chestplate",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_chestplate",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:leather_chestplate",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_leggings",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_leggings",
                    priority: 1,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_leggings",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:chainmail_leggings",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_leggings",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_leggings",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:leather_leggings",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_boots",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_boots",
                    priority: 1,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_boots",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:chainmail_boots",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_boots",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_boots",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:leather_boots",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                }
            ],
            singularPickup: true
        }),
        new BPEntityComponents.SetSpawnEggInteraction()
    ],
    events: {
        "minecraft:entity_born": { trigger: "minecraft:as_baby" },
        "minecraft:entity_spawned": {
            sequence: [
                {
                    randomize: [
                        {
                            randomize: [
                                { trigger: "minecraft:as_ranged_adult", weight: 25 },
                                { trigger: "minecraft:as_adult", weight: 75 }
                            ],
                            weight: 9500
                        },
                        {
                            randomize: [
                                { trigger: "minecraft:as_ranged_baby", weight: 25 },
                                { trigger: "minecraft:as_baby", weight: 75 }
                            ],
                            weight: 425
                        },
                        {
                            randomize: [
                                { trigger: "minecraft:as_ranged_baby_jockey", weight: 25 },
                                { trigger: "minecraft:as_baby_jockey", weight: 75 }
                            ],
                            weight: 75
                        }
                    ]
                },
                {
                    randomize: [
                        {
                            add: {
                                componentGroups: ["minecraft:can_break_doors"]
                            },
                            weight: 10
                        },
                        { weight: 90 }
                    ]
                }
            ]
        },
        "minecraft:as_adult": {
            sequence: [
                {
                    add: {
                        componentGroups: ["minecraft:adult_frostbite"]
                    }
                },
                { trigger: "minecraft:switch_to_melee" }
            ]
        },
        "minecraft:as_ranged_adult": {
            sequence: [
                {
                    add: {
                        componentGroups: [
                            "minecraft:mode_switcher",
                            "minecraft:ranged_equipment",
                            "minecraft:adult_frostbite"
                        ]
                    }
                },
                { trigger: "minecraft:switch_to_ranged" }
            ]
        },
        "minecraft:as_baby": {
            sequence: [
                {
                    add: {
                        componentGroups: ["minecraft:frostbite_baby"]
                    }
                },
                { trigger: "minecraft:switch_to_melee" }
            ]
        },
        "minecraft:as_baby_jockey": {
            sequence: [
                {
                    add: {
                        componentGroups: ["minecraft:frostbite_baby", "minecraft:frostbite_baby_jockey"]
                    }
                },
                { trigger: "minecraft:switch_to_melee" }
            ]
        },
        "minecraft:as_ranged_baby": {
            sequence: [
                {
                    add: {
                        componentGroups: [
                            "minecraft:mode_switcher",
                            "minecraft:ranged_equipment",
                            "minecraft:frostbite_baby"
                        ]
                    }
                },
                { trigger: "minecraft:switch_to_ranged" }
            ]
        },
        "minecraft:as_ranged_baby_jockey": {
            sequence: [
                {
                    add: {
                        componentGroups: [
                            "minecraft:mode_switcher",
                            "minecraft:ranged_equipment",
                            "minecraft:frostbite_baby",
                            "minecraft:frostbite_baby_jockey"
                        ]
                    }
                },
                { trigger: "minecraft:switch_to_ranged" }
            ]
        },
        "minecraft:enable_mode_switcher": {
            setProperty: { "minecraft:is_mode_switcher_enabled": true },
            add: {
                componentGroups: ["minecraft:mode_switcher"]
            }
        },
        "minecraft:disable_mode_switcher": {
            setProperty: { "minecraft:is_mode_switcher_enabled": false },
            trigger: "minecraft:switch_to_melee",
            remove: {
                componentGroups: ["minecraft:mode_switcher"]
            }
        },
        "minecraft:switch_to_melee": {
            sequence: [
                {
                    setProperty: { "minecraft:is_ranged_mode": false },
                    add: {
                        componentGroups: ["minecraft:melee_mode"]
                    },
                    remove: {
                        componentGroups: [
                            "minecraft:ranged_mode",
                            "minecraft:ranged_mode_easy",
                            "minecraft:ranged_mode_normal",
                            "minecraft:ranged_mode_hard"
                        ]
                    }
                }
            ]
        },
        "minecraft:switch_to_ranged": {
            sequence: [
                {
                    filters: EntityFilters.hasEquipment("minecraft:ice_ball", "hand"),
                    sequence: [
                        {
                            setProperty: { "minecraft:is_ranged_mode": true },
                            add: {
                                componentGroups: ["minecraft:ranged_mode"]
                            },
                            remove: {
                                componentGroups: ["minecraft:melee_mode"]
                            }
                        },
                        {
                            filters: EntityFilters.isDifficulty("easy"),
                            add: {
                                componentGroups: ["minecraft:ranged_mode_easy"]
                            }
                        },
                        {
                            filters: EntityFilters.isDifficulty("normal"),
                            add: {
                                componentGroups: ["minecraft:ranged_mode_normal"]
                            }
                        },
                        {
                            filters: EntityFilters.isDifficulty("hard"),
                            add: {
                                componentGroups: ["minecraft:ranged_mode_hard"]
                            }
                        }
                    ]
                }
            ]
        },
        "minecraft:start_transforming_into_zombie": {
            add: {
                componentGroups: ["minecraft:start_zombie_transformation"]
            },
            remove: {
                componentGroups: ["minecraft:look_to_start_transformations"]
            }
        },
        "minecraft:stop_transforming": {
            remove: {
                componentGroups: ["minecraft:start_zombie_transformation"]
            },
            add: {
                componentGroups: ["minecraft:look_to_start_transformations"]
            }
        },
        "minecraft:convert_to_zombie": {
            sequence: [
                {
                    filters: EntityFilters.hasComponent("minecraft:is_baby", "self", "!="),
                    add: {
                        componentGroups: ["minecraft:convert_to_zombie"]
                    },
                    remove: {
                        componentGroups: ["minecraft:start_zombie_transformation"]
                    }
                },
                {
                    filters: EntityFilters.hasComponent("minecraft:is_baby"),
                    add: {
                        componentGroups: ["minecraft:convert_to_baby_zombie"]
                    },
                    remove: {
                        componentGroups: ["minecraft:start_zombie_transformation"]
                    }
                }
            ]
        }
    },
});
