import { resolve } from "node:path";

import { ExportToJsonManager } from "../exporttojson";

/**
 * Parametros esperables del comando ejecutado en la terminal.
 * @interface CmdArgsParams
 * @author HaJuegos - 08-12-2026
 */
interface CmdArgsParams {
    /**
     * (Opcional) Directorio general a considerar. Por defecto siempre es el root central.
     * @type {?string}
     */
    input?: string;

    /**
     * (Opcional) Directorio final general donde se exporta los JSON finales. Por defecto siempre sera exports.
     * @type {?string}
     */
    output?: string;

    /**
     * (Opcional) Directorio general a considerar. Por defecto siempre es el root central.
     * @type {?string}
     */
    projectRoot?: string;

    /**
     * (Opcional) Directorio donde esta el tsconfig del proyecto general. Por defecto siempre es el root central.
     * @type {?string}
     */
    tsconfig?: string;

    /**
     * (Opcional) Si se habilita, los archivos se revisaran para que no haya errores. Por defecto si lo revisara.
     * @type {boolean}
     */
    typecheck: boolean;


    /**
     * (Opcional) Si se habilita, los archivos NO se revisaran para que no haya errores. Por defecto si lo revisara.
     * @type {boolean}
     */
    noTypecheck: boolean;

    /**
     * (Opcional) Si se habilita, los archivos se revisaran para que no haya errores. Por defecto si lo revisara.
     * @type {boolean}
     */
    help: boolean;
}

/**
 * Clase principal encargada de la logica de los comandos de exportacion JSON.
 * @class ExportJsonConsoleManager
 * @author HaJuegos - 08-12-2026
 * @export
 */
export class ExportJsonConsoleManager {
    private constructor () { }

    /**
     * Metodo privado estatico que lee los argumentos asignados al comando en concreto.
     * @param {string[]} argv Argumentos puestos. 
     * @param {string} flag Valores -- a considerar si se pusieron o no.
     * @returns {(string | undefined)} Devuelve el comando formateado.
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     */
    private static readArg(argv: string[], flag: string): string | undefined {
        const index = argv.indexOf(flag);

        if (index == -1) return undefined;

        const value = argv[index + 1];

        if (!value || value.startsWith("--")) {
            throw new Error(`Falta valor para ${flag}`);
        }

        return value;
    }

    /**
     * Metodo privado estatico que formatea los argumentos asignados al comando en concreto.
     * @param {string[]} argv Argumentos puestos a considerar. 
     * @returns {CmdArgsParams} Devuelve los argumetos en formato legible en codigo.
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     */
    private static parseArgs(argv: string[]): CmdArgsParams {
        const has = (flag: string) => argv.includes(flag);
        const input = this.readArg(argv, "--input");
        const output = this.readArg(argv, "--output");
        const projectRoot = this.readArg(argv, "--project-root");
        const tsconfig = this.readArg(argv, "--tsconfig");

        return {
            ...(input !== undefined && { input }),
            ...(output !== undefined && { output }),
            ...(projectRoot !== undefined && { projectRoot }),
            ...(tsconfig !== undefined && { tsconfig }),
            typecheck: has("--typecheck"),
            noTypecheck: has("--no-typecheck"),
            help: has("--help") || has("-h")
        };
    }

    /**
     * Metodo privado estatico que contiene el mensaje de help cuando se necesita.
     * @returns {void}
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     */
    private static helpMsg(): void {
        console.log(`
            smj-export-json - Exporta templates de la API a JSONs
            
            Uso: export-json [opciones]
            
            Opciones:
                --input <dir>         Carpeta de entrada (default: test)
                --output <dir>        Carpeta de salida (default: export)
                --project-root <dir>  Raiz del proyecto (default: cwd)
                --tsconfig <file>     Ruta a tsconfig.json (default: <project-root>/tsconfig.json)
                --typecheck           Fuerza validacion TypeScript
                --no-typecheck        Omite validacion TypeScript
                -h, --help            Muestra esta ayuda
            `);
    }

    /**
     * Metodo publico principal encarga de la logica cuando se ejecuta el comando y sus parametros principales.
     * @returns {Promise<void>} 
     * @author HaJuegos - 08-12-2026
     * @public
     * @static
     * @async
     */
    public static async mainLogic(): Promise<void> {
        try {
            const args = this.parseArgs(process.argv.slice(2));

            if (args.help) {
                this.helpMsg();
                return;
            }

            if (args.typecheck && args.noTypecheck) {
                throw new Error("No puedes usar --typecheck y --no-typecheck al mismo tiempo.");
            }

            const projectRoot = resolve(args.projectRoot ?? process.cwd());

            const result = await ExportToJsonManager.exportTemplatesToJson({
                projectRoot,
                ...(args.input !== undefined && { inputDir: args.input }),
                ...(args.output !== undefined && { outDir: args.output }),
                ...(args.tsconfig !== undefined && { tsConfigPath: args.tsconfig }),
                ...(args.noTypecheck ? { typeCheck: false } : args.typecheck ? { typeCheck: true } : {})
            });

            console.log(`[smj-export-json] scanned=${result.checked} exported=${result.exported} failed=${result.fails} warnings=${result.warns.length}`);

            for (const output of result.outputs) {
                console.log(`  + ${output}`);
            }

            for (const warning of result.warns) {
                console.warn(`  ~ ${warning.file}: ${warning.msg}`);
            }

            for (const error of result.errors) {
                console.error(`  ! ${error.file}: ${error.msg}`);
            }

            if (result.fails > 0) {
                process.exitCode = 1;
            }
        } catch (error) {
            console.error("[smj-export-json] Error fatal:", error instanceof Error ? error.message : String(error));
            process.exitCode = 1;
        }
    }
}

ExportJsonConsoleManager.mainLogic();