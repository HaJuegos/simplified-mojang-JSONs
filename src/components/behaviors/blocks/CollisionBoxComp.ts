import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

type Vector3 = [number, number, number];

interface CollisionBoxData {
    min?: Vector3;
    max?: Vector3;
}

type CollisionBoxTypes = | boolean | CollisionBoxData[] | "minecraft:empty" | "minecraft:unit_cube" | (string & {});

export class SetCollisionBox extends BehaviorBlockComponentBuilder<CollisionBoxTypes, "minecraft:collision_box"> {
    /**
     * 
     * @param {CollisionBoxTypes} params Parametros del componente.
     * @author HaJuegos - 19-10-2026
     * @constructor
     * @public
     */
    public constructor (params: CollisionBoxTypes) {
        super("minecraft:collision_box", params);
    }
}