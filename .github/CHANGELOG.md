# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.33] - 2026-12-30

### Fixed

- The logic has been adjusted to make it easier to edit a BP loot table template during post-editing.

## [0.0.32] - 2026-12-26

### Fixed

- Hotfixes #2

## [0.0.31] - 2026-12-21

### Fixed

- HotFixes #1

## [0.0.30] - 2026-12-21

### Fixed

- New components for entities, blocks, and items for a BP.
- Various schema bug fixes and updates to parameters and values.
- Bug fixes related to post-editing and creation.

## [0.0.29] - 2026-12-13

### Fixed

- Minor adjustments to components of the BP.

## [0.0.28] - 2026-12-10

### Fixed

- Animation parameters, variables, and other elements that were missing—and that were only available in the vanilla files within the game—have been added.

## [0.0.27] - 2026-12-08

### Fixed

- The versioning and export controls for the final JSON file have been changed for the end user.
- The README has been updated to reflect the new implementation of the final JSON export.
- The vanilla types in the template files have been changed.
- The vanilla files have been updated to Minecraft version 26.70.
- Bug fixes related to the versioning of RenderControllers in an RP.
- Bug fixes related to variables in an RP entity.

## [0.0.26] - 2026-11-29

### Fixed

- Now, regarding the post-editing of vanilla entity templates: If a behavior component is added and/or modified with a new priority value, the entire final exported file automatically follows a numerical order to ensure that different priorities do not conflict with one another.
- Type corrections.

## [0.0.25] - 2026-11-15

### Fixed

- Published `.d.ts` files now resolve correctly under `moduleResolution: node16/nodenext`. Relative imports get explicit `.js` extensions after build, so exports no longer fall back to `any` ([#27](https://github.com/HaJuegos/simplified-mojang-JSONs/issues/27)).

## [0.0.24] - 2026-11-15

### Added

- Fixes have been made regarding the typing of BP Recipes.
- Fixes have been made regarding the compilation of a BP Recipe.
- Many general hotfixes have been applied to the vanilla templates because they were causing errors.

## [0.0.23] - 2026-11-15

### Added

- A reference to a missing enum related to the recipes in a BP is added.

## [0.0.22] - 2026-11-12

### Added

- Recursive changes to existing data in the base template are added during post-editing of the “add” parameter in BP Entities.

## [0.0.21] - 2026-11-9

### Added

- Bug fixes related to player.entity.json

## [0.0.20] - 2026-11-8

### Added

- Bug fixes related to animations and entities.

## [0.0.19] - 2026-11-7

### Added

- Bug fixes related to render controllers in post-editing.
- Minor tweaks to some templates.
- The SnakeCase class from the API is exposed.

## [0.0.18] - 2026-11-5

### Added

- Bug fixes related to render controllers in post-editing.

## [0.0.17] - 2026-11-5

### Added

- A minor hotfixes with render controllers.

## [0.0.16] - 2026-11-5

### Added

- A minor hotfixes with materials.

## [0.0.15] - 2026-11-4

### Added

- A minor hotfixes with animation controllers rp.

## [0.0.14] - 2026-11-3

### Added

- General fixes for post-editing changes to animation controllers.
- General fixes for post-editing changes to animations.
- General fixes for post-editing changes to attachables.
- General fixes for post-editing changes to client entity.

## [0.0.13] - 2026-11-2

### Added

- A minor correction of inconsistencies.

## [0.0.12] - 2026-11-2

### Added

- A minor correction of inconsistencies.

## [0.0.11] - 2026-11-2

### Added

- Fixes to animation controllers in post-editing.

## [0.0.10] - 2026-10-28

### Added

- General adjustments to some files.
- The base template for creating an Animation Controller in an RP is created.
- The base template for creating an Manifest in an RP is created.
- Updated to the official vanilla 26.60 files
- The parameters and logic required for post-editing an animation controller file in an RP are added.
- The base template for creating an Animation in an RP is created.
- The base template for creating an Attachable in an RP is created.
- Creating vanilla template files for animations, from JSON to TS.
- Creating vanilla template files for animation controllers, from JSON to TS.
- Creating vanilla template files for attachables, from JSON to TS.
- The base template for creating an Client Entity in an RP is created.
- Creating vanilla template files for an Client Entity, from JSON to TS.
- The base template for creating an Fog in an RP is created.
- Creating vanilla template files for an Fog, from JSON to TS.
- The base template for creating an entity.material in an RP is created.
- Creating vanilla template files for an entity.material, from JSON to TS.
- The base template for creating an Render Controller in an RP is created.
- Creating vanilla template files for an Render Controller, from JSON to TS.

## [0.0.9] - 2026-10-27

### Added

- Post-editing a base template for a new LootTable now includes the "remove" parameter, which allows you to remove a specific property without rewriting the entire template.
- Modules have been updated to MC version 26.60.

## [0.0.8] - 2026-10-27

### Added

- Implementation of additional missing vanilla feature templates.
- Implementation of additional missing vanilla feature rules templates.

## [0.0.7] - 2026-10-26

### Added

- The FormatVersion and SpawnCategory enums are now exposed when a new entity is created.
- The “pushable by entity” property has been removed from the TNT entity. It is not part of the vanilla file.

## [0.0.6] - 2026-10-26

### Added

- When adding a new component group to an entity during post-editing. This action clears all fixed data from the base template for no apparent reason.
- The “remove” argument has been added to post-editing to allow for faster removal of specific data from the base template in entities.

## [0.0.5] - 2026-10-26

### Added

- Changes can no longer be added to the base template when it is completely cleared in a LootTable template.
- Missing data in base template entities is no longer validated when dealing with vanilla files.

## [0.0.4] - 2026-10-25

### Added

- A minor fix

## [0.0.3] - 2026-10-25

### Added

- The EntityFilters class is now exposed to the API for use.
- The MoLang class is now exposed to the API for use.

## [0.0.2] - 2026-10-25

### Added

- In the BP manifest, the “language” parameter is no longer required.
- More vanilla dependencies for the modules were needed.

## [0.0.1] - 2026-10-25

### Added

- Initial public release of `simplified-mojang-jsons`.
- Support for Behavior Pack (BP) builders: Entities, Blocks, Items, Biomes, Dimensions, Recipes, Loot Tables, Feature Rules, Features, Spawn Rules, Dialogues, Trading, and Manifests.
- Modular exports for root components (`BPBiomeComponents`, `BPBlockComponents`, etc.).
- Pre-made vanilla template definitions.
- Automated TypeScript to JSON export script utility (`exporttojson`).
