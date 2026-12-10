import { createRPRenderController } from "../../../builders/resources/renderControllers/RenderControllerTemplateBuilder";
import { FormatVersionRenderList } from "../../../types/resources/renderControllers/RenderControllerTemplate";

/**
 * Plantilla vanilla del render controller para la sobreescritura del mismo. Sus datos base ya están definidos.
 * @author HaJuegos - 10-12-2026
 */
export const PlayerFirstPersonSpectator = createRPRenderController({
    renderControllers: [
        {
            idRender: "player.first_person_spectator",
            geometry: "Geometry.default",
            materials: [
                { "*": "Material.default" }
            ],
            textures: ["Texture.default"],
            partVisibility: [
                { "*": false }
            ]
        }
    ]
});
