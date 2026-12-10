import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterPolishedGraniteSlabTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_polished_granite_slab",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:granite"
            }
        ],
        unlock: [
            {
                item: "minecraft:granite"
            }
        ],
        result: {
            item: "minecraft:polished_granite_slab",
            count: 2
        },
        priority: 4
    }
});
