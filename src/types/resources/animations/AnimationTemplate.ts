import { MoLangValue } from "../../MoLang";
import { ParticleEffectParams, SoundEffectParams } from "../animControllers/AnimControllerTemplate";

export {
    FormatVersionListAnims,
    RPAnimationDefinition,
    RPAnimationOverride,
    RPNoExtraAnimations,

    RPAnimationsMap,
    AnimationParams,
};


/**
 * Lista de format versions permitidos en una lista de Animaciones.
 * @enum {string}
 * @author HaJuegos - 28-10-2026
 */
enum FormatVersionListAnims {
    MostRecent = "1.10.0",
    v1_8_0 = "1.8.0"
}

/**
 * Tipado generalizado para el valor de una entrada de timeline.
 * @author HaJuegos - 21-12-2026
 */
type TimelineValue = string | string[];

/**
 * Tipado generalizado para el valor de un mapa de tiempos por scripts de MoLang.
 * @author HaJuegos - 21-12-2026
 */
type TimelineParams = Record<string, TimelineValue>;

/**
 * Parametros principales para la definicion de animaciones en un resource pack.
 * @interface RPAnimationDefinition
 * @author HaJuegos - 28-10-2026
 */
interface RPAnimationDefinition {
    /**
     * (Opcional) Version del format version que tomaran las animaciones.
     * @type {?FormatVersionListAnims}
     */
    formatVersion?: FormatVersionListAnims;

    /**
     * Lista de animaciones a definir en concreto.
     * @type {readonly AnimationParams[]}
     */
    animations: readonly AnimationParams[];
}

/**
 * Tipado general auxiliar para prevenir la eliminacion o keys adiccionales que no estan permitidas en el tipado general de la plantilla base.
 * @template {readonly AnimationParams[]} T Animacion a considerar.
 * @author HaJuegos - 03-11-2026
 */
type RPNoExtraAnimations<T extends readonly AnimationParams[]> = {
    [I in keyof T]: {
        [P in keyof T[I]]: P extends keyof AnimationParams ? unknown : never;
    };
};

/**
 * Tipado general para mapear la lista de animaciones con sus parametros en concreto.
 * @template {readonly { idAnimation: string; }[]} T ID a seguir en concreto.
 * @author HaJuegos - 29-10-2026
 */
type RPAnimationsMap<T extends readonly { idAnimation: string; }[]> = {
    [A in T[number]as A['idAnimation']]: A;
};

/**
 * Tipado auxiliar general para los tipos de valores de cada seccion que se puede editar por ID de una animacion.
 * @author HaJuegos - 03-11-2026
 */
type RPAnimationSections = {
    bones: BoneAnimationParams[string];
    particleEffects: ParticleEffectsParams[string];
    soundEffects: SoundEffectsParams[string];
    timeline?: TimelineParams;
};

/**
 * Tipado auxiliar general para editar una animacion existente en la plantilla base.
 * @template A Animacion de la plantilla base a editar en cuestion.
 * @author HaJuegos - 03-11-2026
 */
type RPAnimationEdit<A> = {
    [P in Exclude<keyof AnimationParams, 'idAnimation'>]?: P extends keyof RPAnimationSections ? P extends keyof A
    ? {
        [K in keyof NonNullable<A[P]>]?: RPAnimationSections[P];
    } : never : AnimationParams[P];
};

/**
 * Tipado auxiliar general para agregar datos nuevos a una animacion existente en la plantilla base, ordenados por su ID.
 * @template {Record<string, { idAnimation: string; }>} TBase Mapa de animaciones de la plantilla base.
 * @author HaJuegos - 03-11-2026
 */
type RPAnimationDataAdd<TBase extends Record<string, { idAnimation: string; }>> = {
    [K in keyof TBase]?: {
        /**
         * (Opcional) Huesos nuevos a agregar a la animacion con este ID.
         * @type {?BoneAnimationParams}
         */
        bones?: BoneAnimationParams;

        /**
         * (Opcional) Particulas nuevas a agregar a la animacion con este ID.
         * @type {?ParticleEffectsParams}
         */
        particleEffects?: ParticleEffectsParams;

        /**
         * (Opcional) Sonidos nuevos a agregar a la animacion con este ID.
         * @type {?SoundEffectsParams}
         */
        soundEffects?: SoundEffectsParams;

        /**
         * (Opcional) Entradas de timeline nuevas a agregar a la animacion. 
         * @type {?TimelineParams}
         */
        timeline?: TimelineParams;
    };
} & {
    idAnimation?: never;
};

