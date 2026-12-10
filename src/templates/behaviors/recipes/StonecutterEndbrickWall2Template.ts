import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterEndbrickWall2Template = createBPRecipe({
    idRecipe: "minecraft:stonecutter_endbrick_wall2",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:end_bricks"
            }
        ],
        unlock: [
            {
                item: "minecraft:end_bricks"
            }
        ],
        result: {
            item: "minecraft:end_stone_brick_wall",
            count: 1
        },
        priority: 2
    }
});
