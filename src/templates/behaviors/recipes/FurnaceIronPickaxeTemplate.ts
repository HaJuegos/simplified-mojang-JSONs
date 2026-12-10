import { createBPRecipe } from "../../../builders/behaviors/recipes/RecipeTemplateBuilder";
import { TypeRecipesVanillaEnums } from "../../../types/behaviors/recipes/RecipeTemplate";

/**
 * Plantilla vanilla de la receta para la sobreescritura de la misma. Sus datos base ya estan definidos.
 * @type {FinalRecipeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const FurnaceIronPickaxeTemplate = createBPRecipe({
    idRecipe: "minecraft:furnace_iron_pickaxe",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        input: "minecraft:iron_pickaxe",
        output: "minecraft:iron_nugget",
        unlock: [
            {
                item: "minecraft:iron_pickaxe"
            }
        ],
        targetBlocks: [
            "furnace",
            "blast_furnace"
        ],
        priority: 110
    }
});
