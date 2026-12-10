import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const PolishedDeepslateWallTemplate = createBPRecipe({
    idRecipe: "minecraft:polished_deepslate_wall",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: [
            "crafting_table"
        ],
        pattern: [
            "###",
            "###"
        ],
        key: {
            "#": {
                item: "minecraft:polished_deepslate"
            }
        },
        unlock: [
            {
                item: "minecraft:polished_deepslate"
            }
        ],
        result: {
            count: 6,
            item: "minecraft:polished_deepslate_wall"
        },
        priority: 1
    }
});
