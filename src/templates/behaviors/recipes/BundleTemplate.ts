import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const BundleTemplate = createBPRecipe({
    idRecipe: "minecraft:bundle",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: [
            "crafting_table"
        ],
        pattern: [
            "X",
            "#"
        ],
        key: {
            X: {
                item: "minecraft:string"
            },
            "#": {
                item: "minecraft:leather"
            }
        },
        unlock: [
            {
                item: "minecraft:leather"
            },
            {
                item: "minecraft:string"
            }
        ],
        result: {
            item: "minecraft:bundle"
        },
        priority: 1
    }
});
