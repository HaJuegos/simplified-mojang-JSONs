import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const MaceTemplate = createBPRecipe({
    idRecipe: "minecraft:mace",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: [
            "crafting_table"
        ],
        pattern: [
            "*",
            "#"
        ],
        key: {
            "#": {
                item: "minecraft:breeze_rod"
            },
            "*": {
                item: "minecraft:heavy_core"
            }
        },
        unlock: [
            {
                item: "minecraft:breeze_rod"
            },
            {
                item: "minecraft:heavy_core"
            }
        ],
        result: {
            item: "minecraft:mace",
            count: 1
        }
    }
});
