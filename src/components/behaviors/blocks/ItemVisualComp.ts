import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";
import { MoLangValue } from "../../../types/MoLang";

type GeometryVanillaTypes = "minecraft:geometry.cross" | "minecraft:geometry.full_block" | "minecraft:geometry.full_block_v1" | "minecraft:geometry.icicle_base" | "minecraft:geometry.shelf_mushroom_large" | "minecraft:geometry.shelf_mushroom_small" | "minecraft:geometry.straw_bed_foot" | "minecraft:geometry.straw_bed_head" | "minecraft:geometry.disc_press" | (string & {});

type CullingLayersVanillaTypes = "minecraft:culling_layer.leaves" | "minecraft:culling_layer.undefined" | (string & {});

type CullingShapesVanillaTypes = "minecraft:empty" | "minecraft:unit_cube" | (string & {});

type TintsVanillaTypes = "birch_foliage" | "default_foliage" | "dry_foliage" | "evergreen_foliage" | "grass" | "water" | "none" | (string & {});

type RenderMehodsList = "alpha_test" | "alpha_test_single_sided" | "blend" | "blend_to_opaque" | "alpha_test_to_opaque" | "alpha_test_single_sided_to_opaque" | "double_sided" | "opaque";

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

interface MaterialParams {
    alphaMaskedTint?: boolean;
    ambientOcclusion?: boolean | number;
    faceDimming?: boolean;
    isotropic?: boolean;
    renderMethod?: RenderMehodsList;
    texture?: string;
    tintMethod?: TintsVanillaTypes;
}

interface ItemVisualData extends BPComponent {
    geometry: GeometryVanillaTypes | GeometryParams;
    materialInstances: Record<string, string | MaterialParams>;
}

export class SetItemVisual extends BehaviorBlockComponentBuilder<ItemVisualData, "minecraft:item_visual"> {
    /**
     * 
     * @param {ItemVisualData} params Parametros del componente.
     * @author HaJuegos - 19-10-2026
     * @constructor
     * @public
     */
    public constructor (params: ItemVisualData) {
        super("minecraft:item_visual", params);
    }
}