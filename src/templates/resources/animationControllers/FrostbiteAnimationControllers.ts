import { createRPAnimController } from "../../../builders/resources/animControllers/AnimControllerTemplateBuilder";
import { FormatVersionAnimControllerList } from "../../../types/behaviors/animContollers/AnimControllerTemplate";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla de controladores de animación para la sobreescritura de los mismos. Sus datos base ya están definidos.
 * @author HaJuegos - 10-12-2026
 */
export const FrostbiteAnimationControllers = createRPAnimController({
    animControllers: [
        {
            idController: "frostbite.attack",
            initialState: "default",
            states: {
                default: {
                    animations: [
                        {
                            arms_idle: "variable.is_holding_left != 1.0 && (!query.is_baby || !query.is_item_equipped(0))"
                        },
                        {
                            baby_arms_idle: "variable.is_holding_left != 1.0 && query.is_baby && query.is_item_equipped(0)"
                        }
                    ],
                    transitions: [
                        {
                            ranged_attack: "query.property('minecraft:is_ranged_mode') == true && variable.attack_time >= 0.0"
                        },
                        {
                            melee_attack: "query.property('minecraft:is_ranged_mode') == false && variable.attack_time >= 0.0"
                        }
                    ]
                },
                melee_attack: {
                    animations: [
                        {
                            zombie_attack_bare_hand: "variable.is_holding_left != 1.0 && (!query.is_baby || !query.is_item_equipped(0))"
                        },
                        {
                            baby_zombie_attack_bare_hand: "variable.is_holding_left != 1.0 && query.is_baby && query.is_item_equipped(0)"
                        }
                    ],
                    transitions: [
                        {
                            ranged_attack: "query.property('minecraft:is_ranged_mode') == true && variable.attack_time >= 0.0"
                        },
                        {
                            default: "variable.attack_time < 0.0"
                        }
                    ]
                },
                ranged_attack: {
                    animations: [
                        {
                            arms_idle: "variable.is_holding_left != 1.0 && (!query.is_baby || !query.is_item_equipped(0))"
                        },
                        {
                            baby_arms_idle: "variable.is_holding_left != 1.0 && query.is_baby && query.is_item_equipped(0)"
                        },
                        "ranged_attack_rotations"
                    ],
                    transitions: [
                        {
                            melee_attack: "query.property('minecraft:is_ranged_mode') == false && variable.attack_time >= 0.0"
                        },
                        {
                            default: "variable.attack_time < 0.0"
                        }
                    ]
                }
            }
        }
    ]
});
