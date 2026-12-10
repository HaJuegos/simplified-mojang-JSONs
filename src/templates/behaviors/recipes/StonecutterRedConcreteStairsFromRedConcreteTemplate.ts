import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterRedConcreteStairsFromRedConcreteTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_red_concrete_stairs_from_red_concrete",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:red_concrete"
            }
        ],
        unlock: [
            {
                item: "minecraft:red_concrete"
            }
        ],
        result: {
            item: "minecraft:red_concrete_stairs",
            count: 1
        },
        priority: 0
    }
});
