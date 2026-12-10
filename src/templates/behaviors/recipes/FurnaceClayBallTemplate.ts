import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceClayBallTemplate = createBPRecipe({
    idRecipe: "minecraft:furnace_clay_ball",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:clay_ball",
        output: "minecraft:brick",
        unlock: [
            {
                item: "minecraft:clay_ball"
            }
        ],
        targetBlocks: [
            "furnace"
        ],
        priority: 160
    }
});
