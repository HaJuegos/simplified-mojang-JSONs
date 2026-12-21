import { BehaviorBlockComponentBuilder } from "../../../builders/behaviors/blocks/BlockCompBuilder";
import { BPComponent } from "../../../types/behaviors/entities/EntitiesComps";

interface EnchantmentPowerTransmitterParams extends BPComponent {

}

type EnchantmentPowerTransmitterData = boolean | EnchantmentPowerTransmitterParams;

export class SetEnchantmentPowerTransmitter extends BehaviorBlockComponentBuilder<EnchantmentPowerTransmitterData, "minecraft:enchantment_power_transmitter"> {
    /**
     * 
     * @param {EnchantmentPowerTransmitterData} params Parametros del componente.
     * @author HaJuegos - 20-12-2026
     * @constructor
     * @public
     */
    public constructor (params: EnchantmentPowerTransmitterData) {
        super("minecraft:enchantment_power_transmitter", params);
    }
}