import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { SpawnCategoryEntities } from "../../../types/behaviors/entities/EntitiesEnums";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Hopper Minecart para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const HopperMinecartTemplate = createBPEntity({
    id: MinecraftEntityTypes.HopperMinecart,
    description: {
        spawnCategory: SpawnCategoryEntities.Misc,
        isSpawneable: false,
        isSummonable: true,
        isExperimental: false
    },
    componentsGroups: {
        "minecraft:hopper_active": [
            new BPEntityComponents.SetItemHopper(),
            new BPEntityComponents.SetRailSensor({
                onActivate: { event: "minecraft:hopper_deactivate" }
            })
        ],
        "minecraft:hopper_inactive": [
            new BPEntityComponents.SetRailSensor({
                onDeactivate: { event: "minecraft:hopper_activate" }
            })
        ]
    },
    components: [
        new BPEntityComponents.SetCollisionBox({ height: 0.7, width: 0.98 }),
        new BPEntityComponents.SetConditionalBandwidthOptimization({
            conditionalValues: [
                {
                    conditionalValues: [
                        {
                            operator: "==",
                            test: "is_moving",
                            subject: "self",
                            value: true
                        }
                    ],
                    maxDroppedTicks: 0,
                    maxOptimizedDistance: 0
                }
            ],
            defaultValues: {
                maxDroppedTicks: 20,
                maxOptimizedDistance: 60,
                useMotionPredictionHints: true
            }
        }),
        new BPEntityComponents.SetInventory({
            canBeSiphonedFrom: true,
            inventorySize: 5,
            containerType: "minecart_hopper"
        }),
        new BPEntityComponents.SetIsStackable(),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetPushableByEntity({
            presets: [
                {
                    pushMode: "legacy_minecart",
                    strengthMultiplier: 0.1,
                    minDistance: 0.0001,
                    pushScaleSelf: 0.5,
                    pushScaleOther: 0.25
                }
            ]
        }),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetRailMovement(),
        new BPEntityComponents.SetTypeFamily({
            family: ["minecart", "inanimate"]
        })
    ],
    events: {
        "minecraft:hopper_activate": {
            add: {
                componentGroups: ["minecraft:hopper_active"]
            },
            remove: {
                componentGroups: ["minecraft:hopper_inactive"]
            }
        },
        "minecraft:entity_spawned": {
            add: {
                componentGroups: ["minecraft:hopper_active"]
            }
        },
        "minecraft:hopper_deactivate": {
            add: {
                componentGroups: ["minecraft:hopper_inactive"]
            },
            remove: {
                componentGroups: ["minecraft:hopper_active"]
            }
        }
    },
});
