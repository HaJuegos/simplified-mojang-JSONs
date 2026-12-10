import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceAcaciaLeavesTemplate = createBPRecipe({
    idRecipe: "minecraft:furnace_acacia_leaves",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:acacia_leaves",
        output: "minecraft:leaf_litter",
        unlock: [
            {
                item: "minecraft:acacia_leaves"
            }
        ],
        targetBlocks: [
            "furnace"
        ],
        priority: 240
    }
});
