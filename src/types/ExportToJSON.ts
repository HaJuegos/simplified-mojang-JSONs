export type {
    ExportToJsonIssueParams,
    ExportToJsonParams,
    ExportToJsonResultParams,
    BuildTemplateParams,
};

/**
 * Parametros generales para la asignacion de un proyecto a exportar.
 * @interface ExportToJsonParams
 * @author HaJuegos - 08-12-2026
 */
interface ExportToJsonParams {
    /**
     * (Opcional) Directorio general a considerar. Por defecto siempre es el root central.
     * @type {?string}
     */
    inputDir?: string;

    /**
     * (Opcional) Directorio final general donde se exporta los JSON finales. Por defecto siempre sera exports.
     * @type {?string}
     */
    outDir?: string;

    /**
     * (Opcional) Directorio general a considerar. Por defecto siempre es el root central.
     * @type {?string}
     */
    projectRoot?: string;

    /**
     * (Opcional) Directorio donde esta el tsconfig del proyecto general. Por defecto siempre es el root central. 
     * @type {?string}
     */
    tsConfigPath?: string;

    /**
     * (Opcional) Si se habilita, los archivos se revisaran para que no haya errores. Por defecto si lo revisara.
     * @type {?boolean}
     */
    typeCheck?: boolean;
}

/**
 * Parametros generales para la salida de errores de una compilacion.
 * @interface ExportToJsonIssueParams
 * @author HaJuegos - 08-12-2026
 */
interface ExportToJsonIssueParams {
    /**
     * Ruta del archivo en concreto.
     * @type {string}
     */
    file: string;

    /**
     * Mensaje del error en concreto.
     * @type {string}
     */
    msg: string;
}

/**
 * Parametros generales para los resultados finales a la revision de un proyecto general.
 * @interface ExportToJsonResultParams
 * @author HaJuegos - 08-12-2026
 */
interface ExportToJsonResultParams {
    /**
     * Total de archivos revisados.
     * @type {number}
     */
    checked: number;

    /**
     * Total de archivos exportados.
     * @type {number}
     */
    exported: number;

    /**
     * Total de archivos fallidos no exportados.
     * @type {number}
     */
    fails: number;

    /**
     * Lista de archivos JSONs exportados finales.
     * @type {string[]}
     */
    outputs: string[];

    /**
     * Salida de errores exportados finales.
     * @type {ExportToJsonIssueParams[]}
     */
    errors: ExportToJsonIssueParams[];

    /**
     * Salida de advertencias de exportaciones finales.
     * @type {ExportToJsonIssueParams[]}
     */
    warns: ExportToJsonIssueParams[];
}

/**
 * Parametros esperados de un archivo estructurado como plantilla valida.
 * @interface BuildTemplateParams
 * @author HaJuegos - 08-12-2026
 */
interface BuildTemplateParams {
    finalBuild(): string;
}