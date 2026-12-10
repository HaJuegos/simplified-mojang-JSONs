import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterPolishedBrickSlabFromBlackstoneTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_polished_brick_slab_from_blackstone",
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
            item: "minecraft:polished_blackstone_brick_slab",
            count: 2
        },
        priority: 2
    }
});
