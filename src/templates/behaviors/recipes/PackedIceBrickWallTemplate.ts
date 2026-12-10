import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const PackedIceBrickWallTemplate = createBPRecipe({
    idRecipe: "minecraft:packed_ice_brick_wall",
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
                item: "minecraft:packed_ice_bricks"
            }
        },
        unlock: [
            {
                item: "minecraft:packed_ice_bricks"
            }
        ],
        result: {
            item: "minecraft:packed_ice_brick_wall",
            count: 6
        }
    }
});
