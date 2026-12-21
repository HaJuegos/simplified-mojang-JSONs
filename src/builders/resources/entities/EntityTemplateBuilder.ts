import { EntityClientParams, RPEntityClientDefinition, RPEntityClientOverride, RPNoExtraEntity } from "../../../types/resources/entity/EntityTemplate";
import { ResourceEntityBuilder } from "./EntityBuilder";

/**
 * Clase final definitiva para la construccion de un nuevo client entity con sus parametros de la plantilla base y sus ediciones post-edicion.
 * @class FinalRPEntityTemplateBuilder
 * @extends {ResourceEntityBuilder}
 * @author HaJuegos - 30-10-2026
 * @export
 */
export class FinalRPEntityTemplateBuilder extends ResourceEntityBuilder {
    /**
     * Parametros y eventos iniciales para la construccion inicial del client entity, definiendo principalmente la base principal de la plantilla, despues devolviendo una funcion auxiliar que permite las ediciones post-edicion de la misma plantilla base y finalmente la exportacion final para el formato JSON.
     * @param {RPEntityClientDefinition} def Definiciones base en concreto a asignar.
     * @param {RPEntityClientOverride} over Definiciones post-edicion en concreto a modificar de la plantilla base.
     * @author HaJuegos - 30-10-2026
     * @constructor
     * @public
     */
    public constructor (def: RPEntityClientDefinition, over: RPEntityClientOverride) {
        super(def.idEntity);

        if (over.setFormatVersion) {
            this.setVersionEntity(over.setFormatVersion);
        } else {
            this.setVersionEntity(def.formatVersion);
        }

        let finalData: EntityClientParams = structuredClone(def.params);

        if (over.clearAllData) {
            finalData = over.add ? structuredClone(over.add) : ({} as EntityClientParams);
        } else {
            if (over.changeEntity) {
                finalData = this.deepMerge(finalData, over.changeEntity);
            }

            if (over.remove) {
                finalData = this.applyRemove(finalData, over.remove);
            }

            if (over.add) {
                finalData = this.mergeAdd(finalData, over.add);
            }
        }

        this.setEntityData(finalData);
    }

    /**
     * Metodo auxiliar que valida si un valor es un objecto a considerar con datos o no.
     * @param {unknown} v Valor a considerar en concreto.
     * @returns {v is Record<string, unknown>} Devuelve si es un objecto con datos en cuestion.
     * @author HaJuegos - 29-10-2026 
     * @private
     */
    private isObj(v: unknown): v is Record<string, unknown> {
        return v != null && typeof v === "object" && !Array.isArray(v);
    }

    /**
     * Metodo auxiliar que valida y hace limpieza general cuando el parametro es modificar de la plantilla post-edicion.
     * @template T Valores en concreto a considerar.
     * @param {T} base Bases de datos a considerar.
     * @param {unknown} patch Ruta en concreto a considerar o cambiar.
     * @returns {T} Devuelve el objecto modificado con los datos requeridos.
     * @author HaJuegos - 29-10-2026 
     * @private
     */
    private deepMerge<T>(base: T, patch: unknown) {
        if (!this.isObj(base) || !this.isObj(patch)) {
            return (patch ?? base) as T;
        };

        const out: Record<string, unknown> = { ...base };

        for (const [k, v] of Object.entries(patch)) {
            out[k] = this.isObj(v) && this.isObj(out[k]) ? this.deepMerge(out[k], v) : v;
        }

        return out as T;
    }

