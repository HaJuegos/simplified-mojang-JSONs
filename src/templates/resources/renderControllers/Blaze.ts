import { createRPRenderController } from "../../../builders/resources/renderControllers/RenderControllerTemplateBuilder";

/**
 * Plantilla vanilla del render controller para la sobreescritura del mismo. Sus datos base ya están definidos.
 * @author HaJuegos - 31-10-2026
 */
export const Blaze = createRPRenderController({
    renderControllers: [
        {
            idRender: "blaze",
            geometry: "Geometry.default",
            materials: [
                { "*": "Material.body" },
                { head: "Material.head" }
            ],
            textures: ["Texture.default"]
        }
    ]
});


