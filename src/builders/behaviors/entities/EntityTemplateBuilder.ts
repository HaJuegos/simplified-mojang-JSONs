import { BPEntityEvents } from "../../../types/behaviors/entities/EntitiesEnums";
import { BPEntitiesTemplateDef, BPEntitiesTemplateOverride, BPEntityComponent, BPEntityComponentsMap, BPEntityDefaultEventsNames, BPEntityEventsMap, BPEntityGroupCompsList, GroupNames, LooseEvents, LoseDefinition, LoseOver } from "../../../types/behaviors/entities/EntitiesTemplate";
import { BehaviorEntityBuilder } from "./EntityBuilder";

/**
 * Clase principal que crea una plantilla definitiva para la creacion de entidades y su edicion post-edicion.
 * @class FinalEntityBuilderTemplate
 * @extends {BehaviorEntityBuilder}
 * @author HaJuegos - 30-09-2026
 */
export class FinalEntityBuilderTemplate extends BehaviorEntityBuilder {
    /**
     * Variable general para identificar un valor unico y completo para separar los valores a eliminar de la plantilla base.
     * @type {symbol}
     * @readonly
     * @private
     */
    private readonly removedList: symbol = Symbol("removed");

    /**
     * Variable general para identificar los keys dentro de los eventos generales.
     * @type {string[]}
     * @readonly
     * @private
     */
    private readonly metaKeys: string[] = ["weight", "filters", "target", "trigger"];

