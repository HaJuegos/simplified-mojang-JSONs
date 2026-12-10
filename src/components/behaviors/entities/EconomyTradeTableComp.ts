import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface EconomyTradeTableData extends BPComponent {
    convertTradesEconomy?: boolean;
    curedDiscount?: {
        min: number;
        max: number;
    };
    displayName?: string;
    heroDemandDiscount?: number;
    maxCuredDiscount?: {
        min: number;
        max: number;
    };
    maxNearbyCuredDiscount?: number;
    nearbyCuredDiscount?: number;
    newScreen?: boolean;
    persistTrades?: boolean;
    showTradeScreen?: boolean;
    table?: string;
    useLegacyPriceFormula?: boolean;
}

export class SetEconomyTradeTable extends BehaviorEntityComponentBuilder<EconomyTradeTableData, "minecraft:economy_trade_table"> {
    /**
     * 
     * @param {EconomyTradeTableData} params Parametros del componente.
     * @author HaJuegos - 27-09-2026
     * @constructor
     * @public
     */
    public constructor (params?: EconomyTradeTableData) {
        super("minecraft:economy_trade_table", params);
    }
}