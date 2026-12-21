import { createRPRenderController } from "../../../builders/resources/renderControllers/RenderControllerTemplateBuilder";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del render controller para la sobreescritura del mismo. Sus datos base ya están definidos.
 * @author HaJuegos - 31-10-2026
 */
export const Crossbow = createRPRenderController({
    renderControllers: [
        {
            idRender: "crossbow",
            arrays: {
                textures: {
                    "array.crossbowTextureFrames": [
                        "Texture.default",
                        "Texture.crossbow_pulling_0",
                        "Texture.crossbow_pulling_1",
                        "Texture.crossbow_pulling_2",
                        "Texture.crossbow_arrow",
                        "Texture.crossbow_rocket"
                    ]
                },
                geometries: {
                    "array.crossbowGeoFrames": [
                        "Geometry.default",
                        "Geometry.crossbow_pulling_0",
                        "Geometry.crossbow_pulling_1",
                        "Geometry.crossbow_pulling_2",
                        "Geometry.crossbow_arrow",
                        "Geometry.crossbow_rocket"
                    ]
                }
            },
            geometry: `array.crossbow_geo_frames[${MoLang.getAnimationFrame()}]`,
            materials: [
                { "*": "variable.is_enchanted ? material.enchanted : material.default" }
            ],
            textures: [`array.crossbow_texture_frames[${MoLang.getAnimationFrame()}]`, "Texture.enchanted"]
        }
    ]
});


