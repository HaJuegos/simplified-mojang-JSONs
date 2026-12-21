import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

type TintsVanillaTypes = "birch_foliage" | "default_foliage" | "dry_foliage" | "evergreen_foliage" | "grass" | "water" | "none" | (string & {});

type RenderMehodsList = "alpha_test" | "alpha_test_single_sided" | "blend" | "blend_to_opaque" | "alpha_test_to_opaque" | "alpha_test_single_sided_to_opaque" | "double_sided" | "opaque";

interface MaterialParams {
    alphaMaskedTint?: boolean;
    ambientOcclusion?: boolean | number;
    faceDimming?: boolean;
    isotropic?: boolean;
    renderMethod?: RenderMehodsList;
    texture?: string;
    tintMethod?: TintsVanillaTypes;
}

type MaterialInstancesData = Record<string, string | MaterialParams>;

export class SetMaterialInstances extends BehaviorBlockComponentBuilder<MaterialInstancesData, "minecraft:material_instances"> {
    /**
     * 
     * @param {MaterialInstancesData} params Parametros del componente.
     * @author HaJuegos - 19-10-2026
     * @constructor
     * @public
     */
    public constructor (params: MaterialInstancesData) {
        super("minecraft:material_instances", params);
    }
}