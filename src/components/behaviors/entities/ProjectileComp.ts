import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BehaviorEntityComponentBuilder } from "../../../builders/behaviors/entities/EntityCompsBuilder";
import { BPComponent, BuiltComponent } from "../../../types/behaviors/entities/EntitiesComps";
import { EntityEffectTypes, EntityFilter, EntityFilterTrigger } from "../../../types/EntityFilters";

interface ProjectileData extends BPComponent {
    onHit?: OnHitTypes;
    anchor?: "origin" | "eye_height" | "middle";
    angleOffset?: number;
    catchFire?: boolean;
    critParticleOnHurt?: boolean;
    destroyOnHurt?: boolean;
    gravity?: number;
    hitNearestPassenger?: boolean;
    ignoredEntities?: (string | MinecraftEntityTypes)[];
    hitGroundSound?: string;
    hitSound?: string;
    homing?: boolean;
    inertia?: number;
    isDangerous?: boolean;
    isolatedPhysics?: boolean;
    lightning?: boolean;
    liquidInertia?: number;
    multipleTargets?: boolean;
    offset?: [number, number, number];
    onFireTime?: number;
    particle?: string;
    potionEffect?: number;
    power?: number;
    reflectImmunity?: number;
    reflectOnHurt?: boolean;
    shootSound?: string;
    shootTarget?: boolean;
    shouldBounce?: "no" | "if_invulnerable" | "if_no_damage_dealt";
    splashRange?: number;
    stopOnHurt?: boolean;
    uncertaintyBase?: number;
    uncertaintyMultiplier?: number;
    hitWater?: boolean;
}

interface OnHitTypes {
    arrowEffect?: {
        applyEffectToBlockingTargets: boolean;
    },
    catchFire?: {
        fireAffectedByGriefing?: boolean;
        onFireTime?: number;
    };
    definitionEvent?: DefinitionEventOnHitTypes;
    douseFire?: {};
    freezeOnHit?: FreezeOnHitTypes;
    grantXp?: GrantXpTypes;
    hurtOwner?: HurtOwnerTypes;
    ignite?: {},
    impactDamage?: ImpactDamageTypes;
    mobEffect?: MobEffectTypes;
    particleOnHit?: ParticleOnHitTypes;
    removeOnHit?: {};
    spawnAoeCloud?: SpawnCloudTypes;
    spawnChance?: SpawnChanceTypes;
    stickInGround?: {
        shakeTime?: number;
    };
    teleportOwner?: {};
    thrownPotionEffect?: {};
    windBurstOnHit?: {};
}

interface DefinitionEventOnHitTypes {
    affectProjectile?: boolean;
    affectShooter?: boolean;
    affectSplashArea?: boolean;
    affectTarget?: boolean;
    eventTrigger?: EntityFilterTrigger;
    splashArea?: number;
}

interface FreezeOnHitTypes {
    shape: "cube" | "sphere";
    size: number;
    snapToBlock: boolean;
}

interface GrantXpTypes {
    maxXP: number;
    minXP: number;
}

interface HurtOwnerTypes {
    ignite: boolean;
    knockback: boolean;
    ownerDamage: number;
}

interface ImpactDamageTypes {
    scaleDamageWithDifficulty?: boolean;
    applyKnockbackToBlockingTargets?: boolean;
    catchFire?: boolean;
    ceilPreCriticalDamage?: boolean;
    channeling?: boolean;
    damage?: {
        min: number;
        max: number;
    } | number,
    destroyOnHit?: boolean;
    destroyOnHitRequiresDamage?: boolean;
    filter?: string | EntityFilter | EntityFilter[];
    knockback?: boolean;
    maxCriticalDamage?: number;
    minCriticalDamage?: number;
    powerMultiplier?: number;
    setLastHurtRequiresDamage?: number;
    difficultyRandomization?: 'none' | 'additive' | 'multiplicative';
    deathMessageOverride?: string;
}

interface MobEffectTypes {
    effects: EffectsTypes[];
}

interface EffectsTypes {
    effect: string | EntityEffectTypes,
    amplifier: number;
    durationeasy: number | 'infinite';
    durationnormal: number | 'infinite';
    durationhard: number | 'infinite';
}

interface ParticleOnHitTypes {
    numParticles?: number;
    onEntityHit?: boolean;
    onOtherHit?: boolean;
    particleItemName?: {
        [key: string]: EntityFilter | EntityFilter[];
    },
    particleType?: string;
}

interface SpawnCloudTypes {
    affectOwner?: boolean;
    duration?: number;
    particle?: string;
    potion?: number;
    radius?: number;
    radiusOnUse?: number;
    reapplicationDelay?: number;
}

interface SpawnChanceTypes {
    onSpawn?: EntityFilterTrigger | EntityFilterTrigger[];
    firstSpawnChance?: number;
    firstSpawnCount?: number;
    secondSpawnChance?: number;
    secondSpawnCount?: number;
    spawnBaby?: boolean;
    spawnDefinition?: string | MinecraftEntityTypes;
}

export class SetProjectile extends BehaviorEntityComponentBuilder<ProjectileData, "minecraft:projectile"> {
    /**
     * 
     * @param {ProjectileData} params Parametros del componente.
     * @author HaJuegos - 28-09-2026
     * @constructor
     * @public
     */
    public constructor (params: ProjectileData) {
        super("minecraft:projectile", params);
    }

    /**
     * Metodo auxiliar publico rebuscado porque a mojang se le ocurrio la gran idea de poner minXP y cosas asi y por ende, me jode practicamente el formateador automatico, asi que tuve que buscar una solucion rebuscada al problema pq sino entonces, me muero, auxilio, estoy cansado y quiero dormir. En fin, el metodo lo que hace es que en vez de min_xp sea minXP como esta en el archivo vanilla. Todo eso para que en dias lo cambien, omg. Hola como estas? 
     * @returns {BuiltComponent} Devuelve el formateo correcto.
     * @author HaJuegos - 06-10-2026 
     * @override
     * @public
     */
    public override build(): BuiltComponent {
        const built = super.build();
        const projectile = built[this.idComp] as Record<string, unknown> | undefined;
        const onHit = projectile?.on_hit as Record<string, unknown> | undefined;
        const grantXp = onHit?.grant_xp as Record<string, unknown> | undefined;

        if (grantXp) {
            for (const key of ["maxXP", "minXP"] as const) {
                const snakeKey = key === "maxXP" ? "max_xp" : "min_xp";

                if (snakeKey in grantXp) {
                    grantXp[key] = grantXp[snakeKey];
                    delete grantXp[snakeKey];
                }
            }
        }

        return built;
    }
}