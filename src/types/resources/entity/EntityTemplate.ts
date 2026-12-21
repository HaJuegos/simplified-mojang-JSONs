import { MoLang } from "../../../utils/MoLang";
import { MoLangValue } from "../../MoLang";
import { GeometryVanillaKeys, GeometryVanillaValues, MaterialVanillaKeys, MaterialVanillaValues, ScriptsParamsAnim, SpawnEggColorIndexParams } from "../attachables/AttachableTemplate";

export {
    RPEntityClientDefinition,
    RPEntityClientOverride,

    FormatVersionListEntities,
    EntityClientParams,
    RPNoExtraEntity,
};

/**
 * Lista de versiones permitidas para el format version de un client entity.
 * @enum {string}
 * @author HaJuegos - 30-10-2026
 */
enum FormatVersionListEntities {
    MostRecent = "1.26.0",
    MostStable = "1.10.0",
    V1_17_10 = "1.17.10",
    V1_16_0 = "1.16.0",
    V1_12_0 = "1.12.0",
    V1_8_0 = "1.8.0",
    V1_2_6 = "1.2.6",
}

/**
 * Parametros principales para la definicion de la plantilla base de un client entity.
 * @interface RPEntityClientDefinition
 * @template {string} TParams Definiciones de las animaciones base de la plantilla.
 * @author HaJuegos - 30-10-2026 
 */
interface RPEntityClientDefinition<
    TParams extends string = string
> {
    /**
     * (Opcional) Version que tomara el format version en concreto. Por defecto siempre es "1.10.0".
     * @type {?FormatVersionListEntities}
     */
    formatVersion?: FormatVersionListEntities;

    /**
     * ID de la entidad en concreto a considerar.
     * @type {string}
     */
    idEntity: string;

    /**
     * Lista de parametros a asignar a la entidad.
     * @type {EntityClientParams<TParams>}
     */
    params: EntityClientParams<TParams>;
}

/**
 * Tipado auxiliar general recursivo que muestra los objects de un array en un string para eliminarlo correctamente. 
 * @template E Dato generico a considerar.
 * @author HaJuegos - 29-10-2026
 */
type RemoveArrayItem<E> = E extends string | number ? E : E extends object ? keyof E : never;

/**
 * Tipado auxiliar general recursivo que define como se puede eliminar un valor de la plantilla base en post-edicion.
 * @template V Tipo de valor de la plantilla base a considerar. 
 * @author HaJuegos - 30-10-2026
 */
type RemoveValue<V> = V extends readonly (infer E)[] ? true | RemoveArrayItem<E>[] : V extends object ? true | { [K in keyof V]?: RemoveValue<NonNullable<V[K]>> } : true;

/**
 * Tipado auxiliar general para definir qeu datos de la plantilla base se pueden eliminar en el parametro remove de post-edicion.
 * @template A Datos a considerar de los keys en concreto. 
 * @author HaJuegos - 30-10-2026
 */
type RemoverEdit<A> = true | {
    [P in keyof A]?: RemoveValue<NonNullable<A[P]>>;
};

/**
 * Tipado auxiliar general que bloquea los keys que no existan en la plantilla base.
 * @template T Definicion de las plantillas base.
 * @author HaJuegos - 03-11-2026
 */
type RPNoExtraEntity<T> = {
    [P in keyof T]: P extends keyof EntityClientParams ? P extends 'scripts' ? {
        [S in keyof T[P]]: S extends keyof ScriptsParamsAnimEntity ? unknown : never;
    } : unknown : never;
};

/**
 * Tipado general auxiliar general para editar solo los datos que ya existen en la plantilla base.
 * @template {EntityClientParams} TBase La plantilla base definida a considerar.
 * @author HaJuegos - 03-11-2026
 */
