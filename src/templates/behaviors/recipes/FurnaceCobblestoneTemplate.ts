import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceCobblestoneTemplate = createBPRecipe({
    idRecipe: "minecraft:furnace_cobblestone",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:cobblestone",
        output: "minecraft:stone",
        unlock: [
            {
                item: "minecraft:cobblestone"
            }
        ],
        targetBlocks: [
            "furnace"
        ],
        priority: 360
    }
});
