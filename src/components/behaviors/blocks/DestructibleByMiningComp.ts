import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface DestructibleByMiningParams extends BPComponent {
    secondsToDestroy?: number;
    itemSpecificSpeeds?: ItemsDataSpeedParams[];
}

interface ItemsDataSpeedParams {
    item: string | MinecraftEntityTypes;
    destroySpeed: number;
}

type DestructibleByMiningData = DestructibleByMiningParams | boolean;

export class SetDestructibleByMining extends BehaviorBlockComponentBuilder<DestructibleByMiningData, "minecraft:destructible_by_mining"> {
    /**
     * 
     * @param {DestructibleByMiningData} params Parametros del componente.
     * @author HaJuegos - 19-10-2026
     * @constructor
     * @public
     */
    public constructor (params: DestructibleByMiningData) {
        super("minecraft:destructible_by_mining", params);
    }
}