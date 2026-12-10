import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { SpawnCategoryEntities } from "../../../types/behaviors/entities/EntitiesEnums";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Fireworks Rocket para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FireworksRocketTemplate = createBPEntity({
    id: MinecraftEntityTypes.FireworksRocket,
    description: {
        spawnCategory: SpawnCategoryEntities.Misc,
        isSpawneable: false,
        isSummonable: true
    },
    componentsGroups: {},
    components: [
        new BPEntityComponents.SetTypeFamily({
            family: ["projectile", "fireworks_rocket"]
        }),
        new BPEntityComponents.SetCollisionBox({ height: 0.25, width: 0.25 }),
        new BPEntityComponents.SetConditionalBandwidthOptimization({
            defaultValues: {
                maxDroppedTicks: 10,
                maxOptimizedDistance: 80,
                useMotionPredictionHints: true
            }
        }),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetPushableByBlock()
    ],
    events: {},
});
