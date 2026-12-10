import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterChiseledSulfurFromSulfurTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_chiseled_sulfur_from_sulfur",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:sulfur"
            }
        ],
        unlock: [
            {
                item: "minecraft:sulfur"
            }
        ],
        result: {
            item: "minecraft:chiseled_sulfur",
            count: 1
        },
        priority: 0
    }
});
