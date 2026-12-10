import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const ChiseledTuffTemplate = createBPRecipe({
    idRecipe: "minecraft:chiseled_tuff",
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
                item: "minecraft:tuff_slab"
            }
        },
        unlock: [
            {
                item: "minecraft:tuff_slab"
            }
        ],
        result: {
            item: "minecraft:chiseled_tuff"
        },
        priority: 1
    }
});
