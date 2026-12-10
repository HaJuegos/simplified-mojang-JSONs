import { MinecraftBlockTypes } from "@minecraft/vanilla-data";
import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";
import { BlockTagsTypes, EntityFilter, EntityFiltersTarget } from "../../../types/EntityFilters";

interface BehaviorPlaceBlockData extends BPComponent {
    priority: number;
    affectedByGriefingRule?: boolean;
    canPlace?: EntityFilter | EntityFilter[];
    chance?: number;
    onPlace?: string | EntityFiltersTarget;
    placeableCarriedBlocks?: (string | MinecraftBlockTypes | BlockTagsTypes)[];
    randomlyPlaceableBlocks?: (string | MinecraftBlockTypes | RandomPlaceBlockTypes)[];
    xzRange?: number | {
        min: number;
        max: number;
    };
    yRange?: number | {
        min: number;
        max: number;
    };
}

interface RandomPlaceBlockTypes {
    filter: EntityFilter | EntityFilter[];
    block?: (string | MinecraftBlockTypes | BlockTagsTypes);
    weight?: number;
}

export class SetBehaviorPlaceBlock extends BehaviorEntityComponentBuilder<BehaviorPlaceBlockData, "minecraft:behavior.place_block"> {
    /**
     * 
     * @param {BehaviorPlaceBlockData} params Parametros del componente.
     * @author HaJuegos - 24-09-2026
     * @constructor
     * @public
     */
    public constructor (params: BehaviorPlaceBlockData) {
        super("minecraft:behavior.place_block", params);
    }
}