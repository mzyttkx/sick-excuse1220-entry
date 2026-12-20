// One Line: The Funniest Excuse for Calling in Sick
// Deterministically writes a single one-line entry (<= 160 characters)
// to entry.txt inside $OUTPUT_DIR (fallback $MAKEFUN_OUTPUT_DIR, else /output).

const ENTRY =
  "Sorry, I can't come in today — my body updated its terms and conditions overnight, and going to work is no longer supported.";

function getEnv(name: string): string | undefined {
  const deno = (globalThis as { Deno?: { env?: { get?: (key: string) => string | undefined } } }).Deno;
  const fromDeno = deno?.env?.get?.(name);
  if (fromDeno) return fromDeno;

  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  return proc?.env?.[name] || undefined;
}

async function main(): Promise<void> {
  const outputDir = getEnv("OUTPUT_DIR") || getEnv("MAKEFUN_OUTPUT_DIR") || "/output";

  const { mkdir, writeFile } = await import("node:fs/promises");
  const { join } = await import("node:path");

  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

await main();
