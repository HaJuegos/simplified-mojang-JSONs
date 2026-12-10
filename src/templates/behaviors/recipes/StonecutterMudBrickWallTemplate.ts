import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterMudBrickWallTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_mud_brick_wall",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:mud_bricks"
            }
        ],
        unlock: [
            {
                item: "minecraft:mud_bricks"
            }
        ],
        result: {
            item: "minecraft:mud_brick_wall",
            count: 1
        },
        priority: 2
    }
});
