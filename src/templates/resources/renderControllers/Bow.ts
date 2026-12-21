import { createRPRenderController } from "../../../builders/resources/renderControllers/RenderControllerTemplateBuilder";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del render controller para la sobreescritura del mismo. Sus datos base ya están definidos.
 * @author HaJuegos - 31-10-2026
 */
export const Bow = createRPRenderController({
    renderControllers: [
        {
            idRender: "bow",
            arrays: {
                textures: {
                    "array.bowTextureFrames": ["Texture.default", "Texture.bow_pulling_0", "Texture.bow_pulling_1", "Texture.bow_pulling_2"]
                },
                geometries: {
                    "array.bowGeoFrames": ["Geometry.default", "Geometry.bow_pulling_0", "Geometry.bow_pulling_1", "Geometry.bow_pulling_2"]
                }
            },
            geometry: `array.bow_geo_frames[${MoLang.getAnimationFrame()}]`,
            materials: [
                { "*": "variable.is_enchanted ? material.enchanted : material.default" }
            ],
            textures: [`array.bow_texture_frames[${MoLang.getAnimationFrame()}]`, "Texture.enchanted"]
        }
    ]
});


