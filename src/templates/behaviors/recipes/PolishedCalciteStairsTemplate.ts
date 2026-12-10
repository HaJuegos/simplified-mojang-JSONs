import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const PolishedCalciteStairsTemplate = createBPRecipe({
    idRecipe: "minecraft:polished_calcite_stairs",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: [
            "crafting_table"
        ],
        pattern: [
            "#",
            "##",
            "###"
        ],
        key: {
            "#": {
                item: "minecraft:polished_calcite"
            }
        },
        unlock: [
            {
                item: "minecraft:polished_calcite"
            }
        ],
        result: {
            item: "minecraft:polished_calcite_stairs",
            count: 4
        }
    }
});
