import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { SpawnCategoryEntities } from "../../../types/behaviors/entities/EntitiesEnums";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Allay para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const AllayTemplate = createBPEntity({
    id: MinecraftEntityTypes.Allay,
    description: {
        spawnCategory: SpawnCategoryEntities.Creature,
        isSpawneable: true,
        isSummonable: true
    },
    componentsGroups: {
        pickup_item: [
            new BPEntityComponents.SetBehaviorPickupItems({
                canPickupAnyItem: false,
                searchHeight: 32,
                priority: 2,
                goalRadius: 2.2,
                canPickupToHandOrEquipment: false,
                maxDist: 32,
                pickupBasedOnChance: false,
                pickupSameItemsAsInHand: true,
                speedMultiplier: 6
            })
        ],
        pickup_item_delay: [
            new BPEntityComponents.SetTimer({
                looping: false,
                time: {
                    min: 3,
                    max: 3
                },
                timeDownEvent: { event: "pickup_item_delay_complete" }
            })
        ]
    },
    components: [
        new BPEntityComponents.SetAmbientSoundInterval({
            soundEvent: "ambient",
            soundEvents: [
                { condition: `${MoLang.isUsingItem()}`, soundID: "ambient.tame" },
                { condition: `!${MoLang.isUsingItem()}`, soundID: "ambient" }
            ],
            minRandomCooldownSound: 5,
            maxRandomCooldownSound: 5
        }),
        new BPEntityComponents.SetBalloonable({ mass: 0.5 }),
        new BPEntityComponents.SetBehaviorFloat({ priority: 7 }),
        new BPEntityComponents.SetBehaviorFollowOwner({
            canTeleport: false,
            priority: 6,
            ignoreVibration: false,
            speedMultiplier: 8,
            startDistance: 16,
            stopDistance: 4
        }),
        new BPEntityComponents.SetBehaviorGoAndGiveItemsToNoteblock({
            onItemThrow: [
                { event: "pickup_item_delay", target: "self" }
            ],
            priority: 3,
            runSpeed: 8,
            throwSound: "item_thrown"
        }),
        new BPEntityComponents.SetBehaviorGoAndGiveItemsToOwner({
            onItemThrow: [
                { event: "pickup_item_delay", target: "self" }
            ],
            priority: 4,
            runSpeed: 8,
            throwSound: "item_thrown"
        }),
        new BPEntityComponents.SetBehaviorLookAtPlayer({ lookDistance: 6, priority: 8 }),
        new BPEntityComponents.SetBehaviorPanic({ priority: 1, speedMultiplier: 2 }),
        new BPEntityComponents.SetBehaviorRandomHover({
            hoverHeight: { min: 1, max: 4 },
            yDist: 8,
            interval: 1,
            xzDist: 8,
            priority: 9,
            yOffset: -1
        }),
        new BPEntityComponents.SetBehaviorRandomLookAround({ priority: 8 }),
        new BPEntityComponents.SetBehaviorStayNearNoteblock({
            speed: 8,
            startDistance: 16,
            stopDistance: 4,
            priority: 5
        }),
        new BPEntityComponents.SetBreathable({ suffocateTime: 0, totalSupply: 15 }),
        new BPEntityComponents.SetCanFly(),
        new BPEntityComponents.SetCollisionBox({ height: 0.6, width: 0.35 }),
        new BPEntityComponents.SetConditionalBandwidthOptimization(),
        new BPEntityComponents.SetDamageSensor({
            triggers: [
                {
                    dealsDamage: "no",
                    onDamage: {
                        filters: EntityFilters.allOf(
                            EntityFilters.isFamily("player", "other"),
                            EntityFilters.isOwner(true, "other")
                        )
                    }
                }
            ]
        }),
        new BPEntityComponents.SetFlyingSpeed({ value: 0.1 }),
        new BPEntityComponents.SetFollowRange({ value: 1024 }),
        new BPEntityComponents.SetGameEventMovementTracking({ emitFlap: true }),
        new BPEntityComponents.SetHealth({ value: 20 }),
        new BPEntityComponents.SetHurtOnCondition({
            damageConditions: [
                {
                    cause: "lava",
                    damagePerTick: 4,
                    filters: EntityFilters.inLava()
                }
            ]
        }),
        new BPEntityComponents.SetInteract({
            interactions: [
                {
                    giveItem: true,
                    interactText: "action.interact.allay",
                    onInteract: {
                        filters: EntityFilters.allOf(
                            EntityFilters.hasEquipment("lead", "hand", "other", "not"),
                            EntityFilters.isSneakHeld(false, "other"),
                            EntityFilters.anyOf(
                                EntityFilters.allSlotsEmpty("hand", "other", "not"),
                                EntityFilters.allSlotsEmpty("hand", "self", "not")
                            )
                        )
                    },
                    takeItem: true
                }
            ]
        }),
        new BPEntityComponents.SetInventory({ inventorySize: 1 }),
        new BPEntityComponents.SetIsHiddenWhenInvisible(),
        new BPEntityComponents.SetJumpStatic(),
        new BPEntityComponents.SetLeashable(),
        new BPEntityComponents.SetLeashableTo(),
        new BPEntityComponents.SetMovement({ value: 0.1 }),
        new BPEntityComponents.SetMovementHover(),
        new BPEntityComponents.SetNameable(),
        new BPEntityComponents.SetNavigationHover({
            avoidDamageBlocks: true,
            canPassDoors: false,
            canPathFromAir: true,
            avoidSun: false,
            avoidWater: true,
            canPathOverWater: true,
            canSink: false
        }),
        new BPEntityComponents.SetPhysics({ hasGravity: false }),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetTypeFamily({
            family: ["allay", "mob"]
        }),
        new BPEntityComponents.SetVibrationListener()
    ],
    events: {
        "minecraft:entity_spawned": {
            add: {
                componentGroups: ["pickup_item"]
            }
        },
        pickup_item_delay_complete: {
            add: {
                componentGroups: ["pickup_item"]
            },
            remove: {
                componentGroups: ["pickup_item_delay"]
            }
        },
        pickup_item_delay: {
            add: {
                componentGroups: ["pickup_item_delay"]
            },
            remove: {
                componentGroups: ["pickup_item"]
            }
        }
    },
});
