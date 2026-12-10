import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterOrangeConcreteStairsFromOrangeConcreteTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_orange_concrete_stairs_from_orange_concrete",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:orange_concrete"
            }
        ],
        unlock: [
            {
                item: "minecraft:orange_concrete"
            }
        ],
        result: {
            item: "minecraft:orange_concrete_stairs",
            count: 1
        },
        priority: 0
    }
});
