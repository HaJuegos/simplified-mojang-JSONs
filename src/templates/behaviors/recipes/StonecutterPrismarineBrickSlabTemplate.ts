import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const StonecutterPrismarineBrickSlabTemplate = createBPRecipe({
    idRecipe: "minecraft:stonecutter_prismarine_brick_slab",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShapeless,
    shapeless: {
        tags: [
            "stonecutter"
        ],
        ingredients: [
            {
                item: "minecraft:prismarine_bricks"
            }
        ],
        unlock: [
            {
                item: "minecraft:prismarine_bricks"
            }
        ],
        result: {
            item: "minecraft:prismarine_brick_slab",
            count: 2
        },
        priority: 0
    }
});
