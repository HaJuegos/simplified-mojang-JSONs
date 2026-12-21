import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { MoLangValue } from "../../../types/MoLang";

type GeometryVanillaTypes = "minecraft:geometry.cross" | "minecraft:geometry.full_block" | "minecraft:geometry.full_block_v1" | "minecraft:geometry.icicle_base" | "minecraft:geometry.shelf_mushroom_large" | "minecraft:geometry.shelf_mushroom_small" | "minecraft:geometry.straw_bed_foot" | "minecraft:geometry.straw_bed_head" | "minecraft:geometry.disc_press" | (string & {});

type CullingLayersVanillaTypes = "minecraft:culling_layer.leaves" | "minecraft:culling_layer.undefined" | (string & {});

type CullingShapesVanillaTypes = "minecraft:empty" | "minecraft:unit_cube" | (string & {});

interface GeometryParams {
    identifier: GeometryVanillaTypes;
    boneVisibility?: Record<string, string | MoLangValue | boolean | number>;
    culling?: string;
    cullingLayer?: CullingLayersVanillaTypes;
    cullingShape?: CullingShapesVanillaTypes;
    nWayVisualRotation?: {
        x?: string;
        y?: string;
        z?: string;
    };
    uvLock?: boolean | string[];
}

type GeometryData = GeometryVanillaTypes | GeometryParams;

export class SetGeometry extends BehaviorBlockComponentBuilder<GeometryData, "minecraft:geometry"> {
    /**
     * 
     * @param {GeometryData} params Parametros del componente.
     * @author HaJuegos - 19-10-2026
     * @constructor
     * @public
     */
    public constructor (params: GeometryData) {
        super("minecraft:geometry", params);
    }
}