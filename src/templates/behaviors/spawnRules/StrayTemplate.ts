import { createBPSpawnRule } from "../../../builders/behaviors/spawnRules/SpawnRuleTemplateBuilder";
import { BPSpawnRuleComponents } from "../../../components/behaviors/spawnRules";
import { EntityFilters } from "../../../utils/EntityFilters";

/**
 * Plantilla vanilla del spawn rule para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalSpawnRuleTemplateBuilder}
 * @author HaJuegos - 09-12-2026
 */
export const StrayTemplate = createBPSpawnRule({
    idSpawnRule: "minecraft:stray",
    categoryControl: "monster",
    conditions: [
        [
            new BPSpawnRuleComponents.SetSpawnsOnSurface(),
            new BPSpawnRuleComponents.SetBrightnessFilter({
                min: 0,
                max: 7,
                adjustForWeather: true
            }),
            new BPSpawnRuleComponents.SetSpawnEvent({ event: "change_to_skeleton" }),
            new BPSpawnRuleComponents.SetDifficultyFilter({ min: "easy", max: "hard" }),
            new BPSpawnRuleComponents.SetWeight({ default: 120 }),
            new BPSpawnRuleComponents.SetHerd({ minSize: 1, maxSize: 2 }),
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.allOf(
                EntityFilters.hasBiomeTag("frozen"),
                EntityFilters.hasBiomeTag("ocean", "self", "not"),
                EntityFilters.hasBiomeTag("ice_caves", "self", "not")
            ))
        ],
        [
            new BPSpawnRuleComponents.SetSpawnsOnSurface(),
            new BPSpawnRuleComponents.SetSpawnsUnderground(),
            new BPSpawnRuleComponents.SetBrightnessFilter({
                min: 0,
                max: 7,
                adjustForWeather: true
            }),
            new BPSpawnRuleComponents.SetSpawnEvent({ event: "change_to_skeleton" }),
            new BPSpawnRuleComponents.SetDifficultyFilter({ min: "easy", max: "hard" }),
            new BPSpawnRuleComponents.SetHeightFilter({ min: 60, max: 66 }),
            new BPSpawnRuleComponents.SetWeight({ default: 120 }),
            new BPSpawnRuleComponents.SetHerd({ minSize: 1, maxSize: 2 }),
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.allOf(
                EntityFilters.hasBiomeTag("frozen"),
                EntityFilters.hasBiomeTag("ocean")
            ))
        ],
        [
            new BPSpawnRuleComponents.SetSpawnsOnSurface(),
            new BPSpawnRuleComponents.SetSpawnsUnderground(),
            new BPSpawnRuleComponents.SetBrightnessFilter({
                min: 0,
                max: 7,
                adjustForWeather: true
            }),
            new BPSpawnRuleComponents.SetDifficultyFilter({ min: "easy", max: "hard" }),
            new BPSpawnRuleComponents.SetWeight({ default: 10 }),
            new BPSpawnRuleComponents.SetHerd({ minSize: 1, maxSize: 2 }),
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.hasBiomeTag("ice_caves"))
        ]
    ]
});
