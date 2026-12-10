import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceOakLeavesTemplate = createBPRecipe({
    idRecipe: "minecraft:furnace_oak_leaves",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:oak_leaves",
        output: "minecraft:leaf_litter",
        unlock: [
            {
                item: "minecraft:oak_leaves"
            }
        ],
        targetBlocks: [
            "furnace"
        ],
        priority: 240
    }
});
