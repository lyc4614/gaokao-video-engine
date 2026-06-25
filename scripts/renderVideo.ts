import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const outputDir = join(process.cwd(), "out");
const outputPath = join(outputDir, "city-recommendation.mp4");

mkdirSync(outputDir, { recursive: true });

const remotionCli = join(process.cwd(), "node_modules", "@remotion", "cli", "remotion-cli.js");

execFileSync(
  process.execPath,
  [remotionCli, "render", "src/index.ts", "CityRecommendation", outputPath],
  {
    stdio: "inherit"
  }
);
