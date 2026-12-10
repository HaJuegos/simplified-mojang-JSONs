import { createRPEntityClient } from "../../../builders/resources/entities/EntityTemplateBuilder";

/**
 * Plantilla vanilla del client entity para la sobreescritura del mismo. Sus datos base ya están definidos.
 * @author HaJuegos - 10-12-2026
 */
export const IceBallEntity = createRPEntityClient({
    idEntity: "minecraft:ice_ball",
    params: {
        materials: { default: "ice_ball" },
        textures: { default: "textures/items/ice_ball" },
        geometry: { default: "geometry.item_sprite" },
        renderControllers: ["controller.render.item_sprite"],
        animations: { flying: "animation.actor.billboard" },
        scripts: { animate: ["flying"] }
    }
});
