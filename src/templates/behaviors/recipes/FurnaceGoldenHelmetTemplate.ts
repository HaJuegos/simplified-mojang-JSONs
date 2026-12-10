import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceGoldenHelmetTemplate = createBPRecipe({
    idRecipe: "minecraft:furnace_golden_helmet",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:golden_helmet",
        output: "minecraft:gold_nugget",
        unlock: [
            {
                item: "minecraft:golden_helmet"
            }
        ],
        targetBlocks: [
            "furnace",
            "blast_furnace"
        ],
        priority: 130
    }
});
