import { createRPAnimation } from "../../../builders/resources/animations/AnimationTemplateBuilder";
import { FormatVersionListAnims } from "../../../types/resources/animations/AnimationTemplate";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla de animaciones para la sobreescritura de las mismas. Sus datos base ya están definidos.
 * @author HaJuegos - 29-10-2026
 */
export const WolfAnimations = createRPAnimation({
    formatVersion: FormatVersionListAnims.v1_8_0,
    animations: [
        {
            idAnimation: "wolf.angry",
            loop: true,
            bones: {
                tail: {
                    rotation: [
                        0.0,
                        `${MoLang.isAngry()} ? -this : (math.cos(${MoLang.modifiedDistanceMoved()} * 38.17) * ${MoLang.modifiedMoveSpeed()} * 80.22 - this)`,
                        0.0
                    ]
                }
            }
        },
        {
            idAnimation: "wolf.baby_scaling",
            loop: true,
            bones: {
                head: {
                    position: [0.0, 1.0, -2.0],
                    scale: 1.6
                }
            }
        },
        {
            idAnimation: "wolf.head_rot_z",
            loop: true,
            bones: {
                head: {
                    rotation: [
                        0.0,
                        0.0,
                        `(${MoLang.isInterested()} ? (${MoLang.headRollAngle()} * 57.3) : 0) + (${MoLang.isShakingWetness()} ? variable.head_rot_z : 0) - this`
                    ]
                }
            }
        },
        {
            idAnimation: "wolf.leg_default",
            loop: true,
            bones: {
                leg0: {
                    rotation: [
                        `math.cos(${MoLang.modifiedDistanceMoved()} * 38.17) * 80.22 * ${MoLang.modifiedMoveSpeed()} - this`,
                        0.0,
                        0.0
                    ]
                },
                leg1: {
                    rotation: [
                        `math.cos(${MoLang.modifiedDistanceMoved()} * 38.17 + 180) * 80.22 * ${MoLang.modifiedMoveSpeed()} - this`,
                        0.0,
                        0.0
                    ]
                },
                leg2: {
                    rotation: [
                        `math.cos(${MoLang.modifiedDistanceMoved()} * 38.17 + 180) * 80.22 * ${MoLang.modifiedMoveSpeed()} - this`,
                        0.0,
                        0.0
                    ]
                },
                leg3: {
                    rotation: [
                        `math.cos(${MoLang.modifiedDistanceMoved()} * 38.17) * 80.22 * ${MoLang.modifiedMoveSpeed()} - this`,
                        0.0,
                        0.0
                    ]
                }
            }
        },
        {
            idAnimation: "wolf.setup",
            loop: true,
            bones: {
                body: {
                    position: ["-this", "-14 - this", "2.0 - this"],
                    rotation: ["90 - this", 0.0, 0.0]
                },
                leg0: {
                    position: ["-2.5 - this", "-16 - this", "7 - this"]
                },
                leg1: {
                    position: ["0.5 - this", "-16 - this", "7 - this"]
                },
                leg2: {
                    position: ["-2.5 - this", "-16 - this", "-4 - this"]
                },
                leg3: {
                    position: ["0.5 - this", "-16 - this", "-4 - this"]
                },
                tail: {
                    position: ["-1.0 - this", "-12 - this", "8.0 - this"]
                },
                upperbody: {
                    position: ["-1.0 - this", "-14 - this", "-3.0 - this"],
                    rotation: ["90 - this", 0.0, 0.0]
                }
            }
        },
        {
            idAnimation: "wolf.shaking",
            loop: true,
            bones: {
                body: {
                    rotation: [0.0, 0.0, "variable.body_rot_z - this"]
                },
                upperbody: {
                    rotation: [0.0, 0.0, "variable.upper_body_rot_z - this"]
                }
            }
        },
        {
            idAnimation: "wolf.sitting",
            loop: true,
            bones: {
                body: {
                    position: ["-this", "-18 - this", "-this"],
                    rotation: ["45.0 - this", 0.0, 0.0]
                },
                leg0: {
                    position: ["-2.5 - this", "-22 - this", "2 - this"],
                    rotation: ["270 - this", 0.0, 0.0]
                },
                leg1: {
                    position: ["0.5 - this", "-22 - this", "2 - this"],
                    rotation: ["270 - this", 0.0, 0.0]
                },
                leg2: {
                    position: ["-2.49 - this", "-17 - this", "-4 - this"],
                    rotation: ["333 - this", 0.0, 0.0]
                },
                leg3: {
                    position: ["0.51 - this", "-17 - this", "-4 - this"],
                    rotation: ["333 - this", 0.0, 0.0]
                },
                tail: {
                    position: ["-1.0 - this", "-21 - this", "6.0 - this"],
                    rotation: [0.0, 0.0, 0.0]
                },
                upperbody: {
                    position: ["-1.0 - this", "-16 - this", "-3.0 - this"],
                    rotation: ["72 - this", "-this", 0.0]
                }
            }
        },
        {
            idAnimation: "wolf.baby_sitting",
            loop: true,
            bones: {
                body: {
                    rotation: [-45, 0, 0],
                    position: [0, -2, -1]
                },
                leg0: {
                    rotation: [-90, 0, 180],
                    position: [0, -3.35, -2.5]
                },
                leg1: {
                    rotation: [-90, 0, 0],
                    position: [0, -3.35, -2.5]
                },
                leg2: {
                    rotation: [-35, 0, 0],
                    position: [0, -0.7, 0]
                },
                leg3: {
                    rotation: [-35, 0, 0],
                    position: [0, -0.7, 0]
                },
                tail: {
                    rotation: [5, 0, 0],
                    position: [0, -3.7, -1]
                },
                upperbody: {
                    rotation: ["72 - this", "-this", 0],
                    position: ["-1.0 - this", "-16 - this", "-3.0 - this"]
                }
            }
        },
        {
            idAnimation: "wolf.tail_default",
            loop: true,
            bones: {
                tail: {
                    rotation: [`${MoLang.tailAngle()} * 57.3 - this`, 0.0, "variable.tail_rot_z - this"]
                }
            }
        }
    ]
});




