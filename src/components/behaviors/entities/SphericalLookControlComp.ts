import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface SphericalLookControlData extends BPComponent {
    pitchLimits?: {
        min: number;
        max: number;
    };
    pitchRecoverySpeed?: number;
    referenceDistance?: number;
}

export class SetSphericalLookControl extends BehaviorEntityComponentBuilder<SphericalLookControlData, "minecraft:spherical_look_control"> {
    /**
     * 
     * @param {SphericalLookControlData} params Parametros del componente.
     * @author HaJuegos - 20-12-2026
     * @constructor
     * @public
     */
    public constructor (params: SphericalLookControlData) {
        super("minecraft:spherical_look_control", params);
    }
}