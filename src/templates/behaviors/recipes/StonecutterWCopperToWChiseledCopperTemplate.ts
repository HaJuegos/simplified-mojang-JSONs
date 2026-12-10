import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterWCopperToWChiseledCopperTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_waxed_copper_to_waxed_chiseled_copper",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:waxed_copper"
            }
        ],
        unlock: [
            {
                item: "minecraft:waxed_copper"
            }
        ],
        result: {
            item: "minecraft:waxed_chiseled_copper",
            count: 4
        },
        priority: 0
    }
});
