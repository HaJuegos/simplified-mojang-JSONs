import { MinecraftBlockTypes } from "@minecraft/vanilla-data";
import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";
import { BlockTagsTypes, EntityFilter } from "../../../types/EntityFilters";

interface TrailData extends BPComponent {
    blockType?: string;
    shape?: "circle";
    extent?: number;
    offset?: [number, number, number];
    placeOnlyOnBlockPositionChange?: boolean;
    spawnFilter?: EntityFilter | EntityFilter[];
    spawnOffset?: [number, number, number];
    placementFilter?: EntityFilter;
    placementChecks?: "standard";
    placementConditions?: PlacementConditionsParams[];
}

interface PlacementConditionsParams {
    yOffset: number;
    blockTypes: (string | MinecraftBlockTypes | BlockTagsTypes)[];
}

export class SetTrail extends BehaviorEntityComponentBuilder<TrailData, "minecraft:trail"> {
    /**
     * 
     * @param {TrailData} params Parametros del componente.
     * @author HaJuegos - 29-09-2026
     * @constructor
     * @public
     */
    public constructor (params: TrailData) {
        super("minecraft:trail", params);
    }
}