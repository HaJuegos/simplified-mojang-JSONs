import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterCutSandstoneSlabTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_cut_sandstone_slab",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:cut_sandstone"
            }
        ],
        unlock: [
            {
                item: "minecraft:cut_sandstone"
            }
        ],
        result: {
            item: "minecraft:cut_sandstone_slab",
            count: 2
        },
        priority: 0
    }
});
