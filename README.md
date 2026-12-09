# 🛠️ Simplified Mojang JSONs

> [!WARNING]
> ⚠️ **WORK IN PROGRESS!** ⚠️
> This repository is constantly evolving and undergoing active updates, so some features or simplified methods may be missing or not yet implemented. Please keep this in mind when using it!

> [!WARNING]
> 🌐 **COMMENTS IN SPANISH!** 🌐
> All code comments in this repository are written in **Spanish** and I do not plan to translate them. Identifiers, documentation and public API names are in English.

A lightweight tool to mass-modify and update vanilla JSON files with automated/manual TypeScript export. Say goodbye to tedious bulk updates when vanilla changes break your custom setup—and hello to a cleaner, smarter way to script JSON addons.

## Install

Install the package in your project root:

```bash
npm install -D simplified-mojang-jsons@latest
```

Or using `pnpm`:

```bash
pnpm add -D simplified-mojang-jsons@latest
```

---

## Build Setup

Add the export script to your `package.json`:

```json
"scripts": {
    "export:json": "smj-export-json --input test --output export"
}
```

---

## How to Use

### Via CLI

1. Place your TypeScript (`.ts`) template files inside the input directory (`test/` by default, or whatever path you pass to `--input`).
2. Run the script to compile your templates and output clean, formatted vanilla JSON files into the output directory (`export/` by default):

```bash
npm run export:json
```

Or using `pnpm`:

```bash
pnpm export:json
```

### Programmatic Usage

If you prefer to trigger exports from your own build script or tooling, import `ExportToJsonManager`:

```ts
import { ExportToJsonManager } from "simplified-mojang-jsons/exporttojson";

ExportToJsonManager.exportTemplatesToJson({
    inputDir: "test",
    outDir: "export",
    projectRoot: process.cwd(),
});
```

> **Note:** This CLI/manager workflow replaces the legacy approach of manually copying `scripts/generatejsons.ts` into each project.

---

### CLI Options

```bash
--project-root <dir>
--tsconfig <file>
--typecheck / --no-typecheck
-h / --help
```

---

## Available Modules & Components

The API is split up into several handy modules, components, and pre-made templates to fit whatever your development workflow needs. Here is what's currently available out of the box:

> [!NOTE]
> **⚠️ Vanilla Templates Notice:** Some pre-made vanilla templates might not be 100% valid or fully functional out of the box in the game due to Minecraft updates or internal structure shifts. Feel free to modify them once they are exported into their final format or tweak them directly in your code!

> [!NOTE]
> The wrapped modules might not have _every_ single edge case fully mapped out just yet. I'll be adding the rest and keeping things updated to make your dev experience as smooth as possible.

### 1. Custom Builders (`create...`)

Functions designed to programmatically build, structure, and customize your behavior pack JSONs using TypeScript type support and OOP:

```ts
import {
    // BP Manifest
    createBPManifest,

    // BP Stuff's
    createBPAnimController,
    createBPBiome,
    createBPBlock,
    createBPDialogue,
    createBPDimension,
    createBPEntity,
    createBPFeature,
    createBPFeatureRule,
    createBPItemCatalog,
    createBPItem,
    createBPLootTable,
    createBPRecipe,
    createBPSpawnRule,
    createBPTrading,
} from "simplified-mojang-jsons";
```

### 2. Root Components (`...Components`)

Modular configurations and property wrappers to fine-tune specific behavior features:

- **`BPBiomeComponents`**: Manage biome-specific components like fog, lighting, and sound settings.
- **`BPBlockComponents`**: Handle block traits, collision boxes, creative categories, and component definitions.
- **`BPDimensionComponents`**: Configure custom dimension behaviors and environment rules.
- **`BPEntityComponents`**: Set up entity components such as movement, component groups, and event triggers.
- **`BPItemComponents`**: Define custom item behaviors, hand actions, and attributes.
- **`BPSpawnRuleComponents`**: Adjust spawning conditions, mob caps, and herd rules.

```ts
import {
    BPBiomeComponents,
    BPBlockComponents,
    BPDimensionComponents,
    BPEntityComponents,
    BPItemComponents,
    BPSpawnRuleComponents,
} from "simplified-mojang-jsons";
```

### 3. Pre-made Templates (`...Templates`)

Ready-to-use base vanilla templates that you can quickly override, modify, and export:

- **`BPBiomeTemplates`**: Base vanilla biome configurations.
- **`BPEntityTemplates`**: Base vanilla entity files ready for modification.
- **`BPFeatureTemplates` & `BPFeatureRuleTemplates`**: World generation and feature rule blueprints.
- **`BPLootTableTemplates`**: Standard loot tables for blocks, entities, and fishing.
- **`BPRecipeTemplates`**: Crafting and smelting recipe templates.
- **`BPSpawnRuleTemplates`**: Default mob spawn rules.
- **`BPTradingTemplates`**: Villager and wandering trader trade offers.

```ts
import {
    BPBiomeTemplates,
    BPEntityTemplates,
    BPFeatureTemplates,
    BPFeatureRuleTemplates,
    BPLootTableTemplates,
    BPRecipeTemplates,
    BPSpawnRuleTemplates,
    BPTradingTemplates,
} from "simplified-mojang-jsons";
```

## Contributing

Got an idea, found a bug, or want to add support for missing vanilla JSON schemas or components? Contributions are more than welcome!

- **Getting Started:** Please check out our [Contributing Guide](.github/CONTRIBUTING.md) before opening a pull request.
- **Community Guidelines:** Be kind and respectful. See our [Code of Conduct](.github/CODE_OF_CONDUCT.md).
- **Security:** To report a security vulnerability, please follow the steps in our [Security Policy](.github/SECURITY.md).
- **Releases:** Check what's new in each update in the [Changelog](.github/CHANGELOG.md).

---

## Author & License

Developed by **[HaJuegos](https://github.com/HaJuegos)**.

This project is licensed under the **[MIT License](LICENSE.md)** — free to use, modify, and distribute in your own Minecraft Bedrock projects.