    /**
     * Argumentos principales para la creacion de una entidad a base de una plantilla en concreto.
     * @param {LoseDefinition} def Los valores definidos de la entidad en la plantilla.
     * @param {LoseOver} over Los valores a cambiar de la entidad en la plantilla post-edicion.
     * @author HaJuegos - 30-09-2026
     * @constructor
     */
    constructor (def: LoseDefinition, over: LoseOver) {
        super(def.id);

        const where = `[${def.id}]`;

        if (def.formatVersion) {
            this.setDefaultVersion(def.formatVersion);
        }

        this.setDefaultDescParams({
            ...(over.clearAllData ? {} : def.description),
            ...over.description
        });

        const anims = {
            ...(over.clearAllData ? {} : def.animations),
            ...over.animations
        };

        if (Object.keys(anims).length) {
            this.setDefaultAnimationScripts(anims);
        }

        const proper = {
            ...(over.clearAllData ? {} : def.properties),
            ...over.properties
        };

        if (Object.keys(proper).length) {
            this.setDefaultProperties(proper);
        }

        const baseComps = over.clearAllData ? {} : this.byID(def.components, `${where} components`);
        const comps = over.clearAllData ? {} : this.patchMap(baseComps, over.components, `${where} components`);

        if (!over.clearAllData) {
            for (const id of over.remove?.components ?? []) {
                if (!(id in comps)) {
                    throw new Error(`${where} remove.components: "${id}" no existe en la plantilla base.`);
                }

                delete comps[id];
            }
        }

        this.addMerge(comps, over.add?.components, `${where} add.components`);

        const compsGroups: Record<string, BPEntityComponentsMap> = {};
        const checkedComps = new Set<string>();

        for (const [k, v] of Object.entries(over.components ?? {})) {
            if (v != null) {
                checkedComps.add(k);
            };
        }

        for (const comp of over.add?.components ?? []) {
            checkedComps.add(comp.idComp);
        };

        this.normalizePriorities(comps, checkedComps);

        if (!over.clearAllData) {
            for (const id of Object.keys(over.componentsGroups ?? {})) {
                if (!(id in (def.componentsGroups ?? {}))) {
                    throw new Error(`${where} componentsGroups: el grupo "${id}" no existe en la plantilla base. Usa add.componentsGroups para crearlo y añadirlo a la plantilla base.`);
                }
            }

            for (const [id, list] of Object.entries(def.componentsGroups ?? {})) {
                const groupOverride = over.componentsGroups?.[id];

                if (groupOverride === null) {
                    continue;
                }

                const path = `${where} componentsGroups."${id}"`;
                const baseGroup = this.byID(list, path);

                compsGroups[id] = groupOverride == null ? baseGroup : this.patchMap(baseGroup, groupOverride, path);
            }

            for (const [id, ids] of Object.entries(over.remove?.componentsGroups ?? {})) {
                const path = `${where} remove.componentsGroups."${id}"`;
                const group = compsGroups[id];

                if (!group) {
                    throw new Error(`${path}: el grupo no existe en la plantilla base.`);
                }

                if (!Array.isArray(ids) || ids.length == 0) {
                    delete compsGroups[id];
                    continue;
                }

                for (const compId of ids as string[]) {
                    if (!(compId in group)) {
                        throw new Error(`${path}: el componente "${compId}" no existe en el grupo.`);
                    }

                    delete group[compId];
                }

                if (Object.keys(group).length == 0) {
                    delete compsGroups[id];
                }
            }
        }

        for (const [id, list] of Object.entries(over.add?.componentsGroups ?? {})) {
            compsGroups[id] ??= {};

            this.addMerge(compsGroups[id], list, `${where} add.componentsGroups."${id}"`);
        }

        for (const [id, group] of Object.entries(compsGroups)) {
            const checked = new Set<string>();
            const groupOver = over.componentsGroups?.[id];

            if (groupOver && typeof groupOver === "object") {
                for (const [k, v] of Object.entries(groupOver)) {
                    if (v != null) {
                        checked.add(k);
                    };
                }
            }

            for (const c of (over.add?.componentsGroups as any)?.[id] ?? []) {
                checked.add(c.idComp);
            }

            this.normalizePriorities(group, checked);
        }

        const baseEvents = over.clearAllData ? {} : this.patchMap(def.events, over.events, `${where} events`, BPEntityDefaultEventsNames);
        const events = { ...baseEvents } as LooseEvents;

        if (!over.clearAllData) {
            for (const [name, mask] of Object.entries(over.remove?.events ?? {})) {
                if (!(name in events)) {
                    throw new Error(`${where} remove.events: el evento "${name}" no existe en la plantilla base.`);
                }

                const res = mask === true || Object.keys(mask as object).length == 0 ? this.removedList : this.prune(events[name], mask);

                if (res === this.removedList) {
                    delete events[name];
                } else {
                    events[name] = res as LooseEvents[string];
                }
            }
        }

        for (const [name, event] of Object.entries(over.add?.events ?? {})) {
            if (!over.clearAllData && name in events) {
                const seq = (e: any) => (Object.keys(e).length == 1 && Array.isArray(e.sequence)) ? e.sequence : [e];

                events[name] = { sequence: [...seq(events[name]), ...seq(event)] } as LooseEvents[string];
            } else {
                events[name] = event;
            }
        }

        const baseUpgrades = over.clearAllData ? {} : this.patchMap<BPEntityEvents>(def.upgrades ?? {}, over.upgrades, `${where} upgrades`);
        const upgrades = { ...baseUpgrades } as LooseEvents;

        if (!over.clearAllData) {
            for (const [name, mask] of Object.entries(over.remove?.upgrades ?? {})) {
                if (!(name in upgrades)) {
                    throw new Error(`${where} remove.upgrades: el upgrade "${name}" no existe en la plantilla base.`);
                }

                const res = mask === true || Object.keys(mask as object).length == 0 ? this.removedList : this.prune(upgrades[name], mask);

                if (res === this.removedList) {
                    delete upgrades[name];
                } else {
                    upgrades[name] = res as LooseEvents[string];
                }
            }
        }

        for (const [name, upgrade] of Object.entries(over.add?.upgrades ?? {})) {
            if (!over.clearAllData && name in upgrades) {
                const seq = (e: any) => (Object.keys(e).length == 1 && Array.isArray(e.sequence)) ? e.sequence : [e];

                upgrades[name] = { sequence: [...seq(upgrades[name]), ...seq(upgrade)] } as LooseEvents[string];
            } else {
                upgrades[name] = upgrade;
            }
        }

        this.validateEvents(upgrades, Object.keys(compsGroups), where, !def.id.startsWith("minecraft:"));
        this.validateEvents(events, Object.keys(compsGroups), where, !def.id.startsWith("minecraft:"));
        this.setDefaultComponents(Object.values(comps));
        this.setDefaultComponentGroups(Object.fromEntries(Object.entries(compsGroups).map(([id, g]) => [id, Object.values(g)])));
        this.setDefaultEvents(events);
        this.setUpgradesEvents(upgrades);
    }

    /**
     * Metodo final principal que convierte toda la plantilla definitiva en un JSON en texto estructurado.
     * @returns {string} Devuelve el JSON final en su estructura definitiva.
     * @author HaJuegos - 30-09-2026
     * @public
     */
    public finalBuild(): string {
        return this.convertToJSON(true);
    }

