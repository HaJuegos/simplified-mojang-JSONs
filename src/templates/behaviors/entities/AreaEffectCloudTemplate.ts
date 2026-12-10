import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { SpawnCategoryEntities } from "../../../types/behaviors/entities/EntitiesEnums";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Area Effect Cloud para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const AreaEffectCloudTemplate = createBPEntity({
    id: MinecraftEntityTypes.AreaEffectCloud,
    description: {
        spawnCategory: SpawnCategoryEntities.Misc,
        isSpawneable: false,
        isSummonable: false,
        isExperimental: false
    },
    componentsGroups: {},
    components: [
        new BPEntityComponents.SetConditionalBandwidthOptimization(),
        new BPEntityComponents.SetPhysics({ hasCollision: false })
    ],
    events: {},
});
