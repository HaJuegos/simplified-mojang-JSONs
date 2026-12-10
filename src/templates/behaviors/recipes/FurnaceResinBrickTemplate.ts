import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceResinBrickTemplate = createBPRecipe({
    idRecipe: "minecraft:furnace_resin_brick",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:resin_clump",
        output: "minecraft:resin_brick",
        unlock: [
            {
                item: "minecraft:resin_clump"
            }
        ],
        targetBlocks: [
            "furnace"
        ],
        priority: 190
    }
});
