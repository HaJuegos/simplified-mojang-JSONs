import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterMossyCobblestoneWallTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_mossy_cobblestone_wall",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:mossy_cobblestone"
            }
        ],
        unlock: [
            {
                item: "minecraft:mossy_cobblestone"
            }
        ],
        result: {
            item: "minecraft:mossy_cobblestone_wall",
            count: 1
        },
        priority: 2
    }
});