/**
 * Tipado auxiliar general para mostrar el mapeo para las edicions de los valores post-edicion.
 * @template A Tipados en concreto a considerar.
 * @author HaJuegos - 29-10-2026 
 */
type RPAnimationRemoverEdit<A> = true | {
    [P in Exclude<keyof A, 'idAnimation'>]?: A[P] extends readonly unknown[] ? true : A[P] extends object ? true |
    { [K in keyof A[P]]?: true | (A[P][K] extends readonly unknown[] ? never : A[P][K] extends object ? { [C in keyof A[P][K]]?: true } : never) } : true;
};

/**
 * Parametros principales para las definicion post-edicion de la plantilla base de la creacion de una lista de animaciones.
 * @template {Record<string, { idAnimation: string; }>} TBase Datos a considerar de la plantilla base.
 * @author HaJuegos - 29-10-2026
 */
type RPAnimationOverride<
    TBase extends Record<string, { idAnimation: string; }> = Record<string, AnimationParams>
> = {
    /**
     * Si se define, elimina todos los datos de la plantilla base dejando un archivo vacio.
     * @type {true}
     */
    clearAllData: true;

    /**
     * (Opcional) Lista de nuevas animaciones a agregar.
     * @type {?{readonly animations?: AnimationParams[];}}
     */
    add?: {
        readonly animations?: AnimationParams[];
    };
} | {
    /**
     * (Opcional) Si se define, elimina todos los datos de la plantilla base dejando un archivo vacio.
     * @type {?false | undefined}
     */
    clearAllData?: false | undefined;

    /**
     * (Opcional) Lista de modificaciones de la plantilla base a editar.
     * @type {?{[K in keyof TBase]?: RPAnimationEdit<TBase[K]>;}}
     */
    changeAnimations?: {
        [K in keyof TBase]?: RPAnimationEdit<TBase[K]>;
    };

    /**
     * (Opcional) Lista de parametros y datos en concreto o especificos a eliminar de la plantilla base.
     * @type {?{[K in keyof TBase]?: RPAnimationRemoverEdit<TBase[K]>;}}
     */
    remove?: {
        [K in keyof TBase]?: RPAnimationRemoverEdit<TBase[K]>;
    };

    /**
     * (Opcional) Lista de parametros y datos en concreto o especificos a añadir en la plantilla base sin modificarlo enteramente. O sino tambien, meter completamente datos nuevos.
     * @type {?{readonly animations?: (AnimationParams | RPAnimationDataAdd<TBase>)[];}}
     */
    add?: {
        readonly animations?: (AnimationParams | RPAnimationDataAdd<TBase>)[];
    };
};



/**
 * Parametros principales para la creacion de una nueva animacion en un archivo de animaciones.
 * @interface AnimationParams
 * @author HaJuegos - 29-10-2026
 */
interface AnimationParams {
    /**
     * ID de la animacion en concreto a crear.
     * @type {string}
     */
    idAnimation: string;

    /**
     * (Opcional) Si se establece, esta animacion debe repetirse cada vez que esta termina o desea mantenerse congelado al final?
     * @type {?boolean}
     */
    loop?: boolean | "hold_on_last_frame";

    /**
     * (Opcional) Se establece la duracion de la animacion en segundos.
     * @type {?number}
     */
    animationLength?: number;

    /**
     * (Opcional) Codigos en MoLang para la constante actualizacion de la animacion con un numero float.
     * @type {?(string | MoLangValue)}
     */
    animTimeUpdate?: string | MoLangValue;

    /**
     * (Opcional) Codigos en MoLang para la constante actualizacion de la animacion con un numero float.
     * @type {?(string | MoLangValue)}
     */
    blendWeight?: string | MoLangValue;

