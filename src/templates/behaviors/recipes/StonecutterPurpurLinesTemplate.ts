import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterPurpurLinesTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_purpur_lines",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:purpur_block",
                data: 0
            }
        ],
        unlock: [
            {
                item: "minecraft:purpur_block",
                data: 0
            }
        ],
        result: {
            item: "minecraft:purpur_block",
            data: 2,
            count: 1
        },
        priority: 0
    }
});
