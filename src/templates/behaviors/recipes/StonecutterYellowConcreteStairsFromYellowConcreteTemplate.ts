import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterYellowConcreteStairsFromYellowConcreteTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_yellow_concrete_stairs_from_yellow_concrete",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:yellow_concrete"
            }
        ],
        unlock: [
            {
                item: "minecraft:yellow_concrete"
            }
        ],
        result: {
            item: "minecraft:yellow_concrete_stairs",
            count: 1
        },
        priority: 0
    }
});
