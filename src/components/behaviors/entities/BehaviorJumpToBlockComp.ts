import { MinecraftBlockTypes, MinecraftItemTypes } from "@minecraft/vanilla-data";
import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";
import { MoLangValue } from "../../../types/MoLang";
import { TargetItemsTypes } from "../../../types/EntityFilters";

interface BehaviorJumpToBlockData extends BPComponent {
    priority: number;
    cooldownRange?: [number, number] | {
        min: number,
        max: number;
    };
    forbiddenBlocks?: (string | MinecraftBlockTypes | TargetItemsTypes)[];
    maxVelocity?: number;
    minimumDistance?: number;
    minimumPathLength?: number;
    preferredBlocks?: (string | MinecraftBlockTypes | TargetItemsTypes)[];
    preferredBlocksChance?: number;
    scaleFactor?: number;
    searchHeight?: number;
    searchWidth?: number;
}

export class SetBehaviorJumpToBlock extends BehaviorEntityComponentBuilder<BehaviorJumpToBlockData, "minecraft:behavior.jump_to_block"> {
    /**
     * 
     * @param {BehaviorJumpToBlockData} params Parametros del componente.
     * @author HaJuegos - 24-09-2026
     * @constructor
     * @public
     */
    public constructor (params: BehaviorJumpToBlockData) {
        super("minecraft:behavior.jump_to_block", params);
    }
}