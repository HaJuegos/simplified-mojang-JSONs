import { createRPRenderController } from "../../../builders/resources/renderControllers/RenderControllerTemplateBuilder";
import { FormatVersionRenderList } from "../../../types/resources/renderControllers/RenderControllerTemplate";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del render controller para la sobreescritura del mismo. Sus datos base ya están definidos.
 * @author HaJuegos - 10-12-2026
 */
export const PlayerFirstPerson = createRPRenderController({
    renderControllers: [
        {
            idRender: "player.first_person",
            geometry: "Geometry.default",
            materials: [
                { "*": "Material.default" }
            ],
            textures: ["Texture.default"],
            partVisibility: [
                { "*": false },
                {
                    rightArm: `${MoLang.getEquippedItemName(0, 1)} == '' || ${MoLang.variable("mainhand_map_or_photo")}`
                },
                {
                    rightSleeve: `${MoLang.getEquippedItemName(0, 1)} == '' || ${MoLang.variable("mainhand_map_or_photo")}`
                },
                {
                    leftArm: `${MoLang.variable("two_handed_map")} || (!${MoLang.itemIsCharged()} && (${MoLang.variable("offhand_map_or_photo")} || (variable.item_use_normalized > 0 && variable.item_use_normalized < 1.0)))`
                },
                {
                    leftSleeve: `${MoLang.variable("two_handed_map")} || (!${MoLang.itemIsCharged()} && (${MoLang.variable("offhand_map_or_photo")} || (variable.item_use_normalized > 0 && variable.item_use_normalized < 1.0)))`
                }
            ]
        }
    ]
});
