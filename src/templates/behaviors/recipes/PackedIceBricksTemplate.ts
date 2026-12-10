import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const PackedIceBricksTemplate = createBPRecipe({
    idRecipe: "minecraft:packed_ice_bricks",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: [
            "crafting_table"
        ],
        pattern: [
            "##",
            "##"
        ],
        key: {
            "#": {
                item: "minecraft:packed_ice"
            }
        },
        unlock: [
            {
                item: "minecraft:packed_ice"
            }
        ],
        result: {
            item: "minecraft:packed_ice_bricks",
            count: 4
        }
    }
});