type RPEntityClientChange<TBase extends EntityClientParams> = {
    [K in keyof EntityClientParams as K extends keyof TBase ? K : never]?: NonNullable<EntityClientParams[K]> extends readonly unknown[] ? EntityClientParams[K] : K extends 'spawnEgg' ? SpawnEggColorIndexParams : K extends 'scripts' ? {
        [P in keyof ScriptsParamsAnimEntity as P extends keyof NonNullable<TBase['scripts']> ? P : never]?: ScriptsParamsAnimEntity[P];
    } : NonNullable<EntityClientParams[K]> extends object ? {
        [P in keyof NonNullable<TBase[K & keyof TBase]>]?: NonNullable<EntityClientParams[K]>[keyof NonNullable<EntityClientParams[K]>];
    } : EntityClientParams[K];
};

/**
 * Parametros para la definicion o ediciones post-edicion de la plantilla base de un client entity.
 * @template {EntityClientParams} TBase Definiciones de la plantilla base a considerar.
 * @author HaJuegos - 30-10-2026
 */
type RPEntityClientOverride<
    TBase extends EntityClientParams = EntityClientParams
> = {
    /**
     * Si se establece, se limpia por completo la plantilla base definida.
     * @type {true}
     */
    clearAllData: true;

    /**
     * (Opcional) Establece a la entidad una version del format version a modificar.
     * @type {?FormatVersionListEntities}
     */
    setFormatVersion?: FormatVersionListEntities;

    /**
     * (Opcional) Datos adiccionales que se integran a la plantilla base sin modificarla.
     * @type {?EntityClientParams}
     * @readonly
     */
    readonly add?: EntityClientParams;
} | {
    /**
     * (Opcional) Si se establece, se limpia por completo la plantilla base definida.
     * @type {true}
     */
    clearAllData?: false | undefined;

    /**
     * (Opcional) Establece a la entidad una version del format version a modificar.
     * @type {?FormatVersionListEntities}
     */
    setFormatVersion?: FormatVersionListEntities;

    /**
     * (Opcional) Valores a modificar de la plantilla base definida.
     * @type {?Partial<TBase>}
     */
    changeEntity?: RPEntityClientChange<TBase>;

    /**
     * (Opcional) Valores a eliminar por separado o completo de la plantilla base definida.
     * @type {?RemoverEdit<TBase>}
     */
    remove?: RemoverEdit<TBase>;

    /**
     * (Opcional) Datos adiccionales que se integran a la plantilla base sin modificarla.
     * @type {?EntityClientParams}
     * @readonly
     */
    readonly add?: Partial<EntityClientParams>;
};

/**
 * Tipado general para asignar una lista de render controllers ya sea por un array o con condiciones.
 * @author HaJuegos - 30-10-2026
 */
type RenderControllerTypes = string | {
    [key: string]: string | MoLang;
};

/**
 * Parametros para la creacion de un nuevo Client Entity.
 * @interface EntityClientParams
 * @template {string} TAnimations Lista de animaciones a considerar.
 * @author HaJuegos - 30-10-2026
 */
interface EntityClientParams<
    TAnimations extends string = string
