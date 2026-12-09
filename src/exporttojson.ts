import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { BuildTemplateParams, ExportToJsonParams, ExportToJsonResultParams } from "./types/ExportToJSON";

/**
 * Tipado general para reconocer en principio la libreria TS requerida.
 * @author HaJuegos - 08-12-2026
 */
type TSModule = typeof import("typescript");

/**
 * Clase nueva principal encargada de la exportacion modular y transformativa de un nuevo archivo JSON a exportar en formato de template o nuevo archivo.
 * @class ExportToJsonManager
 * @author HaJuegos - 08-12-2026
 * @export
 */
export class ExportToJsonManager {
    /**
     * Marca de archivo temporal al momento de exportar un archivo.
     * @type {string}
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     */
    private static tempMark = ".__smj_export__";

    /**
     * (Opcional) Tipado general esperado de la libreria instalada.
     * @type {?Promise<TSModule | undefined>}
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     */
    private static tsModulePromise?: Promise<TSModule | undefined>;

    /**
     * Marca de agua generalizada en los archivos exportada al final.
     * @type {string[]}
     * @private
     * @static
     */
    private static watermark = [
        "// Este archivo fue generado automaticamente usando la API: https://github.com/HaJuegos/simplified-mojang-JSONs. Si tienes alguna duda, pregunta o reporte de bugs. Por favor, crea un issue en la pagina mencionada. Autor: HaJuegos",
        "// This file was automatically generated using the API: https://github.com/HaJuegos/simplified-mojang-JSONs. If you have any questions, concerns, or bug reports, please create an issue on the page mentioned above. Author: HaJuegos"
    ].join("\n");

    private constructor () { }

    /**
     * Metodo privado estatico auxiliar que carga el modulo de typescript requerido.
     * @returns {Promise<TSModule | undefined>} Devuelve el modulo instalado, en caso de estarlo sino sera undefined.
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     * @async
     */
    private static async loadTS(): Promise<TSModule | undefined> {
        this.tsModulePromise ??= (async () => {
            try {
                const mod = await import("typescript");

                return ((mod as any).default ?? mod) as TSModule;
            } catch {
                return undefined;
            }
        })();

        return this.tsModulePromise;
    }

    /**
     * Metodo privado estatico auxiliar que busca en las plantillas definidas si tiene un buildeable definido.
     * @param {unknown} val Archivos en concreto a buscar.
     * @returns {val is BuildTemplateParams} Devuelve la comprobacion correcta de si tiene un buildable definido.
     * @author HaJuegos - 08-12-2026 
     * @private
     * @static
     */
    private static isBuildTemplate(val: unknown): val is BuildTemplateParams {
        return typeof val === "object"
            && val !== null
            && "finalBuild" in val
            && typeof (val as { finalBuild?: unknown; }).finalBuild === "function";
    }

    /**
     * Metodo privado estatico que comprueba si el valor es un valor de tipo JSON en texto estatico.
     * @param {unknown} val Valor a comprobar.
     * @returns {(string | undefined)} Devuelve el string formateado correctamente o sino sera undefined.
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     */
    private static asJSONTxt(val: unknown): string | undefined {
        if (typeof val != "string") return undefined;

        try {
            const parsed: unknown = JSON.parse(val);

            return parsed !== null && typeof parsed === "object" && !Array.isArray(parsed) ? val : undefined;
        } catch {
            return undefined;
        }
    }

    /**
     * Metodo privado estatico que obtiene los metodos de buildeables de las plantillas escaneadas.
     * @param {unknown} val Valores de archivos obtenidos.
     * @returns {(string | undefined)} Devuelve el formato de textos convertidos.
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     */
    private static getBuildTemplate(val: unknown): string | undefined {
        if (this.isBuildTemplate(val)) {
            return val.finalBuild();
        }

        if (typeof val === "function" && val.length <= 1) {
            let result: unknown;

            try {
                result = (val as (over?: unknown) => unknown)();
            } catch {
                try {
                    result = (val as (over?: unknown) => unknown)({});
                } catch {
                    return undefined;
                }
            }

            return this.isBuildTemplate(result) ? result.finalBuild() : this.asJSONTxt(result);
        }

        return this.asJSONTxt(val);
    }

    /**
     * Metodo privado estatico que busca archivos templates validos permitidos en el root del proyecto.
     * @param {string} dir Directo a escanear en concreto.
     * @returns {Promise<string[]>} Devuelve la lista obtenida de las plantillas validas.
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     * @async
     */
    private static async findTemplatesFiles(dir: string): Promise<string[]> {
        const entries = await readdir(dir, { withFileTypes: true });
        const files: string[] = [];

        for (const entry of entries) {
            const fullPath = join(dir, entry.name);

            if (entry.isDirectory()) {
                files.push(...await this.findTemplatesFiles(fullPath));
                continue;
            }

            const isTs = [".ts", ".tsx"].includes(extname(entry.name));
            const ignored = entry.name.endsWith(".d.ts") || entry.name === "_root.ts" || entry.name === "index.ts" || entry.name.includes(this.tempMark);

            if (isTs && !ignored) {
                files.push(fullPath);
            }
        }

        return files.sort();
    }

