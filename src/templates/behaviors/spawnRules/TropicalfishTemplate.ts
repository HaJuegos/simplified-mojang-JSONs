import { createBPSpawnRule } from "../../../builders/behaviors/spawnRules/SpawnRuleTemplateBuilder";
import { BPSpawnRuleComponents } from "../../../components/behaviors/spawnRules";
import { EntityFilters } from "../../../utils/EntityFilters";

/**
 * Plantilla vanilla del spawn rule para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalSpawnRuleTemplateBuilder}
 * @author HaJuegos - 09-12-2026
 */
export const TropicalfishTemplate = createBPSpawnRule({
    idSpawnRule: "minecraft:tropicalfish",
    categoryControl: "water_animal",
    conditions: [
        [
            new BPSpawnRuleComponents.SetSpawnsOnSurface(),
            new BPSpawnRuleComponents.SetSpawnsUnderwater(),
            new BPSpawnRuleComponents.SetDistanceFilter({ min: 12, max: 32 }),
            new BPSpawnRuleComponents.SetWeight({ default: 75 }),
            new BPSpawnRuleComponents.SetDensityLimit({ surface: 20 }),
            new BPSpawnRuleComponents.SetHeightFilter({ min: 0, max: 64 }),
            // El componente "minecraft:herd" debe ser un objeto.
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.allOf(
                EntityFilters.hasBiomeTag("ocean", "self", "=="),
                EntityFilters.anyOf(
                    EntityFilters.hasBiomeTag("warm", "self", "=="),
                    EntityFilters.hasBiomeTag("lukewarm", "self", "==")
                )
            ))
        ],
        [
            new BPSpawnRuleComponents.SetSpawnsOnSurface(),
            new BPSpawnRuleComponents.SetSpawnsUnderwater(),
            new BPSpawnRuleComponents.SetDistanceFilter({ min: 12, max: 32 }),
            new BPSpawnRuleComponents.SetWeight({ default: 25 }),
            new BPSpawnRuleComponents.SetDensityLimit({ surface: 20 }),
            new BPSpawnRuleComponents.SetHeightFilter({ min: 50, max: 64 }),
            new BPSpawnRuleComponents.SetHerd({ minSize: 1, maxSize: 3 }),
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.allOf(
                EntityFilters.hasBiomeTag("ocean", "self", "=="),
                EntityFilters.anyOf(
                    EntityFilters.hasBiomeTag("warm", "self", "=="),
                    EntityFilters.hasBiomeTag("lukewarm", "self", "==")
                )
            ))
        ],
        [
            new BPSpawnRuleComponents.SetSpawnsUnderground(),
            new BPSpawnRuleComponents.SetSpawnsUnderwater(),
            new BPSpawnRuleComponents.SetDistanceFilter({ min: 12, max: 32 }),
            new BPSpawnRuleComponents.SetWeight({ default: 75 }),
            new BPSpawnRuleComponents.SetDensityLimit({ underground: 20 }),
            // El componente "minecraft:herd" debe ser un objeto.
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.hasBiomeTag("lush_caves", "self", "=="))
        ],
        [
            new BPSpawnRuleComponents.SetSpawnsUnderground(),
            new BPSpawnRuleComponents.SetSpawnsUnderwater(),
            new BPSpawnRuleComponents.SetDistanceFilter({ min: 12, max: 32 }),
            new BPSpawnRuleComponents.SetWeight({ default: 25 }),
            new BPSpawnRuleComponents.SetDensityLimit({ underground: 20 }),
            new BPSpawnRuleComponents.SetHerd({ minSize: 1, maxSize: 3 }),
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.hasBiomeTag("lush_caves", "self", "=="))
        ],
        [
            new BPSpawnRuleComponents.SetSpawnsOnSurface(),
            new BPSpawnRuleComponents.SetSpawnsUnderwater(),
            new BPSpawnRuleComponents.SetDistanceFilter({ min: 12, max: 32 }),
            new BPSpawnRuleComponents.SetWeight({ default: 25 }),
            new BPSpawnRuleComponents.SetDensityLimit({ surface: 20 }),
            new BPSpawnRuleComponents.SetHeightFilter({ min: 0, max: 64 }),
            // El componente "minecraft:herd" debe ser un objeto.
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.hasBiomeTag("mangrove_swamp", "self", "=="))
        ]
    ]
});
