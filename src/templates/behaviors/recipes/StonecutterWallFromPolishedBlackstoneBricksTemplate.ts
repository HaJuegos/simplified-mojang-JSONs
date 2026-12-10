import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterWallFromPolishedBlackstoneBricksTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_wall_from_polished_blackstone_bricks",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:polished_blackstone_bricks"
            }
        ],
        unlock: [
            {
                item: "minecraft:polished_blackstone_bricks"
            }
        ],
        result: {
            item: "minecraft:polished_blackstone_brick_wall",
            count: 1
        },
        priority: 2
    }
});