    /**
     * Metodo privado estatico que envuelve sentencias de nivel superior que sean llamadas o instancias en consts exportadas temporalmente.
     * @param {string} source Codigo fuente a transformar.
     * @param {string} fileName Nombre del archivo al crear.
     * @returns {Promise<{ code: string, count: number; }>} Objecto con el codigo transformado y la cantidad de sentencias envueltas.
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     * @async
     */
    private static async captureLooseCalls(source: string, fileName: string): Promise<{ code: string, count: number; }> {
        const ts = await this.loadTS();

        if (!ts) {
            return { code: source, count: 0 };
        }

        const sourceFile = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true);
        const starts: number[] = [];

        for (const statement of sourceFile.statements) {
            if (!ts.isExpressionStatement(statement)) continue;

            let expression: any = statement.expression;

            while (ts.isParenthesizedExpression(expression) || (ts as any).isAwaitExpression?.(expression)) {
                expression = expression.expression;
            }

            const isCall = ts.isCallExpression(expression) || (ts as any).isNewExpression?.(expression);

            if (isCall) {
                starts.push(statement.getStart(sourceFile));
            }
        }

        let code = source;

        for (let i = starts.length - 1; i >= 0; i--) {
            code = `${code.slice(0, starts[i])}export const __smj_call_${i + 1}__ = ${code.slice(starts[i])}`;
        }

