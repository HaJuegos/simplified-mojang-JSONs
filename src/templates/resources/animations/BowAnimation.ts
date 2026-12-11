import { createRPAnimation } from "../../../builders/resources/animations/AnimationTemplateBuilder";
import { FormatVersionListAnims } from "../../../types/resources/animations/AnimationTemplate";

/**
 * Plantilla vanilla de animaciones para la sobreescritura de las mismas. Sus datos base ya están definidos.
 * @author HaJuegos - 10-12-2026
 */
export const BowAnimation = createRPAnimation({
    animations: [
        {
            "idAnimation": "bow.wield",
            "loop": true,
            "bones": {
                "rightitem": {
                    "position": [
                        "c.is_first_person ? (c.item_slot == 'off_hand' ? 5.5 : -5.5) : (c.item_slot == 'off_hand' ? -3.5 : 0.5)",
                        "24.0 + (c.is_first_person ? -3.0 : -2.5)",
                        "c.is_first_person ? -3.0 : 1.0"
                    ],
                    "rotation": [
                        "c.is_first_person ? 38.0 : 0.0",
                        "c.is_first_person ? (c.item_slot == 'off_hand' ? 120.0 : -120.0) : 0.0",
                        "c.is_first_person ? (c.item_slot == 'off_hand' ? 63.0 : -63.0) : 0.0"
                    ],
                    "scale": [
                        "c.is_first_person && c.item_slot == 'off_hand' ? -1.0 : 1.0",
                        1.0,
                        1.0
                    ]
                }
            }
        },
        {
            "idAnimation": "bow.wield_first_person_pull",
            "loop": true,
            "bones": {
                "rightitem": {
                    "position": [
                        "c.item_slot == 'off_hand' ? 1.5 : -1.5",
                        " 2.5 + ( variable.charge_amount  >= 1.0 ? math.sin( (q.life_time) * 1000.0 * 1.3) * 0.1 - math.sin(q.life_time * 45.0) * 0.5 : 0.0)",
                        -4.8
                    ],
                    "rotation": [
                        -53.0,
                        "c.item_slot == 'off_hand' ? -8.0 : 8.0",
                        "c.item_slot == 'off_hand' ? -35.0 : 35.0"
                    ]
                }
            }
        }
    ]
});
