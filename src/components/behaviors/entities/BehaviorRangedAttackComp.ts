import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface BehaviorRangedAttackData extends BPComponent {
    priority?: number;
    speedMultiplier?: number;
    attackInterval?: {
        min?: number;
        max: number;
    };
    attackRange?: {
        min?: number;
        max: number;
    },
    inRangeMovementMode?: "follow_target" | "hold_position";
    burstInterval?: number;
    burstShots?: number;
    chargeChargedTrigger?: number;
    chargeShootTrigger?: number;
    rangedFov?: number;
    setPersistent?: boolean;
    swing?: boolean;
    targetInSightTime?: number;
    xMaxRotation?: number;
    yMaxHeadRotation?: number;
}

export class SetBehaviorRangedAttack extends BehaviorEntityComponentBuilder<BehaviorRangedAttackData, "minecraft:behavior.ranged_attack"> {
    /**
     * 
     * @param {BehaviorRangedAttackData} params Parametros del componente.
     * @author HaJuegos - 24-09-2026
     * @constructor
     * @public
     */
    public constructor (params: BehaviorRangedAttackData) {
        super("minecraft:behavior.ranged_attack", params);
    }
}