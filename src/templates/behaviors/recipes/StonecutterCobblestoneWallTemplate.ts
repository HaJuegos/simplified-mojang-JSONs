import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterCobblestoneWallTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_cobblestone_wall",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:cobblestone"
            }
        ],
        unlock: [
            {
                item: "minecraft:cobblestone"
            }
        ],
        result: {
            item: "minecraft:cobblestone_wall",
            data: 0,
            count: 1
        },
        priority: 2
    }
});