    /**
     * (Opcional) Codigos en MoLang para la constante actualizacion de la animacion con un numero float.
     * @type {?(string | MoLangValue)}
     */
    loopDelay?: string | MoLangValue;

    /**
     * (Opcional) Si se establece, todas las animaciones previas y en ejecucion, se cancelan para ejecutar esta misma animacion.
     * @type {?boolean}
     */
    overridePreviousAnimation?: boolean;

    /**
     * (Opcional) Codigos en MoLang para la constante actualizacion de la animacion con un numero float.
     * @type {?(string | MoLangValue)}
     */
    startDelay?: string | MoLangValue;

    /**
     * (Opcional) Lista de definiciones de huesos que seran afectados por la animacion.
     * @type {?BoneAnimationParams}
     */
    bones?: BoneAnimationParams;

    /**
     * (Opcional) Lista de particulas a ejecutar en la animacion.
     * @type {?ParticleEffectsParams}
     */
    particleEffects?: ParticleEffectsParams;

    /**
     * (Opcional) Lista de sonidos a ejecutar en la animacion.
     * @type {?SoundEffectsParams}
     */
    soundEffects?: SoundEffectsParams;
}

/**
 * Tipado general auxiliar para definir un tipo de Vector.
 * @author HaJuegos - 29-10-2026
 */
type VectorType = number | string | MoLangValue;

/**
 * Tipado general auxiliar para hacer el arrya clasico de 3 dimensiones.
 * @author HaJuegos - 29-10-2026
 */
type Vector3Tuple = [VectorType, VectorType, VectorType];

/**
 * Tipado general auxiliar que representa un objecto de un solo eje o multiples ejes mapeados.
 * @author HaJuegos - 29-10-2026
 */
type AxisRecord = Partial<Record<'x' | 'y' | 'z' | string, VectorType>>;

/**
 * Tipado general auxiliar para definir un tipo de Vector3 por animacion.
 * @author HaJuegos - 29-10-2026
 */
type Vector3Animation = Vector3Tuple | AxisRecord[];

/**
 * Tipado general auxiliar para la creacion de un keyframe avanzado en una animacion en concreto.
 * @interface KeyFrameDetails
 * @author HaJuegos - 29-10-2026
 */
interface KeyFrameDetails {
    pre?: Vector3Animation;
    post?: Vector3Animation;
    lerpMode?: "catmullrom" | "linear";
};

/**
 * Tipado general auxiliar para la definicio definitiva de un keyframe de animacion.
 * @author HaJuegos - 29-10-2026
 */
type AnimationChannel = Vector3Animation | MoLangValue | Record<string, Vector3Animation | KeyFrameDetails | MoLangValue>;

/**
 * Parametros principales para la asignacion de un keyframe a un hueso en concreto de la animacion.
 * @interface BoneAnimationParams
 * @author HaJuegos - 29-10-2026
 */
interface BoneAnimationParams {
    [key: string]: {
        /**
         * (Opcional) Keyframes a mover en la animacion.
         * @type {?AnimationChannel}
         */
        position?: AnimationChannel;

        /**
         * (Opcional) Keyframes a rotar en la animacion.
         * @type {?AnimationChannel}
         */
        rotation?: AnimationChannel;

        /**
         * (Opcional) Keyframes a escalar en la animacion.
         * @type {?AnimationChannel}
         */
        scale?: AnimationChannel;

        /**
         * (Opcional) Keyframes relativos o pegados con un hueso en la animacion.
         * @type {?{ rotation?: string | boolean | object | MoLangValue;}}
         */
        relativeTo?: {
            rotation?: string | boolean | object | MoLangValue;
        };
    };
}

/**
 * Parametros para definir una lista de particulas a ejecutar en la animacion en concreto.
 * @interface ParticleEffectsParams
 * @author HaJuegos - 29-10-2026
 */
interface ParticleEffectsParams {
    [key: string]: ParticleEffectParams | ParticleEffectParams[];
}

/**
 * Parametros para definir una lista de sonidos a ejecutar en la animacion en concreto.
 * @interface SoundEffectsParams
 * @author HaJuegos - 29-10-2026
 */
interface SoundEffectsParams {
    [key: string]: SoundEffectParams | SoundEffectParams[];
}