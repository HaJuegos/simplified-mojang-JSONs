import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const PolishedCalciteBrickStairsTemplate = createBPRecipe({
    idRecipe: "minecraft:polished_calcite_brick_stairs",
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
                item: "minecraft:polished_calcite_bricks"
            }
        },
        unlock: [
            {
                item: "minecraft:polished_calcite_bricks"
            }
        ],
        result: {
            item: "minecraft:polished_calcite_brick_stairs",
            count: 4
        }
    }
});
