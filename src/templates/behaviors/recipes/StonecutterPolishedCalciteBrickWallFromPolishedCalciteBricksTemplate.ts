import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterPolishedCalciteBrickWallFromPolishedCalciteBricksTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_polished_calcite_brick_wall_from_polished_calcite_bricks",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:polished_calcite_bricks"
            }
        ],
        unlock: [
            {
                item: "minecraft:polished_calcite_bricks"
            }
        ],
        result: {
            item: "minecraft:polished_calcite_brick_wall",
            count: 1
        },
        priority: 0
    }
});
