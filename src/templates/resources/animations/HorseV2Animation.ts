import { createRPAnimation } from "../../../builders/resources/animations/AnimationTemplateBuilder";
import { FormatVersionListAnims } from "../../../types/resources/animations/AnimationTemplate";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla de animaciones para la sobreescritura de las mismas. Sus datos base ya están definidos.
 * @author HaJuegos - 29-10-2026
 */
export const HorseV2Animation = createRPAnimation({
    formatVersion: FormatVersionListAnims.v1_8_0,
    animations: [
        {
            idAnimation: "horse.v2.baby_transform",
            loop: true,
            bones: {
                body: {
                    position: [0.0, `11 * ((0.0625 - ${MoLang.modelScale()}) * 16.0)`, 0.0]
                },
                head: {
                    scale: `1.0 + 0.5 * (1.0 - (${MoLang.modelScale()} * 16.0))`
                },
                leg1a: {
                    position: [0.0, `11 * ((0.0625 - ${MoLang.modelScale()}) * 16.0)`, 0.0],
                    scale: [1.0, `1.0 + ((0.0625 - ${MoLang.modelScale()}) * 16.0)`, 1.0]
                },
                leg2a: {
                    position: [0.0, `(11 * ((0.0625 - ${MoLang.modelScale()}) * 16.0))`, 0.0],
                    scale: [1.0, `1.0 + ((0.0625 - ${MoLang.modelScale()}) * 16.0)`, 1.0]
                },
                leg3a: {
                    position: [0.0, `11 * ((0.0625 - ${MoLang.modelScale()}) * 16.0)`, 0.0],
                    scale: [1.0, `1.0 + ((0.0625 - ${MoLang.modelScale()}) * 16.0)`, 1.0]
                },
                leg4a: {
                    position: [0.0, `11 * ((0.0625 - ${MoLang.modelScale()}) * 16.0)`, 0.0],
                    scale: [1.0, `1.0 + ((0.0625 - ${MoLang.modelScale()}) * 16.0)`, 1.0]
                },
                mane: {
                    position: [0.0, `11 * ((0.0625 - ${MoLang.modelScale()}) * 16.0)`, 0.0]
                },
                neck: {
                    position: [0.0, `11 * ((0.0625 - ${MoLang.modelScale()}) * 16.0)`, 0.0]
                }
            }
        },
        {
            idAnimation: "horse.v2.eat",
            loop: true,
            bones: {
                mane: {
                    position: [0.0, `-${MoLang.variable("eat_anim")}`, `${MoLang.variable("eat_anim")} * -2.0`],
                    rotation: [
                        `${MoLang.variable("eat_anim")} * (110.0 + ${MoLang.sin(`(${MoLang.lifeTime()} * 20.0) * 57.3`)} * 2.86)`,
                        0.0,
                        0.0
                    ]
                },
                neck: {
                    position: [0.0, `-${MoLang.variable("eat_anim")}`, `${MoLang.variable("eat_anim")} * -2.0`],
                    rotation: [
                        `${MoLang.variable("eat_anim")} * (110.0 + ${MoLang.sin(`(${MoLang.lifeTime()} * 20.0) * 57.3`)} * 2.86)`,
                        0.0,
                        0.0
                    ]
                }
            }
        },
        {
            idAnimation: "horse.v2.setup",
            loop: true,
            bones: {
                body: {
                    position: [0.0, MoLang.variable("y_adjust"), 0.0]
                },
                ear1: {
                    rotation: ["-this", 0.0, 0.0]
                },
                ear2: {
                    rotation: ["-this", 0.0, 0.0]
                },
                head: {
                    rotation: ["-this", 0.0, 0.0]
                },
                headsaddle: {
                    rotation: ["-this", 0.0, 0.0]
                },
                leg1a: {
                    position: [0.0, MoLang.variable("y_adjust"), 0.0]
                },
                leg2a: {
                    position: [0.0, MoLang.variable("y_adjust"), 0.0]
                },
                leg3a: {
                    position: [0.0, MoLang.variable("y_adjust"), 0.0]
                },
                leg4a: {
                    position: [0.0, MoLang.variable("y_adjust"), 0.0]
                },
                mane: {
                    position: [0.0, "-7.0 - this + variable.y_adjust", "-7.95 - this"],
                    rotation: [MoLang.variable("head_x_rot"), MoLang.headYRotation(20), 0.0]
                },
                muleearl: {
                    rotation: ["-this", 0.0, 0.0]
                },
                muleearr: {
                    rotation: ["-this", 0.0, 0.0]
                },
                neck: {
                    position: [0.0, "-7.0 - this + variable.y_adjust", "-8.0 - this"],
                    rotation: [MoLang.variable("head_x_rot"), MoLang.headYRotation(20), 0.0]
                },
                saddlemouthl: {
                    rotation: ["-this", 0.0, 0.0]
                },
                saddlemouthline: {
                    position: [0.0, "-7.0 - this", "-8.0 - this"],
                    rotation: ["variable.head_x_rot - this", MoLang.headYRotation(20), 0.0]
                },
                saddlemouthliner: {
                    position: [0.0, "-7.0 - this", "-8.0 - this"],
                    rotation: ["variable.head_x_rot - this", MoLang.headYRotation(20), 0.0]
                },
                saddlemouthr: {
                    rotation: ["-this", 0.0, 0.0]
                },
                umouth: {
                    rotation: ["-this", 0.0, 0.0]
                }
            }
        },
        {
            idAnimation: "horse.v2.stand",
            loop: true,
            bones: {
                bag1: {
                    position: [0.0, `${MoLang.variable("stand_anim")} * -2.5`, `${MoLang.variable("stand_anim")} * 4.0`]
                },
                bag2: {
                    position: [0.0, `${MoLang.variable("stand_anim")} * -2.5`, `${MoLang.variable("stand_anim")} * 4.0`]
                },
                body: {
                    rotation: [`${MoLang.variable("stand_anim")} * -45.0`, 0.0, 0.0]
                },
                leg1a: {
                    rotation: [`5.0 * ${MoLang.variable("stand_anim")}`, 0.0, 0.0]
                },
                leg2a: {
                    rotation: [`5.0 * ${MoLang.variable("stand_anim")}`, 0.0, 0.0]
                },
                leg3a: {
                    position: [0.0, "variable.stand_anim * -this", `${MoLang.variable("stand_anim")} * 4.0`],
                    rotation: [
                        `(-60.0 + ${MoLang.cos(`(${MoLang.lifeTime()} * 20.0) * 34.38`)} * 57.3) * ${MoLang.variable("stand_anim")}`,
                        0.0,
                        0.0
                    ]
                },
                leg4a: {
                    position: [0.0, "variable.stand_anim * -this", `${MoLang.variable("stand_anim")} * 4.0`],
                    rotation: [
                        `(-60.0 - ${MoLang.cos(`(${MoLang.lifeTime()} * 20.0) * 34.38`)} * 57.3) * ${MoLang.variable("stand_anim")}`,
                        0.0,
                        0.0
                    ]
                },
                mane: {
                    position: [0.0, `${MoLang.variable("stand_anim")} * 11.0`, `${MoLang.variable("stand_anim")} * 7.0`],
                    rotation: [
                        "variable.stand_anim * (15.0 + variable.head_x_rot) + variable.base_head_angle - this",
                        `(variable.stand_anim + variable.inverse_max_stand_eat) * ${MoLang.headYRotation(20)} - this`,
                        0.0
                    ]
                },
                neck: {
                    position: [0.0, `${MoLang.variable("stand_anim")} * 11.0`, `${MoLang.variable("stand_anim")} * 7.0`],
                    rotation: [
                        "variable.stand_anim * (15.0 + variable.head_x_rot) + variable.base_head_angle - this",
                        `(variable.stand_anim + variable.inverse_max_stand_eat) * ${MoLang.headYRotation(20)} - this`,
                        0.0
                    ]
                },
                saddlemouthline: {
                    position: [0.0, `${MoLang.variable("stand_anim")} * 11.0`, `${MoLang.variable("stand_anim")} * 7.0`]
                },
                saddlemouthliner: {
                    position: [0.0, `${MoLang.variable("stand_anim")} * 11.0`, `${MoLang.variable("stand_anim")} * 7.0`]
                },
                taila: {
                    rotation: ["variable.stand_anim * 80.0 + (1.0 - variable.stand_anim) * 25.0 - this", 0.0, 0.0]
                }
            }
        },
        {
            idAnimation: "horse.v2.tail",
            loop: true,
            bones: {
                taila: {
                    rotation: [0.0, `${MoLang.cos(`${MoLang.lifeTime()} * 802.0`)} * 57.3`, 0.0]
                }
            }
        },
        {
            idAnimation: "horse.v2.walk",
            loop: true,
            bones: {
                bag1: {
                    rotation: [`${MoLang.variable("leg_x_rot_anim")} / 5.0`, 0.0, 0.0]
                },
                bag2: {
                    rotation: [`-${MoLang.variable("leg_x_rot_anim")} / 5.0`, 0.0, 0.0]
                },
                leg1a: {
                    rotation: [
                        `(-${MoLang.variable("leg_stand_factor")} * 28.6 * ${MoLang.modifiedMoveSpeed()}) * (1.0 - ${MoLang.variable("stand_anim")})`,
                        0.0,
                        0.0
                    ]
                },
                leg2a: {
                    rotation: [
                        `(${MoLang.variable("leg_stand_factor")} * 28.6 * ${MoLang.modifiedMoveSpeed()}) * (1.0 - ${MoLang.variable("stand_anim")})`,
                        0.0,
                        0.0
                    ]
                },
                leg3a: {
                    rotation: [`${MoLang.variable("leg_x_rot_anim")} * (1.0 - ${MoLang.variable("stand_anim")})`, 0.0, 0.0]
                },
                leg4a: {
                    rotation: [`-${MoLang.variable("leg_x_rot_anim")} * (1.0 - ${MoLang.variable("stand_anim")})`, 0.0, 0.0]
                }
            }
        }
    ]
});




