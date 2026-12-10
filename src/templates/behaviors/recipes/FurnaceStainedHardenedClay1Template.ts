import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceStainedHardenedClay1Template = createBPRecipe({
    idRecipe: "minecraft:furnace_stained_hardened_clay1",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:orange_terracotta",
        output: "minecraft:orange_glazed_terracotta",
        unlock: [
            {
                item: "minecraft:orange_terracotta"
            }
        ],
        targetBlocks: [
            "furnace"
        ],
        priority: 460
    }
});
