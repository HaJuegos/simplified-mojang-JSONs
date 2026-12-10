import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterBrickWallTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_brick_wall",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:brick_block"
            }
        ],
        unlock: [
            {
                item: "minecraft:brick_block"
            }
        ],
        result: {
            item: "minecraft:brick_wall",
            count: 1
        },
        priority: 2
    }
});
