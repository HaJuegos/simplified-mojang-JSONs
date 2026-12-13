import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface VariantParams extends BPComponent {
    value: number;
}

type VariantData = number | VariantParams;

export class SetVariant extends BehaviorEntityComponentBuilder<VariantData, "minecraft:variant"> {
    /**
     * 
     * @param {VariantData} params Parametros del componente.
     * @author HaJuegos - 29-09-2026
     * @constructor
     * @public
     */
    public constructor (params: VariantData) {
        const finalInput: VariantData = typeof params === "number" ? {
            value: params
        } : params;

        super("minecraft:variant", finalInput);
    }
}