    /**
     * Metodo auxiliar que aplica mutaciones sobre una copia superficial de un mapa base a partir de un parche de valores. Entonces si un valor en el parametro patch es null, se elimina dicha propiedad.
     * @template V Tipo de valores genericos en el mapa base.
     * @param {Record<string, V>} base Mapa original de datos sobre el que se genera la copia
     * @param {(Record<string, unknown> | undefined)} patch Mapa con los cambios o modificaciones a aplicar.
     * @param {string} where Contexto u origen de la llamada para identificar la procedencia en mensajes de error.
     * @param {readonly string[]} [extraKeys] (Opcional) Claves adiccionales admitidas que no requieren previa existencia en el parametro base. 
     * @returns {Record<string, V>} Devuelve la nueva estructura resultante con los cambios aplicados.
     * 
     * @throws {Error} Mandara error, Si una clave del parametro Path no paretenece al parametro Base ni al parametro ExtraKey.
     * @throws {Error} Mandara error, Si el ID de un componente esta presente en el parametro de valor y difiere del parametro del parche.
     * 
     * @author HaJuegos - 30-09-2026 
     * @private
     */
    private patchMap<V>(base: Record<string, V>, patch: Record<string, unknown> | undefined, where: string, extraKeys: readonly string[] = []): Record<string, V> {
        const out: Record<string, V> = { ...base };

        for (const [key, value] of Object.entries(patch ?? {})) {
            if (!(key in base) && !extraKeys.includes(key)) {
                throw new Error(`${where}: "${key}" no existe en la plantilla para modificarlo. Usa add para agregarlo a la plantilla base.`);
            }

            if (value == null) {
                delete out[key];
            } else if (value != undefined) {
                const idComp = (value as { idComp?: string; }).idComp;

                if (idComp != undefined && idComp != key) {
                    throw new Error(`${where}: "${key}" recibio un componente no validop para "${idComp}".`);
                }

                out[key] = value as V;
            }
        }

        return out;
    }

    /**
     * Metodo auxiliar que convierte un listado de componentes en un diccionario indexado por el ID del componente.
     * @param {readonly BPEntityComponent[]} [list] Lista de componentes a indexar. 
     * @param {string} where Contexto u origen de la ejecucion para los mensajes de error.
     * @returns {BPEntityComponentsMap} Devuelve el objecto mapeado con los componentes indexados por clave.
     * @throws {Error} Habra error si, existen mas de un componente en la lista con el mismo ID.
     * @author HaJuegos - 30-09-2026 
     * @private
     */
    private byID(list: readonly BPEntityComponent[] = [], where: string): BPEntityComponentsMap {
        const out: BPEntityComponentsMap = {};

        for (const comp of list) {
            if (comp.idComp in out) {
                throw new Error(`${where}: componente duplicado "${comp.idComp}".`);
            }

            out[comp.idComp] = comp;
        }

        return out;
    }

    /**
     * Metodo auxiliar que agrega componentes a un mapa objectivo. Si el componente ya existe en el mapa, fusiona sus datos con los del nuevo en vez de reemplazarlo.
     * @param {BPEntityComponentsMap} target Mapa destiono a considerar. 
     * @param {(readonly BPEntityComponent[] | undefined)} list Lista de componentes a incorporar.
     * @param {string} where Contexto u origen de la ejecucion para mensajes de error.
     * @returns {void}
     * 
     * @throws {Error} Marcara error si, la lista contiene componentes duplicados entre si.
     * 
     * @author HaJuegos - 12-11-2026 
     * @private
     */
    private addMerge(target: BPEntityComponentsMap, list: readonly BPEntityComponent[] | undefined, where: string): void {
        for (const [id, comp] of Object.entries(this.byID(list, where))) {
            const current = target[id];

            target[id] = current === undefined ? comp : this.mergeComp(current, comp);
        }
    }

    /**
     * Metodo auxiliar que fusiona dos componentes con el mismo ID en uno solo. Los objectos se mezclan de forma recursiva.
     * @param {BPEntityComponent} a Componente existente en la plantilla base.
     * @param {BPEntityComponent} b Componente nuevo con los datos adiccionales a fusionar.
     * @returns {BPEntityComponent} Devuelve un componente con el mismo ID cuyo build contiene los datos fusionados.
     * @returns {void}
     * @author HaJuegos - 12-11-2026 
     * @private
     */
    private mergeComp(a: BPEntityComponent, b: BPEntityComponent): BPEntityComponent {
        const id = a.idComp;
        const merge = (x: any, y: any): any => {
            if (Array.isArray(x) && Array.isArray(y)) {
                return [...x, ...y];
            };

            if (x && y && typeof x == "object" && typeof y == "object" && !Array.isArray(x) && !Array.isArray(y)) {
                const out = { ...x };

                for (const k of Object.keys(y)) {
                    out[k] = k in x ? merge(x[k], y[k]) : y[k];
                };

                return out;
            }

            return y;
        };

        return { idComp: id, build: () => ({ [id]: merge(a.build()[id], b.build()[id]) }) } as unknown as BPEntityComponent;
    }

