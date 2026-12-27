// Variable root para obtener los componentes.
export { BPBiomeComponents } from "./components/behaviors/biomes";
export { BPBlockComponents } from "./components/behaviors/blocks";
export { BPDimensionComponents } from "./components/behaviors/dimensions";
export { BPEntityComponents } from "./components/behaviors/entities";
export { BPItemComponents } from "./components/behaviors/items";
export { BPSpawnRuleComponents } from "./components/behaviors/spawnRules";


// Variable root de plantillas pre-creadas para editar.
export { BPBiomeTemplates } from "./templates/behaviors/biomes";
export { BPEntityTemplates } from "./templates/behaviors/entities";
export { BPFeatureTemplates } from "./templates/behaviors/features";
export { BPFeatureRuleTemplates } from "./templates/behaviors/featureRules";
export { BPLootTableTemplates } from "./templates/behaviors/lootTables";
export { BPRecipeTemplates } from "./templates/behaviors/recipes";
export { BPSpawnRuleTemplates } from "./templates/behaviors/spawnRules";
export { BPTradingTemplates } from "./templates/behaviors/trading";

export { RPAnimationTemplates } from "./templates/resources/animations";
export { RPAnimationControllerTemplates } from "./templates/resources/animationControllers";
export { RPAttachableTemplates } from "./templates/resources/attachables";
export { RPClientEntityTemplates } from "./templates/resources/entity";
export { RPFogTemplates } from "./templates/resources/fogs";
export { RPMaterialTemplates } from "./templates/resources/materials";
export { RPRenderControllerTemplates } from "./templates/resources/renderControllers";


// Exportacion de plantillas para la creacion custom.
export { createBPManifest } from "./builders/behaviors/ManifestTemplateBuilder";

export { createBPAnimController } from "./builders/behaviors/animControllers/AnimControllerTemplateBuilder";
export { createBPBiome } from "./builders/behaviors/biomes/BiomeTemplateBuilder";
export { createBPBlock } from "./builders/behaviors/blocks/BlockTemplateBuilder";
export { createBPDialogue } from "./builders/behaviors/dialogues/DialogueTemplateBuilder";
export { createBPDimension } from "./builders/behaviors/dimensions/DimensionTemplateBuilder";
export { createBPEntity } from "./builders/behaviors/entities/EntityTemplateBuilder";
export { createBPFeature } from "./builders/behaviors/features/FeatureTemplateBuilder";
export { createBPFeatureRule } from "./builders/behaviors/featureRules/FeatureRuleTemplateBuilder";
export { createBPItemCatalog } from "./builders/behaviors/itemCatalog/ItemCatalogTemplateBuilder";
export { createBPItem } from "./builders/behaviors/items/ItemsTemplateBuilder";
export { createBPLootTable } from "./builders/behaviors/lootTables/LootTablesTemplateBuilder";
export { createBPRecipe } from "./builders/behaviors/recipes/RecipeTemplateBuilder";
export { createBPSpawnRule } from "./builders/behaviors/spawnRules/SpawnRuleTemplateBuilder";
export { createBPTrading } from "./builders/behaviors/trading/TradingTemplateBuilder";


export { createRPManifest } from "./builders/resources/ManifestTemplateBuilder";

export { createRPAnimation } from "./builders/resources/animations/AnimationTemplateBuilder";
export { createRPAnimController } from "./builders/resources/animControllers/AnimControllerTemplateBuilder";
export { createRPAttachable } from "./builders/resources/attachables/AttachableTemplateBuilder";
export { createRPEntityClient } from "./builders/resources/entities/EntityTemplateBuilder";
export { createRPFog } from "./builders/resources/fogs/FogTemplateBuilder";
export { createRPEntityMaterial } from "./builders/resources/materials/entity/MaterialEntityTemplateBuilder";
export { createRPRenderController } from "./builders/resources/renderControllers/RenderControllerTemplateBuilder";


// Tipados necesarios para las plantillas de creacion custom.
export type { BPFinalDefinitionManifest } from "./types/behaviors/ManifestTemplate";

