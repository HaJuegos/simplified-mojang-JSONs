import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const DeepslateBrickStairsTemplate = createBPRecipe({
    idRecipe: "minecraft:deepslate_brick_stairs",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: [
            "crafting_table"
        ],
        pattern: [
            "#  ",
            "## ",
            "###"
        ],
        key: {
            "#": {
                item: "minecraft:deepslate_bricks"
            }
        },
        unlock: [
            {
                item: "minecraft:deepslate_bricks"
            }
        ],
        result: {
            count: 4,
            item: "minecraft:deepslate_brick_stairs"
        },
        priority: 1
    }
});