    /**
     * Metodo auxiliar que examina de manera recursiva la estructura de eventos a verificar de los grupos de componentes existan y que no tengan duplicados.
     * @param {LooseEvents} events Estructura o mapa de eventos a analizar.
     * @param {string[]} groups Lista de nombres de grupos declarados.
     * @param {string} where Contexto u origen de la ejecucion para mensajes de error.
     * @returns {void}
     * 
     * @throws {Error} Marcara error, si se hace referencia a un grupo de componente no valido o definido.
     * @throws {Error} Marcara error, si una lista de componentes dentro del evento contiene un nombre repetido.
     * 
     * @author HaJuegos - 01-10-2026
     * @private
     */
    private validateEvents(events: LooseEvents, groups: string[], where: string, strict: boolean): void {
        const walk = (node: unknown, event: string): void => {
            if (Array.isArray(node)) {
                node.forEach(item => walk(item, event));

                return;
            }

            if (node == null || typeof node != "object") {
                return;
            }

            for (const [key, value] of Object.entries(node)) {
                const names = (value as { componentGroups?: unknown; } | null)?.componentGroups;

                if ((key == "add" || key == "remove") && Array.isArray(names)) {
                    names.forEach((name: string, i) => {
                        if (strict && !groups.includes(name)) {
                            throw new Error(`${where} events."${event}".${key}: el grupo "${name}" no existe. Disponibles: ${groups.join(", ") || "(ninguno)"}.`);
                        }

                        if (names.indexOf(name) != i) {
                            throw new Error(`${where} events."${event}".${key}: grupo repetido "${name}".`);
                        }
                    });
                } else {
                    walk(value, event);
                }
            }
        };

        for (const [name, event] of Object.entries(events)) {
            walk(event, name);
        }
    }

    /**
     * Metodo auxiliar que comprueba de forma recursiva si un nodo contiene, como subconjunto, todo lo indicado de la mascara. Comparando cada clave.
     * @param {unknown} node Nodo real de la plantilla base a evaluar.
     * @param {unknown} mask Mascara de los valroes que deben estar presentes en el nodo.
     * @returns {boolean} Devuelve true si el nodo contiene una mascara, de lo contrario, sera false.
     * @author HaJuegos - 26-10-2026 
     * @private
     */
    private matches(node: unknown, mask: unknown): boolean {
        if (Array.isArray(mask)) {
            return Array.isArray(node) && mask.every(m => node.some(n => this.matches(n, m)));
        }

        if (mask && typeof mask == "object") {
            return !!node && typeof node == "object" && !Array.isArray(node)
                && Object.entries(mask).every(([k, v]) => k in node && this.matches((node as Record<string, unknown>)[k], v));
        }

        return node === mask;
    }

    /**
     * Metodo auxiliar que elimina de forma no mutante, de un nodo, lo indicado en la mascara. Si la mascara es true se elimina el nodo por completo.
     * @param {unknown} node Nodo real de la plantilla base a cual aplicar los cambios.
     * @param {unknown} mask Mascara que describe lo que se debe eliminar.
     * @returns {unknown} Devuelve el nodo resultante o el simbolo interno removedList si el nodo debe eliminarse por completo.
     * @author HaJuegos - 26-10-2026 
     * @private
     */
    private prune(node: unknown, mask: unknown): unknown {
        if (mask === true) {
            return this.removedList;
        }

        if (Array.isArray(node) && Array.isArray(mask)) {
            const out: unknown[] = [];

            for (const item of node) {
                let current: unknown = item;

                for (const m of mask) {
                    if (current === this.removedList) {
                        break;
                    }

                    if (current && typeof current == "object" ? this.matches(current, m) : current === m) {
                        current = typeof m == "object" && m != null ? this.prune(current, m) : this.removedList;
                    }
                }

                if (current !== this.removedList) {
                    out.push(current);
                }
            }

            return out.length ? out : this.removedList;
        }

        if (node && mask && typeof node == "object" && typeof mask == "object" && !Array.isArray(node) && !Array.isArray(mask)) {
            const out: Record<string, unknown> = { ...node };

            for (const [key, sub] of Object.entries(mask)) {
                if (!(key in out) || this.metaKeys.includes(key)) {
                    continue;
                }

                const res = this.prune(out[key], sub);

                if (res === this.removedList) {
                    delete out[key];
                } else {
                    out[key] = res;
                }
            }

            return Object.keys(out).every(k => this.metaKeys.includes(k)) ? this.removedList : out;
        }

        return node;
    }

