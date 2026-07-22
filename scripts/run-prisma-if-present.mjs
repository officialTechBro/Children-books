import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const schemaPath = "prisma/schema.prisma";

if (!existsSync(schemaPath)) {
  console.info(
    `Skipping Prisma ${process.argv.slice(2).join(" ")}: ${schemaPath} is introduced in the database phase.`,
  );
  process.exit(0);
}

const command = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(command, ["prisma", ...process.argv.slice(2)], {
  stdio: "inherit",
  shell: false,
});

process.exit(result.status ?? 1);
