import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { SpawnCategoryEntities } from "../../../types/behaviors/entities/EntitiesEnums";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Lingering Potion para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const LingeringPotionTemplate = createBPEntity({
    id: MinecraftEntityTypes.LingeringPotion,
    description: {
        spawnCategory: SpawnCategoryEntities.Misc,
        isSpawneable: false,
        isSummonable: false
    },
    componentsGroups: {},
    components: [
        new BPEntityComponents.SetTypeFamily({
            family: ["projectile", "lingering_potion"]
        }),
        new BPEntityComponents.SetCollisionBox({ height: 0.25, width: 0.25 }),
        new BPEntityComponents.SetConditionalBandwidthOptimization({
            defaultValues: {
                maxDroppedTicks: 5,
                maxOptimizedDistance: 80,
                useMotionPredictionHints: true
            }
        }),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetProjectile({
            angleOffset: -20,
            onHit: {
                douseFire: {},
                removeOnHit: {},
                spawnAoeCloud: {
                    duration: 30,
                    radius: 3,
                    radiusOnUse: -0.5,
                    reapplicationDelay: 40
                }
            },
            gravity: 0.05,
            hitSound: "land",
            power: 0.5,
            isolatedPhysics: false
        }),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetPushableByBlock()
    ],
    events: {},
});
