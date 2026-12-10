import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { SpawnCategoryEntities } from "../../../types/behaviors/entities/EntitiesEnums";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Player para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const PlayerTemplate = createBPEntity({
    id: MinecraftEntityTypes.Player,
    description: {
        spawnCategory: SpawnCategoryEntities.Creature,
        isSpawneable: false,
        isSummonable: false
    },
    componentsGroups: {
        "minecraft:add_raid_omen": [
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        displayOnScreenAnimation: true,
                        duration: 30,
                        effect: "raid_omen"
                    }
                ],
                removeEffects: ["bad_omen"]
            }),
            new BPEntityComponents.SetTimer({
                looping: false,
                time: { min: 0, max: 0 },
                timeDownEvent: { event: "minecraft:clear_add_raid_omen", target: "self" }
            })
        ],
        "minecraft:clear_raid_omen_spell_effect": [
            new BPEntityComponents.SetSpellEffects()
        ],
        "minecraft:raid_trigger": [
            new BPEntityComponents.SetRaidTrigger({
                triggeredEvent: { event: "minecraft:remove_raid_trigger", target: "self" }
            })
        ]
    },
    components: [
        new BPEntityComponents.SetAttack({ damage: 1 }),
        new BPEntityComponents.SetBlockClimber(),
        new BPEntityComponents.SetBreathable({
            generatesBubbles: false,
            inhaleTime: 3.75,
            suffocateTime: -1,
            totalSupply: 15
        }),
        new BPEntityComponents.SetCanClimb(),
        new BPEntityComponents.SetCollisionBox({ height: 1.8, width: 0.6 }),
        new BPEntityComponents.SetConditionalBandwidthOptimization(),
        new BPEntityComponents.SetEnvironmentSensor({
            triggers: {
                event: "minecraft:gain_raid_omen",
                filters: EntityFilters.allOf(
                    EntityFilters.hasMobEffect("bad_omen"),
                    EntityFilters.isInVillage()
                )
            }
        }),
        new BPEntityComponents.SetExhaustionValues({
            sprint: 0.1,
            jump: 0.05,
            attack: 0.1,
            damage: 0.1,
            heal: 6,
            lunge: 4,
            sprintJump: 0.2,
            mine: 0.005,
            swim: 0.01,
            walk: 0
        }),
        new BPEntityComponents.SetExperienceReward({ onDeath: `Math.Min(${MoLang.playerLevel()} * 7, 100)` }),
        new BPEntityComponents.SetHurtOnCondition({
            damageConditions: [
                {
                    cause: "lava",
                    damagePerTick: 4,
                    filters: EntityFilters.inLava(true, "self", "==")
                }
            ]
        }),
        new BPEntityComponents.SetInsomnia({ daysUntilInsomnia: 3 }),
        new BPEntityComponents.SetIsHiddenWhenInvisible(),
        new BPEntityComponents.SetLoot({ table: "loot_tables/empty.json" }),
        new BPEntityComponents.SetMovement({ value: 0.1 }),
        new BPEntityComponents.SetNameable({ allowNameTagRenaming: false, alwaysShow: true }),
        new BPEntityComponents.SetPhysics({ pushTowardsClosestSpace: true }),
        new BPEntityComponents.SetPlayerExhaustion({ max: 20, value: 0 }),
        new BPEntityComponents.SetPlayerExperience({ max: 1, value: 0 }),
        new BPEntityComponents.SetPlayerLevel({ max: 24791, value: 0 }),
        new BPEntityComponents.SetPlayerSaturation({ max: 20, value: 5 }),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetApplyKnockbackRules({
            presets: [
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "bouncy"
                    },
                    horizontalPower: 0.165,
                    verticalPower: 0.105,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "regular"
                    },
                    horizontalPower: 0.165,
                    verticalPower: 0.105,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "slow_bouncy"
                    },
                    horizontalPower: 0.165,
                    verticalPower: 0.24,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "slow_flat"
                    },
                    horizontalPower: 0.165,
                    verticalPower: 0.105,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "fast_flat"
                    },
                    horizontalPower: 0.365,
                    verticalPower: 0.09,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "light"
                    },
                    horizontalPower: 0.165,
                    verticalPower: 0.18,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "fast_sliding"
                    },
                    horizontalPower: 0.265,
                    verticalPower: 0.09,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "slow_sliding"
                    },
                    horizontalPower: 0.165,
                    verticalPower: 0.09,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "sticky"
                    },
                    horizontalPower: 0.165,
                    verticalPower: 0.09,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "high_resistance"
                    },
                    horizontalPower: 0.165,
                    verticalPower: 0.09,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "explosive"
                    },
                    horizontalPower: 0.165,
                    verticalPower: 0.09,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "hot"
                    },
                    horizontalPower: 0.165,
                    verticalPower: 0.105,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                },
                {
                    filter: {
                        test: "enum_property",
                        subject: "other",
                        domain: "minecraft:sulfur_cube_archetype",
                        value: "cold"
                    },
                    horizontalPower: 0.265,
                    verticalPower: 0.09,
                    verticalVelocityCap: 8,
                    slowdownScale: 1,
                    scaleWithDamage: true,
                    knockbackMode: "hit_direction",
                    extraKnockbackApproach: "multiply_reduced"
                }
            ]
        }),
        new BPEntityComponents.SetRideable({
            familyTypes: ["parrot_tame"],
            pullInEntities: true,
            seatCount: 2,
            seats: [
                {
                    lockRiderRotation: 0,
                    minRiderCount: 0,
                    maxRiderCount: 0,
                    position: [0.4, -0.2, -0.1]
                },
                {
                    lockRiderRotation: 0,
                    minRiderCount: 1,
                    maxRiderCount: 2,
                    position: [-0.4, -0.2, -0.1]
                }
            ]
        }),
        new BPEntityComponents.SetTypeFamily({
            family: ["player"]
        })
    ],
    events: {
        "minecraft:clear_add_raid_omen": {
            add: {
                componentGroups: ["minecraft:clear_raid_omen_spell_effect"]
            },
            remove: {
                componentGroups: ["minecraft:add_raid_omen"]
            }
        },
        "minecraft:remove_raid_trigger": {
            remove: {
                componentGroups: ["minecraft:raid_trigger"]
            }
        },
        "minecraft:gain_raid_omen": {
            add: {
                componentGroups: ["minecraft:add_raid_omen"]
            }
        },
        "minecraft:trigger_raid": {
            add: {
                componentGroups: ["minecraft:raid_trigger"]
            }
        }
    },
});
