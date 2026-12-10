import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const DeepslateBrickSlabFromDeepslateBricksStonecuttingTemplate = createBPRecipe({
    idRecipe: "minecraft:deepslate_brick_slab_from_deepslate_bricks_stonecutting",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                data: 0,
                item: "minecraft:deepslate_bricks"
            }
        ],
        unlock: [
            {
                data: 0,
                item: "minecraft:deepslate_bricks"
            }
        ],
        result: {
            count: 2,
            data: 0,
            item: "minecraft:deepslate_brick_slab"
        },
        priority: 0
    }
});
