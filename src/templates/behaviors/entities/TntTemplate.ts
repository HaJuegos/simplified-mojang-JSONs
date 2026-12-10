import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { SpawnCategoryEntities } from "../../../types/behaviors/entities/EntitiesEnums";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Tnt para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const TntTemplate = createBPEntity({
    id: MinecraftEntityTypes.Tnt,
    description: {
        spawnCategory: SpawnCategoryEntities.Misc,
        isSpawneable: false,
        isSummonable: true,
        isExperimental: false
    },
    componentsGroups: {
        from_explosion: [
            new BPEntityComponents.SetExplode({
                causesFire: false,
                fuseLit: true,
                power: 4,
                fuseLength: { rangeMax: 2, rangeMin: 0.5 }
            })
        ]
    },
    components: [
        new BPEntityComponents.SetCollisionBox({ height: 0.98, width: 0.98 }),
        new BPEntityComponents.SetConditionalBandwidthOptimization({
            defaultValues: {
                maxDroppedTicks: 5,
                maxOptimizedDistance: 80,
                useMotionPredictionHints: true
            }
        }),
        new BPEntityComponents.SetExplode({
            causesFire: false,
            fuseLit: true,
            power: 4,
            fuseLength: 4
        }),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetTypeFamily({
            family: ["tnt", "inanimate"]
        })
    ],
    events: {
        from_explosion: {
            add: {
                componentGroups: ["from_explosion"]
            }
        }
    },
});
