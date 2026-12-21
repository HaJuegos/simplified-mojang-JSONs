import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface ClimbableData extends BPComponent {
    canClimb: boolean;
    canHoldPositionWhileSneaking?: boolean;
}

export class SetClimbable extends BehaviorBlockComponentBuilder<ClimbableData, "minecraft:climbable"> {
    /**
     * 
     * @param {ClimbableData} params Parametros del componente.
     * @author HaJuegos - 20-12-2026
     * @constructor
     * @public
     */
    public constructor (params: ClimbableData) {
        super("minecraft:climbable", params);
    }
}