        return { code, count: starts.length };
    }

    /**
     * Metodo privado estatico que captura llamadas sueltas si aplica y empaqueta el modulo con esbuild y lo importa dinamicamente limpiano los archivos temporales al finalizar.
     * @param {string} file Ruta del archivo a considerar.
     * @param {string} source Codigo fuente del modulo. 
     * @returns {Promise<Record<string, unknown>>} Modulko importado con sus exportaciones.
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     * @async
     */
    private static async bundleImportModules(file: string, source: string): Promise<Record<string, unknown>> {
        let entryFile = file;
        let tempEntryFile: string | undefined;

        const captured = await this.captureLooseCalls(source, file);

        if (captured.count > 0) {
            tempEntryFile = join(dirname(file), `${basename(file, extname(file))}${this.tempMark}${extname(file)}`);

            await writeFile(tempEntryFile, captured.code, "utf8");

            entryFile = tempEntryFile;
        }

        const tempOutFile = join(dirname(file), `${basename(file, extname(file))}${this.tempMark}.mjs`);

        try {
            const { build } = await import("esbuild");

            await build({
                entryPoints: [entryFile],
                outfile: tempOutFile,
                bundle: true,
                format: "esm",
                platform: "node",
                target: "es2020",
                sourcemap: "inline",
                packages: "external",
                logLevel: "silent"
            });

            const bust = `?v=${Date.now()}_${Math.random().toString(16).slice(2)}`;

            return (await import(pathToFileURL(tempOutFile).href + bust)) as Record<string, unknown>;
        } finally {
            await rm(tempOutFile, { force: true });

            if (tempEntryFile) {
                await rm(tempEntryFile, { force: true });
            }
        }
    }

    /**
     * Metodo privado estatico que valida los archivos con el compilador TS usando la tsconfig indicada.
     * @param {string[]} files Rutas de los archivos a revisar.
     * @param {string} projectRoot Directorio root del proyecto.
     * @param {string} tsconfigPath Ruta del archivo tsconfig.
     * @returns {Promise<void>}
     * @author HaJuegos - 08-12-2026
     * @private
     * @static
     * @async
     */
    private static async checkTS(files: string[], projectRoot: string, tsconfigPath: string): Promise<void> {
        const ts = await this.loadTS();

        if (!ts) {
            throw new Error("TypeScript no esta disponible. Instala 'typescript' o ejecuta con --no-typecheck.");
        }

        if (!existsSync(tsconfigPath)) {
            throw new Error(`No se encontro tsconfig: ${tsconfigPath}. Crea uno o ejecuta con --no-typecheck.`);
        }

        const readFileFn = (ts as any).sys?.readFile;

        if (typeof readFileFn !== "function") {
            throw new Error("No se pudo leer la configuracion de TypeScript (ts.sys.readFile no disponible).");
        }

        const configFile = (ts as any).readConfigFile(tsconfigPath, readFileFn);

        if (configFile.error) {
            throw new Error((ts as any).flattenDiagnosticMessageText(configFile.error.messageText, "\n"));
        }

        const config = (ts as any).parseJsonConfigFileContent(configFile.config, (ts as any).sys, projectRoot);
        const program = (ts as any).createProgram({
            rootNames: files,
            options: {
                ...config.options,
                noEmit: true,
                rootDir: projectRoot
            }
        });

        const diagnostics = (ts as any).getPreEmitDiagnostics(program).filter(
            (diagnostic: any) => diagnostic.category === (ts as any).DiagnosticCategory.Error
        );

        if (diagnostics.length > 0) {
            const host = {
                getCanonicalFileName: (fileName: string) => fileName,
                getCurrentDirectory: () => projectRoot,
                getNewLine: () => (ts as any).sys?.newLine ?? "\n"
            };

            const formatted = (ts as any).formatDiagnosticsWithColorAndContext(diagnostics, host);

            throw new Error(`TypeScript encontro ${diagnostics.length} error(es); se cancelo la exportacion.\n${formatted}`);
        }
    }

    /**
     * Metodo privado estatico que normaliza el nombre de la exportacion temporal en call_ reemplazando caracteres no permitidos.
     * @param {string} name Nombre original de la exportacion.
     * @returns {string} Nombre sanitizado seguro como identificador.
     * @author HaJuegos - 08-12-2026 
     * @private
     * @static
     */
    private static safeExportName(name: string): string {
        return name.replace(/^__smj_call_(\d+)__$/, "call_$1").replace(/[^A-Za-z0-9_-]/g, "_");
    }

    /**
     * Metodo privado estatico que extrae una instacia de Error o convierte cualquier otro valor a texto.
     * @param {unknown} error Valor o error capturado.
     * @returns {string} Mensaje legible del error.
     * @author HaJuegos - 08-12-2026 
     * @private
     * @static
     */
    private static toErrorMessage(error: unknown): string {
        return error instanceof Error ? error.message : String(error);
    }

    /**
     * Metodo publico estatico que busca las plantillas validas exportables de archivos .ts dentro del proyecto, ejecuta validacion de datos originles y genera el formato final JSON correspondiente en el outDir.
     * @param {ExportToJsonParams} [options] Configuracion de rutas en concreto a considerar del proyecto. 
     * @returns {Promise<ExportToJsonResultParams>} Resumen final de las salidas correctas y generadas.
     * @author HaJuegos - 08-12-2026
     * @public
     * @static
     * @async
     */
    public static async exportTemplatesToJson(options: ExportToJsonParams = {}): Promise<ExportToJsonResultParams> {
        const projectRoot = resolve(options.projectRoot ?? process.cwd());
        const inputDir = resolve(projectRoot, options.inputDir ?? "test");
        const outputDir = resolve(projectRoot, options.outDir ?? "export");
        const tsconfigPath = resolve(projectRoot, options.tsConfigPath ?? "tsconfig.json");
        const typecheck = options.typeCheck ?? existsSync(tsconfigPath);
        const watermark = true;

        if (!existsSync(inputDir)) {
            throw new Error(`No existe la carpeta de entrada: ${inputDir}`);
        }

        const files = await this.findTemplatesFiles(inputDir);
        const result: ExportToJsonResultParams = {
            checked: files.length,
            exported: 0,
            fails: 0,
            outputs: [],
            errors: [],
            warns: []
        };

        if (files.length == 0) {
            result.warns.push({ file: inputDir, msg: "No se encontraron archivos .ts/.tsx exportables en la carpeta de entrada." });
            return result;
        }

        if (typecheck) {
            await this.checkTS(files, projectRoot, tsconfigPath);
        }

        await mkdir(outputDir, { recursive: true });

        for (const file of files) {
            const relFile = relative(projectRoot, file) || file;

            try {
                const source = await readFile(file, "utf8");
                const moduleExports = await this.bundleImportModules(file, source);

                const templates = Object.entries(moduleExports).flatMap(([exportName, value]) => {
                    const built = this.getBuildTemplate(value);
                    return built == undefined ? [] : [{ exportName, built }];
                });

                if (templates.length == 0) {
                    result.warns.push({
                        file: relFile,
                        msg: "Sin templates exportables (se esperaba finalBuild(), factory sin args, o JSON string de objeto)."
                    });

                    continue;
                }

                const relativeName = relative(inputDir, file).replace(/\.(tsx|ts)$/, "");

                for (const { exportName, built } of templates) {
                    const suffix = templates.length > 1 ? `.${this.safeExportName(exportName)}` : "";
                    const outputPath = join(outputDir, `${relativeName}${suffix}.json`);
                    const jsonBody = JSON.stringify(JSON.parse(built), null, 2);
                    const content = watermark ? `${this.watermark}\n${jsonBody}\n${this.watermark}\n` : `${jsonBody}\n`;

                    await mkdir(dirname(outputPath), { recursive: true });
                    await writeFile(outputPath, content, "utf8");

                    result.exported++;
                    result.outputs.push(outputPath);
                }
            } catch (error) {
                result.fails++;
                result.errors.push({ file: relFile, msg: this.toErrorMessage(error) });
            }
        }

        return result;
    }

    /**
     * Metodo publico estatico que exporta cualquier plantilla a archivos JSON, funcionando como un alias.
     * @param {ExportToJsonParams} [options] Configuracion de rutas en concreto a considerar del proyecto.
     * @returns {Promise<ExportToJsonResultParams>} Resumen final de las salidas correctas y generadas.
     * @author HaJuegos - 08-12-2026
     * @public
     * @static
     * @async
     */
    public static async exportJson(options: ExportToJsonParams = {}): Promise<ExportToJsonResultParams> {
        return this.exportTemplatesToJson(options);
    }
}