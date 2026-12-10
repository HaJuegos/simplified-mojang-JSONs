import { createBPBiome } from "../../../builders/behaviors/biomes/BiomeTemplateBuilder";
import { BPBiomeComponents } from "../../../components/behaviors/biomes";

/**
 * Plantilla vanilla del bioma para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalBiomeBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const IceCavesBiomeTemplate = createBPBiome({
    idBiome: "minecraft:ice_caves",
    components: [
        new BPBiomeComponents.SetClimate({
            downfall: 0.0,
            snowAccumulation: [0.125, 0.5],
            temperature: 0.0
        }),
        new BPBiomeComponents.SetOverworldHeight({
            noiseType: "default"
        }),
        new BPBiomeComponents.SetTags({
            tags: [
                "caves",
                "ice_caves",
                "frozen",
                "overworld",
                "monster",
                "spawns_cold_variant_farm_animals",
                "spawns_cold_variant_frogs",
                "no_dirt",
                "no_granite",
                "hosted_ores",
                "intrusive_deposits",
                "no_glow_lichen"
            ]
        }),
        new BPBiomeComponents.SetSubsurfaceBuilder({
            builder: {
                type: "minecraft:noise_gradient",
                noiseDescriptor: {
                    name: "minecraft:ice_cave_gradient",
                    firstOctave: -4,
                    amplitudes: [1.0, 0.0, 1.0]
                },
                nonReplaceableBlocks: ["minecraft:bedrock"],
                noiseBlockSpecifiers: [
                    {
                        range: {
                            min: 0.50,
                            max: 0.70
                        },
                        block: "minecraft:calcite"
                    },
                    {
                        range: {
                            min: 0.30,
                            max: 0.50
                        },
                        block: "minecraft:packed_ice"
                    },
                    {
                        range: {
                            min: 0.20,
                            max: 0.30
                        },
                        block: "minecraft:calcite"
                    },
                    {
                        range: {
                            min: -0.50,
                            max: 0.20
                        },
                        block: "minecraft:packed_ice"
                    },
                    {
                        range: {
                            min: -0.60,
                            max: -0.50
                        },
                        block: "minecraft:calcite"
                    }
                ]
            }
        }),
        new BPBiomeComponents.SetSurfaceBuilder({
            builder: {
                type: "minecraft:noise_gradient",
                noiseDescriptor: {
                    name: "minecraft:ice_cave_gradient",
                    firstOctave: -4,
                    amplitudes: [1.0, 0.0, 1.0]
                },
                nonReplaceableBlocks: ["minecraft:bedrock"],
                noiseBlockSpecifiers: [
                    {
                        range: {
                            min: 0.50,
                            max: 0.70
                        },
                        block: "minecraft:calcite"
                    },
                    {
                        range: {
                            min: 0.30,
                            max: 0.50
                        },
                        block: "minecraft:packed_ice"
                    },
                    {
                        range: {
                            min: 0.20,
                            max: 0.30
                        },
                        block: "minecraft:calcite"
                    },
                    {
                        range: {
                            min: -0.50,
                            max: 0.20
                        },
                        block: "minecraft:packed_ice"
                    },
                    {
                        range: {
                            min: -0.60,
                            max: -0.50
                        },
                        block: "minecraft:calcite"
                    }
                ]
            }
        })
    ]
});
