import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface UsesLegacyAmbientSoundsData extends BPComponent {

}

export class SetUsesLegacyAmbientSounds extends BehaviorEntityComponentBuilder<UsesLegacyAmbientSoundsData, "minecraft:uses_legacy_ambient_sounds"> {
    /**
     * 
     * @author HaJuegos - 20-12-2026
     * @constructor
     * @public
     */
    public constructor () {
        super("minecraft:uses_legacy_ambient_sounds");
    }
}