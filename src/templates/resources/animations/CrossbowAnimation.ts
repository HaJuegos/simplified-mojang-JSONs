import { createRPAnimation } from "../../../builders/resources/animations/AnimationTemplateBuilder";
import { FormatVersionListAnims } from "../../../types/resources/animations/AnimationTemplate";

/**
 * Plantilla vanilla de animaciones para la sobreescritura de las mismas. Sus datos base ya están definidos.
 * @author HaJuegos - 10-12-2026
 */
export const CrossbowAnimation = createRPAnimation({
    animations: [
        {
            "idAnimation": "crossbow.wield",
            "loop": true,
            "bones": {
                "rightitem": {
                    "position": [
                        "c.is_first_person ? (c.item_slot == 'off_hand' ? -13.0 : 13.0) : 0.5",
                        "c.is_first_person ? 7.0 : -0.5",
                        "c.is_first_person ? 2.0 : -1.5"
                    ],
                    "rotation": [
                        "c.is_first_person ? -9.0 : 0.0",
                        "c.is_first_person ? (c.item_slot == 'off_hand' ? -60.0 : 60.0) : -3.0",
                        "c.is_first_person ? (c.item_slot == 'off_hand' ? 47.0 : -47.0) : 3.25"
                    ],
                    "scale": [
                        1.0,
                        1.0,
                        1.0
                    ]
                }
            }
        },
        {
            "idAnimation": "crossbow.wield_first_person_pull",
            "loop": true,
            "bones": {
                "rightitem": {
                    "position": [
                        0.0,
                        "0.0 + ( variable.charge_amount  >= 1.0 ? math.sin( (q.life_time) * 1000.0 * 1.3) * 0.1 - math.sin(q.life_time * 45.0) * 0.25 : 0.0)",
                        0.0
                    ]
                }
            }
        }
    ]
});
