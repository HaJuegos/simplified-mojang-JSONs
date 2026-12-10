import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterWhiteConcreteSlabFromWhiteConcreteTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_white_concrete_slab_from_white_concrete",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:white_concrete"
            }
        ],
        unlock: [
            {
                item: "minecraft:white_concrete"
            }
        ],
        result: {
            item: "minecraft:white_concrete_slab",
            count: 2
        },
        priority: 0
    }
});
