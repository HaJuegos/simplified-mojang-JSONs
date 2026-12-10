import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { createBPEntity } from "../../../builders/behaviors/entities/EntityTemplateBuilder";
import { BPEntityComponents } from "../../../components/behaviors/entities";
import { EntityFilters } from "../../../utils/EntityFilters";
import { MoLang } from "../../../utils/MoLang";

/**
 * Plantilla vanilla del Cushion para la sobreescritura del mismo. Sus datos base ya estan definidos.
 * @type {FinalEntityBuilderTemplate}
 * @author HaJuegos - 09-12-2026
 */
export const CushionTemplate = createBPEntity({
    id: MinecraftEntityTypes.Cushion,
    description: {
        isSpawneable: false,
        isSummonable: true,
        isExperimental: true
    },
    componentsGroups: {},
    components: [
        new BPEntityComponents.SetNameable({ allowNameTagRenaming: false }),
        new BPEntityComponents.SetTypeFamily({
            family: ["cushion", "inanimate", "actor"]
        }),
        new BPEntityComponents.SetVariant({ value: 15 }),
        new BPEntityComponents.SetCollisionBox({ width: 0.999, height: 0.249 }),
        new BPEntityComponents.SetRideable({
            seatCount: 1,
            interactText: "action.interact.ride.cushion",
            dismountMode: "on_top_center",
            seats: [
                {
                    position: [0, 0.0625, 0],
                    rotateRiderBy: -90
                }
            ]
        }),
        new BPEntityComponents.SetHurtOnCondition({
            damageConditions: [
                {
                    filters: EntityFilters.inLava(),
                    cause: "lava",
                    damagePerTick: 4
                }
            ]
        }),
        new BPEntityComponents.SetConditionalBandwidthOptimization()
    ],
    events: {},
});
