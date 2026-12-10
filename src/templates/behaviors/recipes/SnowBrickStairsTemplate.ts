import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const SnowBrickStairsTemplate = createBPRecipe({
    idRecipe: "minecraft:snow_brick_stairs",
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
                item: "minecraft:snow_bricks"
            }
        },
        unlock: [
            {
                item: "minecraft:snow_bricks"
            }
        ],
        result: {
            item: "minecraft:snow_brick_stairs",
            count: 4
        }
    }
});
