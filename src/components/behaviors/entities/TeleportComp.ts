import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";
import { EntityFilter } from "../../../types/EntityFilters";

interface TeleportData extends BPComponent {
    canTeleportIntoLiquid?: boolean;
    darkTeleportChance?: number;
    lightTeleportChance?: number;
    maxRandomTeleportTime?: number;
    minRandomTeleportTime?: number;
    onTeleportSound?: string;
    projectileFilter?: EntityFilter;
    randomTeleportCube?: [number, number, number];
    randomTeleports?: boolean;
    targetDistance?: number;
    targetTeleportChance?: number;
    targetTeleportDistance?: {
        min?: number;
        max?: number;
    };
    targetTeleportOffset?: [number, number, number];
    teleportsOnProjectileHit?: boolean;
}

export class SetTeleport extends BehaviorEntityComponentBuilder<TeleportData, "minecraft:teleport"> {
    /**
     * 
     * @param {TeleportData} params Parametros del componente.
     * @author HaJuegos - 29-09-2026
     * @constructor
     * @public
     */
    public constructor (params: TeleportData) {
        super("minecraft:teleport", params);
    }
}