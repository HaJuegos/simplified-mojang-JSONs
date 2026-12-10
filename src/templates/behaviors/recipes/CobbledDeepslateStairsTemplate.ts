import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const CobbledDeepslateStairsTemplate = createBPRecipe({
    idRecipe: "minecraft:cobbled_deepslate_stairs",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: [
            "crafting_table"
        ],
        pattern: [
            "#  ",
            "## ",
            "###"
        ],
        key: {
            "#": {
                item: "minecraft:cobbled_deepslate"
            }
        },
        unlock: [
            {
                item: "minecraft:cobbled_deepslate"
            }
        ],
        result: {
            count: 4,
            item: "minecraft:cobbled_deepslate_stairs"
        },
        priority: 1
    }
});
