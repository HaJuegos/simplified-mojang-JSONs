import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface MarkVariantParams extends BPComponent {
    value: number;
}

type MarkVariantData = number | MarkVariantParams;

export class SetMarkVariant extends BehaviorEntityComponentBuilder<MarkVariantData, "minecraft:mark_variant"> {
    /**
     * 
     * @param {MarkVariantData} params Parametros del componente.
     * @author HaJuegos - 27-09-2026
     * @constructor
     * @public
     */
    public constructor (params: MarkVariantData) {
        const finalInput: MarkVariantData = typeof params === "number" ? {
            value: params
        } : params;

        super("minecraft:mark_variant", finalInput);
    }
}