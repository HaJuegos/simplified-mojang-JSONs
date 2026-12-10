import { createBPSpawnRule } from "../../../builders/behaviors/spawnRules/SpawnRuleTemplateBuilder";
import { BPSpawnRuleComponents } from "../../../components/behaviors/spawnRules";
import { EntityFilters } from "../../../utils/EntityFilters";

/**
 * Plantilla vanilla del spawn rule para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalSpawnRuleTemplateBuilder}
 * @author HaJuegos - 09-12-2026
 */
export const FrostbiteTemplate = createBPSpawnRule({
    idSpawnRule: "minecraft:frostbite",
    categoryControl: "monster",
    conditions: [
        [
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.allOf(
                EntityFilters.hasBiomeTag("ice_caves")
            )),
            new BPSpawnRuleComponents.SetWeight({ default: 50 }),
            new BPSpawnRuleComponents.SetSpawnsOnSurface(),
            new BPSpawnRuleComponents.SetSpawnsUnderground(),
            new BPSpawnRuleComponents.SetBrightnessFilter({
                min: 0,
                max: 7,
                adjustForWeather: true
            }),
            new BPSpawnRuleComponents.SetDifficultyFilter({ min: "easy", max: "hard" }),
            new BPSpawnRuleComponents.SetHerd({ minSize: 2, maxSize: 4 })
        ],
        [
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.allOf(
                EntityFilters.hasBiomeTag("ice_caves", "self", "not"),
                EntityFilters.anyOf(
                    EntityFilters.hasBiomeTag("frozen_peaks"),
                    EntityFilters.allOf(
                        EntityFilters.hasBiomeTag("ice_plains"),
                        EntityFilters.hasBiomeTag("mutated")
                    ),
                    EntityFilters.allOf(
                        EntityFilters.hasBiomeTag("frozen"),
                        EntityFilters.anyOf(
                            EntityFilters.hasBiomeTag("ocean"),
                            EntityFilters.hasBiomeTag("river")
                        )
                    )
                )
            )),
            new BPSpawnRuleComponents.SetWeight({ default: 45 }),
            new BPSpawnRuleComponents.SetSpawnsOnSurface(),
            new BPSpawnRuleComponents.SetBrightnessFilter({
                min: 0,
                max: 7,
                adjustForWeather: true
            }),
            new BPSpawnRuleComponents.SetDifficultyFilter({ min: "easy", max: "hard" }),
            new BPSpawnRuleComponents.SetHerd({ minSize: 2, maxSize: 4 })
        ],
        [
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.allOf(
                EntityFilters.allOf(
                    EntityFilters.hasBiomeTag("ice_caves", "self", "not"),
                    EntityFilters.hasBiomeTag("frozen_peaks", "self", "not"),
                    EntityFilters.allOf(
                        EntityFilters.hasBiomeTag("frozen"),
                        EntityFilters.hasBiomeTag("ocean", "self", "not"),
                        EntityFilters.hasBiomeTag("river", "self", "not")
                    )
                ),
                EntityFilters.anyOf(
                    EntityFilters.allOf(
                        EntityFilters.hasBiomeTag("ice_plains"),
                        EntityFilters.hasBiomeTag("mutated", "self", "not")
                    ),
                    EntityFilters.hasBiomeTag("jagged_peaks"),
                    EntityFilters.hasBiomeTag("snowy_slopes")
                )
            )),
            new BPSpawnRuleComponents.SetWeight({ default: 25 }),
            new BPSpawnRuleComponents.SetSpawnsOnSurface(),
            new BPSpawnRuleComponents.SetBrightnessFilter({
                min: 0,
                max: 7,
                adjustForWeather: true
            }),
            new BPSpawnRuleComponents.SetDifficultyFilter({ min: "easy", max: "hard" }),
            new BPSpawnRuleComponents.SetHerd({ minSize: 2, maxSize: 4 })
        ]
    ]
});
