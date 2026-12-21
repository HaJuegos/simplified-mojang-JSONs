import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface VibrationPropertiesData extends BPComponent {
    dampenVibrations?: boolean;
    occludeVibrations?: boolean;
}

export class SetVibrationProperties extends BehaviorBlockComponentBuilder<VibrationPropertiesData, "minecraft:vibration_properties"> {
    /**
     * 
     * @param {VibrationPropertiesData} [params] Parametros del componente.
     * @author HaJuegos - 20-12-2026
     * @constructor
     * @public
     */
    public constructor (params?: VibrationPropertiesData) {
        super("minecraft:vibration_properties", params);
    }
}