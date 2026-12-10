import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceDiamondOreTemplate = createBPRecipe({
    idRecipe: "minecraft:furnace_diamond_ore",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:diamond_ore",
        output: "minecraft:diamond",
        unlock: [
            {
                item: "minecraft:diamond_ore"
            }
        ],
        targetBlocks: [
            "furnace",
            "blast_furnace"
        ],
        priority: 260
    }
});
