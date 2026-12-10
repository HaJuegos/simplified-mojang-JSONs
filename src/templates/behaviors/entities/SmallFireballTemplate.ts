import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Small Fireball para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const SmallFireballTemplate = createBPEntity({
    id: MinecraftEntityTypes.SmallFireball,
    description: { isSpawneable: false, isSummonable: false },
    componentsGroups: {},
    components: [
        new BPEntityComponents.SetTypeFamily({
            family: ["projectile", "small_fireball"]
        }),
        new BPEntityComponents.SetCollisionBox({ height: 0.31, width: 0.31 }),
        new BPEntityComponents.SetConditionalBandwidthOptimization({
            defaultValues: {
                maxDroppedTicks: 7,
                maxOptimizedDistance: 80,
                useMotionPredictionHints: true
            }
        }),
        new BPEntityComponents.SetDimensionBound(),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetProjectile({
            anchor: "middle",
            gravity: 0,
            inertia: 1,
            liquidInertia: 1,
            onHit: {
                catchFire: { fireAffectedByGriefing: true },
                removeOnHit: {},
                impactDamage: {
                    applyKnockbackToBlockingTargets: true,
                    catchFire: true,
                    damage: { min: 5, max: 5 },
                    knockback: true
                }
            },
            offset: [0, 0.5, 0],
            reflectOnHurt: true,
            power: 1.3,
            uncertaintyBase: 10,
            isolatedPhysics: false
        }),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetPushableByBlock()
    ],
    events: {},
});
