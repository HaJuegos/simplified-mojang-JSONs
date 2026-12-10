import { createRPFog } from "../../../builders/resources/fogs/FogTemplateBuilder";
import { FormatVersionListFog } from "../../../types/resources/fogs/FogTemplate";

/**
 * Plantilla vanilla del fog para la sobreescritura del mismo. Sus datos base ya están definidos.
 * @author HaJuegos - 10-12-2026
 */
export const IceCavesFogSetting = createRPFog({
    formatVersion: FormatVersionListFog.MostRecent,
    idFog: "minecraft:fog_ice_caves",
    distance: {
        air: {
            fogStart: 0.1,
            fogEnd: 1.0,
            fogColor: "#14559b",
            renderDistanceType: "render"
        },
        weather: {
            fogStart: 0.1,
            fogEnd: 0.7,
            fogColor: "#14559b",
            renderDistanceType: "render"
        },
        water: {
            fogStart: 0.0,
            fogEnd: 60.0,
            fogColor: "#14559b",
            renderDistanceType: "fixed",
            transitionFog: {
                initFog: {
                    fogStart: 0.0,
                    fogEnd: 0.01,
                    fogColor: "#14559b",
                    renderDistanceType: "fixed"
                },
                minPercent: 0.25,
                midSeconds: 5,
                midPercent: 0.6,
                maxSeconds: 30
            }
        }
    },
    volumetric: {
        density: {
            air: {
                maxDensity: 0.05,
                zeroDensityHeight: 320.0,
                maxDensityHeight: 320.0
            }
        },
        mediaCoefficients: {
            air: {
                scattering: [0.02, 0.02, 0.02],
                absorption: [0.0, 0.0, 0.0]
            }
        },
        henyeyGreensteinG: {
            air: { henyeyGreensteinG: 0.3 }
        }
    }
});
