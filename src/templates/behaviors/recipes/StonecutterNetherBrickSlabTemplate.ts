import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterNetherBrickSlabTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_nether_brick_slab",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:nether_brick"
            }
        ],
        unlock: [
            {
                item: "minecraft:nether_brick"
            }
        ],
        result: {
            item: "minecraft:nether_brick_slab",
            count: 2
        },
        priority: 0
    }
});
