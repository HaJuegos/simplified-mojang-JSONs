import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterChiseledPackedIceFromPackedIceTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_chiseled_packed_ice_from_packed_ice",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:packed_ice"
            }
        ],
        unlock: [
            {
                item: "minecraft:packed_ice"
            }
        ],
        result: {
            item: "minecraft:chiseled_packed_ice",
            count: 1
        },
        priority: 0
    }
});
