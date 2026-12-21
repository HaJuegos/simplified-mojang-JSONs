import { createRPRenderController } from "../../../builders/resources/renderControllers/RenderControllerTemplateBuilder";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del render controller para la sobreescritura del mismo. Sus datos base ya están definidos.
 * @author HaJuegos - 31-10-2026
 */
export const CamelV2 = createRPRenderController({
    renderControllers: [
        {
            idRender: "camel.v2",
            geometry: `${MoLang.isBaby()} ? Geometry.baby : Geometry.default`,
            materials: [
                { "*": "Material.default" }
            ],
            textures: [`${MoLang.isBaby()} ? Texture.baby : Texture.default`],
            partVisibility: [
                { saddle: `${MoLang.isSaddled()}` },
                { bridle: `${MoLang.isSaddled()}` },
                { "reins*": `${MoLang.isSaddled()} && ${MoLang.hasRider()}` }
            ]
        }
    ]
});


