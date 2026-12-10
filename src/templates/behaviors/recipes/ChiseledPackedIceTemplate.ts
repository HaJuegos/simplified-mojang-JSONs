import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const ChiseledPackedIceTemplate = createBPRecipe({
    idRecipe: "minecraft:chiseled_packed_ice",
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
                item: "minecraft:packed_ice_brick_slab"
            }
        },
        unlock: [
            {
                item: "minecraft:packed_ice_brick_slab"
            }
        ],
        result: {
            item: "minecraft:chiseled_packed_ice",
            count: 1
        }
    }
});
