import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceRedSandstoneTemplate = createBPRecipe({
    idRecipe: "minecraft:furnace_red_sandstone",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: {
            item: "minecraft:red_sandstone",
            data: 0
        },
        output: "minecraft:smooth_red_sandstone",
        unlock: [
            {
                item: "minecraft:red_sandstone",
                data: 0
            }
        ],
        targetBlocks: [
            "furnace"
        ],
        priority: 400
    }
});
