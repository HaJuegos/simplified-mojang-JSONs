import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface NeighborChangeData extends BPComponent {
    neighborDirections?: ["all"] | ("up" | "down" | "north" | "south" | "west" | "east")[];
}

export class SetNeighborChange extends BehaviorBlockComponentBuilder<NeighborChangeData, "minecraft:neighbor_change"> {
    /**
     * 
     * @param {NeighborChangeData} [params] Parametros del componente.
     * @author HaJuegos - 20-12-2026
     * @constructor
     * @public
     */
    public constructor (params?: NeighborChangeData) {
        super("minecraft:neighbor_change", params);
    }
}