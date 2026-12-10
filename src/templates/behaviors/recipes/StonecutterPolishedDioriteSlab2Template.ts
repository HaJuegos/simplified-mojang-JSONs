import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterPolishedDioriteSlab2Template = createBPRecipe({
    idRecipe: "minecraft:stonecutter_polished_diorite_slab2",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:polished_diorite"
            }
        ],
        unlock: [
            {
                item: "minecraft:polished_diorite"
            }
        ],
        result: {
            item: "minecraft:polished_diorite_slab",
            count: 2
        },
        priority: 0
    }
});
