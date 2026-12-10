import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const PolishedDeepslateWallFromPolishedDeepslateStonecutTemplate = createBPRecipe({
    idRecipe: "minecraft:polished_deepslate_wall_from_polished_deepslate_stonecut",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                data: 0,
                item: "minecraft:polished_deepslate"
            }
        ],
        unlock: [
            {
                item: "minecraft:polished_deepslate"
            }
        ],
        result: {
            count: 1,
            data: 0,
            item: "minecraft:polished_deepslate_wall"
        },
        priority: 0
    }
});
