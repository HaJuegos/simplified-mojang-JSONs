import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterPackedIceBrickWallFromPackedIceTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_packed_ice_brick_wall_from_packed_ice",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:packed_ice"
            }
        ],
        unlock: [
            {
                item: "minecraft:packed_ice"
            }
        ],
        result: {
            item: "minecraft:packed_ice_brick_wall",
            count: 1
        },
        priority: 0
    }
});