    /**
     * Metodo auxiliar que integra la eliminacion profunda de datos aplicados en remove en la post-edicion en caso de eliminarse uno o varios datos a la vez.
     * @template T Datos a considerar en cuestion.
     * @param {T} base Base principal de datos a considerar.
     * @param {unknown} rm Lista de datos a remover en concreto.
     * @returns {T} Devuelve el nuevo objecto formateado correcto para la plantilla definitiva.
     * @author HaJuegos - 29-10-2026 
     * @private
     */
    private applyRemove<T>(base: T, rm: unknown): T {
        if (rm === true) {
            return undefined as T;
        }

        if (Array.isArray(base) && Array.isArray(rm)) {
            const names = new Set<unknown>();

            for (const r of rm) {
                if (this.isObj(r)) {
                    Object.keys(r).forEach(k => names.add(k));
                } else {
                    names.add(r);
                }
            }

            return base.filter(item => {
                if (names.has(item)) {
                    return false;
                }

                return !(this.isObj(item) && Object.keys(item).some(k => names.has(k)));
            }) as T;
        }

        if (!this.isObj(base) || !this.isObj(rm)) {
            return base;
        }

        const out: Record<string, unknown> = { ...base };

        for (const [k, v] of Object.entries(rm)) {
            if (v === true) {
                delete out[k];
            } else if (k in out) {
                out[k] = this.applyRemove(out[k], v);
            }
        }

        return out as T;
    }

    /**
     * Metodo auxiliar que integra el añadido de datos adiccionales a la plantilla base en el post-edicion.
     * @template T Datos a considerar en cuestion.
     * @param {T} base Base principal de datos a considerar.
     * @param {unknown} patch Rutas de datos a considerar.
     * @returns {T} Devuelve el nuevo objecto formateado correcto para la plantilla definitiva.
     * @author HaJuegos - 03-11-2026 
     * @private
     */
    private mergeAdd<T>(base: T, patch: unknown): T {
        if (Array.isArray(base) && Array.isArray(patch)) {
            const seen = new Set(base.map(x => JSON.stringify(x)));

            return [...base, ...patch.filter(p => !seen.has(JSON.stringify(p)))] as T;
        }

        if (!this.isObj(base) || !this.isObj(patch)) {
            return (patch ?? base) as T;
        }

        const out: Record<string, unknown> = { ...base };

        for (const [k, v] of Object.entries(patch)) {
            out[k] = k in out ? this.mergeAdd(out[k], v) : structuredClone(v);
        }

        return out as T;
    }

    /**
     * Metodo final principal que convierte toda la plantilla definitiva en un JSON en texto estructurado.
     * @returns {string} Devuelve el JSON final en su estructura definitiva.
     * @author HaJuegos - 29-10-2026
     * @public
     */
    public finalBuild(): string {
        return this.convertToJSON(true);
    }
}

/**
 * Funcion principal de fabrica para la creacion defintiva de un nuevo client entity de un RP. Definiendo la plantilla base para luego, permitir las ediciones post-edicion de la misma y finalmente permitiendo exportarlo a JSON en su correcto formato.
 * @template {string} Params Parametros de la plantilla base a considerar.
 * @template {EntityClientParams<Params>} TParams Datos establecidos en la plantilla base a considerar. 
 * @param {({ formatVersion?: RPEntityClientDefinition['formatVersion']; idEntity: string; params: TParams & RPNoExtraEntity<TParams> & { animations?: Record<Params, string>; }; })} def Definiciones base en concreto para la plantilla base.
 * @returns {(over?: RPEntityClientOverride<...>) => FinalRPEntityTemplateBuilder} Devuelve la funcion auxiliar que permite la post-edicion de la plantilla base definida y despues, permite tambien la exportacion final a JSON.
 * @author HaJuegos - 03-11-2026
 * @export
 */
export function createRPEntityClient<
    const Params extends string,
    const TParams extends EntityClientParams<Params>
>(def: { formatVersion?: RPEntityClientDefinition['formatVersion']; idEntity: string; params: TParams & RPNoExtraEntity<TParams> & { animations?: Record<Params, string>; }; }) {
    return (over: RPEntityClientOverride<TParams> = {}) => {
        return new FinalRPEntityTemplateBuilder({ idEntity: def.idEntity, params: def.params, ...(def.formatVersion !== undefined && { formatVersion: def.formatVersion }) }, over as RPEntityClientOverride);
    };
}