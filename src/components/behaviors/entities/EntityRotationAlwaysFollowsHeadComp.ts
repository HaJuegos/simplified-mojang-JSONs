import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface EntityRotationAlwaysFollowsHeadData extends BPComponent {

}

export class SetEntityRotationAlwaysFollowsHead extends BehaviorEntityComponentBuilder<EntityRotationAlwaysFollowsHeadData, "minecraft:entity_rotation_always_follows_head"> {
    /**
     * 
     * @author HaJuegos - 20-12-2026
     * @constructor
     * @public
     */
    public constructor () {
        super("minecraft:entity_rotation_always_follows_head");
    }
}