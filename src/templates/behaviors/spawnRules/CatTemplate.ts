import { createBPSpawnRule } from "../../../builders/behaviors/spawnRules/SpawnRuleTemplateBuilder";

/**
 * Plantilla vanilla del spawn rule para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalSpawnRuleTemplateBuilder}
 * @author HaJuegos - 09-12-2026
 */
export const CatTemplate = createBPSpawnRule({
    idSpawnRule: "minecraft:cat",
    categoryControl: "cat",
    conditions: []
});
