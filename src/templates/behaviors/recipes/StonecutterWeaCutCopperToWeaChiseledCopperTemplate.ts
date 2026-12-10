import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterWeaCutCopperToWeaChiseledCopperTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_weathered_cut_copper_to_weathered_chiseled_copper",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:weathered_cut_copper"
            }
        ],
        unlock: [
            {
                item: "minecraft:weathered_cut_copper"
            }
        ],
        result: {
            item: "minecraft:weathered_chiseled_copper",
            count: 1
        },
        priority: 0
    }
});