    /**
     * Metodo auxiliar que normaliza las prioridades de componentes y grupos de componentes para que sigan un orden numerico en el post edicion en caso de haber alguno cambiado.
     * @param {BPEntityComponentsMap} comps Lista de componentes a considerar. 
     * @param {Set<string>} checked IDs de componentes ya revisados.
     * @returns {void}
     * @author HaJuegos - 30-11-2026
     * @private
     */
    private normalizePriorities(comps: BPEntityComponentsMap, checked: Set<string>): void {
        const ids = Object.keys(comps);
        const used = new Set<number>();
        const pinned = new Set<string>();

        for (const id of ids) {
            if (!checked.has(id)) continue;

            const comp = comps[id];

            if (!comp) continue;

            const prior = this.getCompPriority(comp);

            if (typeof prior === "number") {
                used.add(prior);
                pinned.add(id);
            }
        }

        for (const id of ids) {
            if (pinned.has(id)) continue;

            const comp = comps[id];

            if (!comp) continue;

            const prior = this.getCompPriority(comp);

            if (typeof prior !== "number") continue;

            let next = prior;

            while (used.has(next)) next++;

            if (next !== prior) {
                this.setCompPriority(comps, id, next);
            }

            used.add(next);
        }
    }

    /**
     * Metodo privado que obtiene el nivel de prioridad del componente en cuestion a considerar.
     * @param {BPEntityComponent} comp Componente a considerar.
     * @returns {(number | undefined)} Devuelve el numero de propiedad asignado en concreto y lo devuelve, en caso de ser cierto. Sino, sera undefined.
     * @author HaJuegos - 30-11-2026
     * @private
     */
    private getCompPriority(comp: BPEntityComponent): number | undefined {
        const built = comp.build()[comp.idComp] ?? (comp as any).data;
        const priority = built?.priority;

        return typeof priority === "number" ? priority : undefined;
    }

    /**
     * Metodo privado que cambia el orden de los valores prioritarios por componentes tomados en cuenta y el nuevo valor de priority a asignar.
     * @param {BPEntityComponentsMap} comps Lista de componentes a considerar.
     * @param {string} id ID del componente a considerar.
     * @param {number} priority Numero de prioridad a cambiar.
     * @returns {void}
     * @author HaJuegos - 30-11-2026
     * @private
     */
    private setCompPriority(comps: BPEntityComponentsMap, id: string, priority: number): void {
        const original = comps[id];

        if (!original) return;

        comps[id] = {
            idComp: id,
            build: () => {
                const built = original.build();
                const inner = (built[id] ?? {}) as Record<string, unknown>;

                return { [id]: { ...inner, priority } };
            }
        } as unknown as BPEntityComponent;
    }
}

/**
 * Funcion principal de fabrica para la creacion de una entidad custom o vanilla a partir de una definicion fija.
 * @template {readonly BPEntityComponent[]} Comps Lista de componentes base de la entidad en la plantila fija.
 * @template {BPEntityGroupCompsList} CG Mapa de grupos de componentes definidos en la plantilla fija.
 * @template {BPEntityEventsMap<GroupNames<CG>>} Ev Mapa de eventos validados contra los nombres de grupos disponibles.
 * @param {BPEntitiesTemplateDef<Comps, CG, Ev>} def Definicion base de los componentes, grupos y eventos de la plantilla fija de la entidad.
 * @returns {<const AC extends readonly BPEntityComponent[] = [], const AG extends BPEntityGroupCompsList = {}>(over?: BPEntitiesTemplateOverride<...} Retorna una funcion para generar la plantilla final con modificaciones adiccionales despues de haber hecho la edicion base.
 * @author HaJuegos - 01-10-2026
 * @export
 */
export function createBPEntity<
    const Comps extends readonly BPEntityComponent[],
    const CG extends BPEntityGroupCompsList,
    Ev extends BPEntityEventsMap<GroupNames<CG>>,
    const Up extends BPEntityEventsMap<GroupNames<CG>>
>(def: BPEntitiesTemplateDef<Comps, CG, Ev, Up>) {
    return <
        const AC extends readonly BPEntityComponent[] = [],
        const AG extends BPEntityGroupCompsList = {}
    >(over: BPEntitiesTemplateOverride<Comps, CG, Ev, AC, AG, Up> = {}): FinalEntityBuilderTemplate => {
        return new FinalEntityBuilderTemplate(def as unknown as LoseDefinition, over as unknown as LoseOver);
    };
}