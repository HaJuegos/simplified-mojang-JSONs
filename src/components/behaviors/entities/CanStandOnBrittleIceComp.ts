import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface CanStandOnBrittleIceData extends BPComponent { }

export class SetCanStandOnBrittleIce extends BehaviorEntityComponentBuilder<CanStandOnBrittleIceData, "minecraft:can_stand_on_brittle_ice"> {
    /**
     * 
     * @author HaJuegos - 09-12-2026
     * @constructor
     * @public
     */
    public constructor () {
        super("minecraft:can_stand_on_brittle_ice");
    }
}