> {
    /**
     * (Opcional) Version del engine previa a considerar. Por compatibilidad a datos previos o versiones antiguas.
     * @type {?FormatVersionListEntities}
     */
    minEngineVersion?: FormatVersionListEntities;

    /**
     * Lista de geometrias en concreto que tiene la entidad.
     * @type {Partial<Record<GeometryVanillaKeys, GeometryVanillaValues>>}
     */
    geometry: Partial<Record<GeometryVanillaKeys, GeometryVanillaValues>>;

    /**
     * (Opcional) Si se define, mantendra expuesto los huesos del modelo para las consulas Molang.
     * @remarks Por defecto, esto no es asi por optimizaciones y esta mas orientado a scripts a tiempo real. Y no como en animaciones que eso no necesario.
     * @type {?string}
     */
    queryableGeometry?: string;

    /**
     * Lista de materiales en concreto que tiene la entidad.
     * @type {Partial<Record<MaterialVanillaKeys, MaterialVanillaValues>>}
     */
    materials: Partial<Record<MaterialVanillaKeys, MaterialVanillaValues>>;

    /**
     * Lista de texturas en concreto que tiene la entidad.
     * @type {Partial<Record<MaterialVanillaKeys, string>>}
     */
    textures: Partial<Record<MaterialVanillaKeys, string>>;

    /**
     * (Opcional) Lista de controladores de render que tiene la entidad.
     * @type {string[]}
     */
    renderControllers: RenderControllerTypes[];

    /**
     * (Opcional) Parametros pre-spawn de la entidad para ajustar animaciones a ejecutar.
     * @type {?ScriptsParamsAnim<TAnimations>}
     */
    scripts?: ScriptsParamsAnimEntity<TAnimations>;

    /**
     * (Opcional) Lista de animaciones que tiene la entidad.
     * @type {?Record<TAnimations, string>}
     */
    animations?: Record<TAnimations, string>;

    /**
    * (Opcional) Si se establece, attachables funcionaran en esta entidad.
    * @type {?boolean}
    */
    enableAttachables?: boolean;

    /**
     * (Opcional) Lista de particulas que tiene la entidad.
     * @type {?Record<string, string>}
     */
    particleEffects?: Record<string, string>;

    /**
     * (Opcional) Lista de particulas que tiene la entidad.
     * @type {?Record<string, string>}
     */
    particleEmitters?: Record<string, string>;

    /**
     * (Opcional) Lista de sonidos que tiene la entidad.
     * @type {?string[]}
     */
    soundEffects?: Record<string, string>;

    /**
     * (Opcional) Parametros adiccionales para el generador de la entidad con sus respectivos colores generados a base de una plantilla, o sino, una textura custom.
     * @type {?SpawnEggColorIndexParams}
     */
    spawnEgg?: SpawnEggColorIndexParams;

    /**
     * (Opcional) Si se establece, el objecto que tenga portado la entidad, no le vera afectada la luz ambiental o dinamica.
     * @type {?boolean}
     */
    heldItemIgnoresLighting?: boolean;

    /**
     * (Opcional) Escala numerica del item que esta sujetando la entidad en cuestion.
     * @type {?number}
     */
    heldItemScale?: number;

    /**
     * (Opcional) Si se establece, la entidad no podra mostrar equipamentos que lleve, aun asi tenga la opcion de enableAttachables activo. 
     * @type {?boolean}
     */
    hideArmor?: boolean;
}

/**
 * Parametros para la definicion de nuevos scripts animados en una Client Entity.
 * @interface ScriptsParamsAnimEntity
 * @template {string} TAnimations Lista de animaciones a considerar.
 * @extends {ScriptsParamsAnim<TAnimations>}
 * @author HaJuegos - 30-10-2026
 */
interface ScriptsParamsAnimEntity<
    TAnimations extends string = string
> extends ScriptsParamsAnim<TAnimations> {
    /**
     * (Opcional) Lista de variables que tiene la entidad en cuestion. Por defecto, todas son pubicas para el motor del juego.
     * @type {?{ [key: `variable.${string}`]: "public"; }}
     */
    variables?: {
        [key: `variable.${string}`]: "public";
    };

    /**
     * (Opcional) Escalado de la entidad por su coordenada x.
     * @type {?(string | MoLangValue | number)}
     */
    scaleX?: string | MoLangValue | number;

    /**
     * (Opcional) Escalado de la entidad por su coordenada y.
     * @type {?(string | MoLangValue | number)}
     */
    scaleY?: string | MoLangValue | number;

    /**
     * (Opcional) Escalado de la entidad por su coordenada z.
     * @type {?(string | MoLangValue | number)}
     */
    scaleZ?: string | MoLangValue | number;

    /**
     * (Opcional) Si se establece, la entidad ya no renderiza los objectos que tenga en la mano.
     * @type {?boolean}
     */
    hideHeldItems?: boolean | string | MoLangValue;

    /**
     * (Opcional) Si se establece, las animaciones y efectos que no se esten renderizando, se ejecutaran igualmente fuera de pantalla.
     * @type {?boolean}
     */
    shouldUpdateBonesAndEffectsOffscreen?: boolean | string | MoLangValue;

    /**
     * (Opcional) Si se establece, las animaciones que no se esten renderizando, se ejecutaran igualmente fuera de pantalla.
     * @type {?boolean}
     */
    shouldUpdateEffectsOffscreen?: boolean | string | MoLangValue;
}