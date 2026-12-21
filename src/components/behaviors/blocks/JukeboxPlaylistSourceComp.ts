import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface JukeboxPlaylistSourceData extends BPComponent {

}

export class SetJukeboxPlaylistSource extends BehaviorBlockComponentBuilder<JukeboxPlaylistSourceData, "minecraft:jukebox_playlist_source"> {
    /**
     * 
     * @author HaJuegos - 20-12-2026
     * @constructor
     * @public
     */
    public constructor () {
        super("minecraft:jukebox_playlist_source");
    }
}