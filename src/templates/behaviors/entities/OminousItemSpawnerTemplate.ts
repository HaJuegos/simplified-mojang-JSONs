import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";


/**
 * Plantilla vanilla del Ominous Item Spawner para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const OminousItemSpawnerTemplate = createBPEntity({
    id: MinecraftEntityTypes.OminousItemSpawner,
    description: { isSpawneable: false, isSummonable: false },
    componentsGroups: {},
    components: [],
    events: {},
});
