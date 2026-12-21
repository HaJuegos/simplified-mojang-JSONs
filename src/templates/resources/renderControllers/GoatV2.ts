import { createRPRenderController } from "../../../builders/resources/renderControllers/RenderControllerTemplateBuilder";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del render controller para la sobreescritura del mismo. Sus datos base ya están definidos.
 * @author HaJuegos - 31-10-2026
 */
export const GoatV2 = createRPRenderController({
    renderControllers: [
        {
            idRender: "goat.v2",
            geometry: `${MoLang.isBaby()} ? Geometry.baby : Geometry.default`,
            partVisibility: [
                { rightHorn: "variable.goat_has_right_horn" },
                { leftHorn: "variable.goat_has_left_horn" }
            ],
            materials: [
                { "*": "Material.default" }
            ],
            textures: [`${MoLang.isBaby()} ? Texture.baby : Texture.default`]
        }
    ]
});


