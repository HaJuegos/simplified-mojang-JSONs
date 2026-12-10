import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const DeepslateBrickStairsFromCobbledDeepslateStonecuttingTemplate = createBPRecipe({
    idRecipe: "minecraft:deepslate_brick_stairs_from_cobbled_deepslate_stonecutting",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                data: 0,
                item: "minecraft:cobbled_deepslate"
            }
        ],
        unlock: [
            {
                data: 0,
                item: "minecraft:cobbled_deepslate"
            }
        ],
        result: {
            count: 1,
            data: 0,
            item: "minecraft:deepslate_brick_stairs"
        },
        priority: 0
    }
});
