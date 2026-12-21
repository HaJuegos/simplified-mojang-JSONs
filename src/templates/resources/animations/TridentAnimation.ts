import { createRPAnimation } from "../../../builders/resources/animations/AnimationTemplateBuilder";
import { FormatVersionListAnims } from "../../../types/resources/animations/AnimationTemplate";

/**
 * Plantilla vanilla de animaciones para la sobreescritura de las mismas. Sus datos base ya están definidos.
 * @author HaJuegos - 10-12-2026
 */
export const TridentAnimation = createRPAnimation({
    formatVersion: FormatVersionListAnims.MostRecent,
    animations: [
        {
            "idAnimation": "trident.wield_first_person",
            "loop": true,
            "bones": {
                "pole": {
                    "position": [
                        "c.item_slot == 'off_hand' ? 7.0 : -7.0",
                        -3.0,
                        -2.0
                    ],
                    "rotation": [
                        152.0,
                        "c.item_slot == 'off_hand' ? 9.0 : -9.0",
                        "c.item_slot == 'off_hand' ? -25.0 : 25.0"
                    ],
                    "scale": [
                        "c.item_slot == 'off_hand' ? -1.0 : 1.0",
                        1.0,
                        1.0
                    ]
                }
            }
        },
        {
            "idAnimation": "trident.wield_first_person_raise",
            "loop": true,
            "bones": {
                "pole": {
                    "position": [
                        "(c.item_slot == 'off_hand' ? -1.0 : 1.0) * (6.0 + (variable.charge_amount <= 0.25 ? math.lerp(0.0, -6.5, variable.charge_amount * 4.0) : -6.5) + (variable.charge_amount > 0.25 ? math.lerp(0.0, -4.0, (variable.charge_amount - 0.25) * 1.33) : 0.0))",
                        "-3.0 + (variable.charge_amount <= 0.25 ? math.lerp(0.0, -3.0, variable.charge_amount * 4.0) : -3.0) + (variable.charge_amount > 0.25 ? math.lerp(0.0, 3.0, (variable.charge_amount - 0.25) * 1.33) : 0.0)",
                        "8.0 + (variable.charge_amount <= 0.25 ? math.lerp(0.0, -16.5, variable.charge_amount * 4.0) : -16.5) + (variable.charge_amount > 0.25 ? math.lerp(0.0, 0.0, (variable.charge_amount - 0.25) * 1.33) : 0.0)"
                    ],
                    "rotation": [
                        30.0,
                        "c.item_slot == 'off_hand' ? 20.0 : -20.0",
                        "c.item_slot == 'off_hand' ? 65.0 : -65.0"
                    ]
                }
            }
        },
        {
            "idAnimation": "trident.wield_first_person_raise_shake",
            "loop": true,
            "bones": {
                "pole": {
                    "position": [
                        0.0,
                        "variable.charge_amount >= 1.0 ? math.sin(q.life_time * 1000.0 * 1.3) * 0.1 - math.sin(q.life_time * 45.0) * 0.5 : 0.0",
                        0.0
                    ],
                    "rotation": [
                        0.0,
                        0.0,
                        0.0
                    ]
                }
            }
        },
        {
            "idAnimation": "trident.wield_first_person_riptide",
            "loop": true,
            "overridePreviousAnimation": true,
            "bones": {
                "pole": {
                    "position": [
                        -2.0,
                        -7.0,
                        -10.0
                    ],
                    "rotation": [
                        180.0,
                        60.0,
                        -36.0
                    ]
                }
            }
        },
        {
            "idAnimation": "trident.wield_third_person",
            "loop": true,
            "bones": {
                "pole": {
                    "position": [
                        "c.item_slot == 'off_hand' ? -1.5 : 1.5",
                        -2.5,
                        -10.5
                    ],
                    "rotation": [
                        97.0,
                        "c.item_slot == 'off_hand' ? 1.5 : -1.5",
                        "c.item_slot == 'off_hand' ? 49.0 : -49.0"
                    ],
                    "scale": [
                        "c.item_slot == 'off_hand' ? -1.0 : 1.0",
                        1.0,
                        1.0
                    ]
                }
            }
        },
        {
            "idAnimation": "trident.wield_third_person_raise",
            "loop": true,
            "bones": {
                "pole": {
                    "position": [
                        "c.item_slot == 'off_hand' ? 0.7 : -0.7",
                        0,
                        17.5
                    ],
                    "rotation": [
                        -7,
                        180.0,
                        "c.item_slot == 'off_hand' ? 40.0 : -40.0"
                    ]
                }
            }
        }
    ]
});




