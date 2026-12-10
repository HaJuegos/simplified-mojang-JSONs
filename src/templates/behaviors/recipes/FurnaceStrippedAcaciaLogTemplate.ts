import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceStrippedAcaciaLogTemplate = createBPRecipe({
    idRecipe: "minecraft:furnace_stripped_acacia_log",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:stripped_acacia_log",
        output: "minecraft:coal:1",
        unlock: [
            {
                item: "minecraft:stripped_acacia_log"
            }
        ],
        targetBlocks: [
            "furnace"
        ],
        priority: 90
    }
});
