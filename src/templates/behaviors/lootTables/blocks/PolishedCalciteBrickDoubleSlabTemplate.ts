import { FinalEntityBuilderTemplate } from "../../../../builders/behaviors/entities/EntityTemplateBuilder";
import { createBPLootTable } from "../../../../builders/behaviors/lootTables/LootTablesTemplateBuilder";

/**
 * Plantilla vanilla del LootTable para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const PolishedCalciteBrickDoubleSlabTemplate = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "minecraft:polished_calcite_brick_slab",
                    functions: [
                        {
                            function: "set_count",
                            count: 2
                        },
                        {
                            function: "explosion_decay"
                        }
                    ]
                }
            ]
        }
    ]
});
