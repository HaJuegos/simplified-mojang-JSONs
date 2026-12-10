import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterCobblestoneSlabFromStoneTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_cobblestone_slab_from_stone",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:stone",
                data: 0
            }
        ],
        unlock: [
            {
                item: "minecraft:stone",
                data: 0
            }
        ],
        result: {
            item: "minecraft:cobblestone_slab",
            count: 2
        },
        priority: 0
    }
});
