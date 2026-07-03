import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));

const compositionIds = new Set([
  "CityRecommendation",
  "UniversityReview",
  "SchoolSpotlight",
  "ProfessionalRanking",
  "AdmissionKnowledge",
  "NarrationVisual"
]);

interface RenderOptions {
  composition: string;
  outputPath: string;
  force: boolean;
}

const getOptionValue = (args: string[], name: string): string | undefined => {
  const prefix = `${name}=`;
  const inline = args.find((arg) => arg.startsWith(prefix));
  if (inline) {
    return inline.slice(prefix.length);
  }

  const index = args.indexOf(name);
  if (index >= 0) {
    return args[index + 1];
  }

  return undefined;
};

const resolveOutputPath = (value: string | undefined, composition: string): string => {
  const requested = value ?? join("out", `${composition}.mp4`);
  return isAbsolute(requested) ? requested : resolve(projectRoot, requested);
};

const parseRenderOptions = (args: string[]): RenderOptions => {
  const composition = getOptionValue(args, "--composition") ?? "CityRecommendation";
  if (!compositionIds.has(composition)) {
    throw new Error(
      `Unknown composition "${composition}". Expected one of: ${Array.from(compositionIds).join(", ")}.`
    );
  }

  return {
    composition,
    outputPath: resolveOutputPath(getOptionValue(args, "--output"), composition),
    force: args.includes("--force")
  };
};

const options = parseRenderOptions(process.argv.slice(2));
const outputDir = dirname(options.outputPath);

if (existsSync(options.outputPath) && !options.force) {
  console.error(
    `Output already exists: ${options.outputPath}\nPass --force to overwrite it, or choose a different --output path.`
  );
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

const remotionCli = join(projectRoot, "node_modules", "@remotion", "cli", "remotion-cli.js");
const entryPoint = join(projectRoot, "src", "index.ts");

execFileSync(
  process.execPath,
  [remotionCli, "render", entryPoint, options.composition, options.outputPath],
  {
    cwd: projectRoot,
    stdio: "inherit"
  }
);
