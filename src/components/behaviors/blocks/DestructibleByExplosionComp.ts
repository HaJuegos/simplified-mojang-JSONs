import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface DestructibleByExplosionParams extends BPComponent {
    explosionResistance?: number;
}

type DestructibleByExplosionData = DestructibleByExplosionParams | boolean;

export class SetDestructibleByExplosion extends BehaviorBlockComponentBuilder<DestructibleByExplosionData, "minecraft:destructible_by_explosion"> {
    /**
     * 
     * @param {DestructibleByExplosionData} params Parametros del componente.
     * @author HaJuegos - 19-10-2026
     * @constructor
     * @public
     */
    public constructor (params: DestructibleByExplosionData) {
        super("minecraft:destructible_by_explosion", params);
    }
}