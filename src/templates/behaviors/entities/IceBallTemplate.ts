import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { SpawnCategoryEntities } from "../../../types/behaviors/entities/EntitiesEnums";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Ice Ball para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const IceBallTemplate = createBPEntity({
    id: MinecraftEntityTypes.IceBall,
    description: {
        spawnCategory: SpawnCategoryEntities.Misc,
        isSpawneable: false,
        isSummonable: true
    },
    componentsGroups: {},
    components: [
        new BPEntityComponents.SetTypeFamily({
            family: ["projectile", "ice_ball"]
        }),
        new BPEntityComponents.SetCollisionBox({ height: 0.25, width: 0.25 }),
        new BPEntityComponents.SetConditionalBandwidthOptimization({
            defaultValues: {
                maxDroppedTicks: 7,
                maxOptimizedDistance: 100,
                useMotionPredictionHints: true
            }
        }),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetProjectile({
            anchor: "eye_height",
            angleOffset: 0,
            offset: [0, -0.1, 0],
            onHit: {
                impactDamage: {
                    applyKnockbackToBlockingTargets: true,
                    damage: { min: 0, max: 0 },
                    powerMultiplier: 1.3,
                    ceilPreCriticalDamage: true,
                    knockback: true,
                    deathMessageOverride: "death.attack.thrown"
                },
                particleOnHit: {
                    numParticles: 6,
                    onOtherHit: true,
                    onEntityHit: true,
                    particleType: "iceballbreak"
                },
                removeOnHit: {}
            },
            gravity: 0.03,
            hitSound: "land",
            power: 1.5,
            isolatedPhysics: false
        }),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetPushableByBlock()
    ],
    events: {},
});
