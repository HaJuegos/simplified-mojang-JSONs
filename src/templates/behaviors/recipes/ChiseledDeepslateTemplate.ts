import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const ChiseledDeepslateTemplate = createBPRecipe({
    idRecipe: "minecraft:chiseled_deepslate",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: [
            "crafting_table"
        ],
        pattern: [
            "#",
            "#"
        ],
        key: {
            "#": {
                item: "minecraft:cobbled_deepslate_slab"
            }
        },
        unlock: [
            {
                item: "minecraft:cobbled_deepslate_slab"
            }
        ],
        result: {
            item: "minecraft:chiseled_deepslate"
        },
        priority: 1
    }
});