export type { BPAnimControllerFinalDefinition } from "./types/behaviors/animContollers/AnimControllerTemplate";
export type { BPBiomeOverride, BPBiomeDefinition, BPBiomeTemplateInstance } from "./types/behaviors/biomes/BiomeTemplate";
export type { BPBlockDefinition, BPBlockOverride, BPBlockOverrideInstance } from "./types/behaviors/blocks/BlockTemplate";
export type { BPDialogueDefinition } from "./types/behaviors/dialogues/DialogueTemplate";
export type { BPDimensionDefinition, BPDimensionOverride, BPDimensionTemplateInstance } from "./types/behaviors/dimensions/DimensionTemplate";
export type { BPEntitiesTemplateDef, BPEntitiesTemplateOverride } from "./types/behaviors/entities/EntitiesTemplate";
export type { BPFeatureOverride, BPFeatureDefinition } from "./types/behaviors/features/FeatureTemplate";
export type { BPFeatureRuleDefinition, BPFeatureRuleOverride } from "./types/behaviors/featureRules/FeatureRuleTemplate";
export type { BPItemCatalogDefinition, BPItemCatalogTemplateInstance, BPItemCatalogOverride } from "./types/behaviors/itemCatalog/ItemCatalogTemplate";
export type { BPItemDefinition, BPItemDefinitionOver, BPItemTemplateInstance } from "./types/behaviors/items/ItemsTemplate";
export type { BPLootTableTemplateDef, BPLootTableFinalOverDefinition, BPLootTableTemplateOver } from "./types/behaviors/lootTables/LootTablesTemplate";
export type { BPRecipeDefinition, BPRecipeOverrideDefinition } from "./types/behaviors/recipes/RecipeTemplate";
export type { BPSpawnRuleDefinition, BPSpawnRuleOverride, BPSpawnRuleTemplateInstance } from "./types/behaviors/spawnRules/SpawnRuleTemplate";
export type { BPTradingDefinition, BPTradingOverInstance, BPTradingOverride } from "./types/behaviors/trading/TradingTemplate";


export type { RPManifestDefinition } from "./types/resources/ManifestTemplate";

export type { RPAnimationDefinition, RPAnimationOverride } from "./types/resources/animations/AnimationTemplate";
export type { RPAnimControllerDefinition, RPAnimControllerOverride } from "./types/resources/animControllers/AnimControllerTemplate";
export type { RPAttachableDefinition, RPAttachableOverride } from "./types/resources/attachables/AttachableTemplate";
export type { RPEntityClientDefinition, RPEntityClientOverride } from "./types/resources/entity/EntityTemplate";
export type { RPFogDefinition, RPFogOverride } from "./types/resources/fogs/FogTemplate";
export type { RPEntityMaterialDefinition, RPEntityMaterialOverride } from "./types/resources/materials/entity/MaterialEntityTemplates";
export type { RPRenderControllerDefinition, RPRenderControllerOverride } from "./types/resources/renderControllers/RenderControllerTemplate";


// Tipados necesarios externos
export { FormatVersionAnimControllerList } from "./types/behaviors/animContollers/AnimControllerTemplate";
export { SpawnCategoryEntities, FormatVersionEntities } from "./types/behaviors/entities/EntitiesEnums";
export { TypeRecipesVanillaEnums } from "./types/behaviors/recipes/RecipeTemplate";
export { FeatureListTypes } from "./types/behaviors/features/FeatureTemplate";

export { FormatVersionListAnims } from "./types/resources/animations/AnimationTemplate";
export { FormatVersionAttachList } from "./types/resources/attachables/AttachableTemplate";
export { FormatVersionListEntities } from "./types/resources/entity/EntityTemplate";
export { FormatVersionListFog } from "./types/resources/fogs/FogTemplate";
export { FormatVersionRenderList } from "./types/resources/renderControllers/RenderControllerTemplate";


// Otras exportaciones de la API.
export { EntityFilters } from './utils/EntityFilters';
export { MoLang } from './utils/MoLang';
export { SnakeCase } from './utils/SnakeCase';