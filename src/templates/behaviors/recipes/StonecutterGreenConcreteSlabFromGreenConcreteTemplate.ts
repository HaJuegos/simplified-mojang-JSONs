import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterGreenConcreteSlabFromGreenConcreteTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_green_concrete_slab_from_green_concrete",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:green_concrete"
            }
        ],
        unlock: [
            {
                item: "minecraft:green_concrete"
            }
        ],
        result: {
            item: "minecraft:green_concrete_slab",
            count: 2
        },
        priority: 0
    }
});
