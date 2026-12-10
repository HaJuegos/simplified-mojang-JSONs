import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceStainedHardenedClay5Template = createBPRecipe({
    idRecipe: "minecraft:furnace_stained_hardened_clay5",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:lime_terracotta",
        output: "minecraft:lime_glazed_terracotta",
        unlock: [
            {
                item: "minecraft:lime_terracotta"
            }
        ],
        targetBlocks: [
            "furnace"
        ],
        priority: 560
    }
});
