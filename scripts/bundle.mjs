import { build } from "esbuild";

const common = {
    bundle: true,
    format: "esm",
    target: "es2020",
    sourcemap: true,
    packages: "external",
};

await build({
    ...common,
    platform: "neutral",
    entryPoints: ["src/index.ts"],
    outfile: "dist/index.js",
});

await build({
    ...common,
    platform: "node",
    entryPoints: ["src/exporttojson.ts"],
    outfile: "dist/exporttojson.js",
});

await build({
    ...common,
    platform: "node",
    entryPoints: ["src/bin/export-json.ts"],
    outfile: "dist/bin/export-json.js",
    banner: { js: "#!/usr/bin/env node" },
});