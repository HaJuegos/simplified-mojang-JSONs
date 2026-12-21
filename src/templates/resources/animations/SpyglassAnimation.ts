import { createRPAnimation } from "../../../builders/resources/animations/AnimationTemplateBuilder";
import { FormatVersionListAnims } from "../../../types/resources/animations/AnimationTemplate";

/**
 * Plantilla vanilla de animaciones para la sobreescritura de las mismas. Sus datos base ya están definidos.
 * @author HaJuegos - 10-12-2026
 */
export const SpyglassAnimation = createRPAnimation({
    formatVersion: FormatVersionListAnims.MostRecent,
    animations: [
        {
            "idAnimation": "spyglass.holding",
            "loop": true,
            "bones": {
                "spyglass": {
                    "position": [
                        "c.is_first_person ? (c.item_slot == 'off_hand' ? -2.0 : 2.0) : (c.item_slot == 'off_hand' ? -1.0 : 1.0)",
                        "c.is_first_person ? 25.0 : 22.0",
                        "c.is_first_person ? -1.0 : 0.0"
                    ],
                    "rotation": [
                        "c.is_first_person ? 58.0 : 0.0",
                        "c.is_first_person ? (c.item_slot == 'off_hand' ? 48.0 : -48.0) : (c.item_slot == 'off_hand' ? 90.0 : -90.0)",
                        "c.is_first_person ? (c.item_slot == 'off_hand' ? 44.0 : -44.0) : 0.0"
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
            "idAnimation": "spyglass.scoping",
            "loop": true,
            "bones": {
                "spyglass": {
                    "position": [
                        -1.0,
                        27.0,
                        -3.0
                    ],
                    "rotation": [
                        0.0,
                        -90.0,
                        0.0
                    ]
                }
            }
        }
    ]
});




