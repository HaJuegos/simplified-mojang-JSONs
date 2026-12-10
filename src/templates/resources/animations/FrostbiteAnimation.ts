import { createRPAnimation } from "../../../builders/resources/animations/AnimationTemplateBuilder";
import { FormatVersionListAnims } from "../../../types/resources/animations/AnimationTemplate";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla de animaciones para la sobreescritura de las mismas. Sus datos base ya están definidos.
 * @author HaJuegos - 10-12-2026
 */
export const FrostbiteAnimation = createRPAnimation({
    formatVersion: FormatVersionListAnims.v1_8_0,
    animations: [
        {
            idAnimation: "frostbite.arms_idle",
            loop: true,
            bones: {
                leftarm: {
                    rotation: [
                        `-90.0 - (${MoLang.sin(`${MoLang.lifeTime()} * 76.776372`)} * 2.865) - this`,
                        "5.73 - this",
                        `${MoLang.cos(`${MoLang.lifeTime()} * 103.13244`)} * -2.865 - 2.865 - this`
                    ]
                },
                rightarm: {
                    rotation: [
                        `-90.0 + (${MoLang.sin(`${MoLang.lifeTime()} * 76.776372`)} * 2.865) - this`,
                        "-5.73 - this",
                        `${MoLang.cos(`${MoLang.lifeTime()} * 103.13244`)} * 2.865 + 2.865 - this`
                    ]
                }
            }
        },
        {
            idAnimation: "frostbite.baby_arms_idle",
            loop: true,
            bones: {
                leftarm: {
                    rotation: [
                        `-(${MoLang.sin(`${MoLang.lifeTime()} * 76.776372`)} * 2.865) - this`,
                        "5.73 - this",
                        `${MoLang.cos(`${MoLang.lifeTime()} * 103.13244`)} * -2.865 - 2.865 - this`
                    ]
                },
                rightarm: {
                    rotation: [
                        `${MoLang.sin(`${MoLang.lifeTime()} * 76.776372`)} * 2.865 - this`,
                        "-5.73 - this",
                        `${MoLang.cos(`${MoLang.lifeTime()} * 103.13244`)} * 2.865 + 2.865 - this`
                    ]
                }
            }
        }
    ]
});
