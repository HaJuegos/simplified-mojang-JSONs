import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterWExposedCopperBlockToCutCopperSlabTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_waxed_copper_to_exposed_cut_copper_slab",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:waxed_exposed_copper"
            }
        ],
        unlock: [
            {
                item: "minecraft:waxed_exposed_copper"
            }
        ],
        result: {
            item: "minecraft:waxed_exposed_cut_copper_slab",
            count: 8
        },
        priority: 1
    }
});
