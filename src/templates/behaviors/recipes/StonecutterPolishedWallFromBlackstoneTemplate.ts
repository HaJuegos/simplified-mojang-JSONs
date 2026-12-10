import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterPolishedWallFromBlackstoneTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_polished_wall_from_blackstone",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:blackstone"
            }
        ],
        unlock: [
            {
                item: "minecraft:blackstone"
            }
        ],
        result: {
            item: "minecraft:polished_blackstone_wall",
            count: 1
        },
        priority: 2
    }
});
