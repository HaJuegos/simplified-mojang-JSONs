import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";
import { EntityFilterTrigger } from "../../../types/EntityFilters";

interface TimeMarkerSensorData extends BPComponent {
    triggers: {
        clock: string;
        timeMarker: string;
        onTimeMarker: string | EntityFilterTrigger | EntityFilterTrigger[];
    }[];
}

export class SetTimeMarkerSensor extends BehaviorEntityComponentBuilder<TimeMarkerSensorData, "minecraft:time_marker_sensor"> {
    /**
     * 
     * @param {TimeMarkerSensorData} params Parametros del componente.
     * @author HaJuegos - 20-12-2026
     * @constructor
     * @public
     */
    public constructor (params: TimeMarkerSensorData) {
        super("minecraft:time_marker_sensor", params);
    }
}