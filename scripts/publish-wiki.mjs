#!/usr/bin/env node
/**
 * Publica las páginas de `wiki/` en la wiki de GitHub del repositorio.
 *
 * Requisito: la wiki debe estar inicializada. GitHub no crea el repositorio
 * `.wiki.git` con un push; hay que crear la primera página una vez desde:
 *   https://github.com/<owner>/<repo>/wiki  ->  "Create the first page"
 *
 * Uso:
 *   npm run wiki:publish
 */
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const wikiDir = join(repoRoot, "wiki");

function run(args, options = {}) {
  return execFileSync("git", args, { cwd: repoRoot, encoding: "utf8", ...options }).trim();
}

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

let origin;
try {
  origin = run(["remote", "get-url", "origin"]);
} catch {
  fail("No encontré el remoto `origin`. Ejecuta el script dentro del repositorio.");
}

const match = origin.match(/github\.com[:/]([^/]+)\/([^/]+?)(?:\.git)?$/i);
if (!match) fail(`El remoto origin no parece de GitHub: ${origin}`);

const [, owner, repo] = match;
const wikiUrl = `https://github.com/${owner}/${repo}.wiki.git`;
const wikiPageUrl = `https://github.com/${owner}/${repo}/wiki`;

console.log(`\n📚 Publicando wiki de ${owner}/${repo}`);
console.log(`   Origen:  ${wikiDir}`);
console.log(`   Destino: ${wikiUrl}\n`);

const temp = mkdtempSync(join(tmpdir(), `${repo}-wiki-`));

try {
  try {
    execFileSync("git", ["clone", wikiUrl, temp], { stdio: "inherit" });
  } catch {
    fail(
      [
        "La wiki todavía no existe en GitHub (el repositorio .wiki.git no está inicializado).",
        "",
        "GitHub exige crear la primera página desde la web antes de aceptar pushes:",
        `  1. Abre ${wikiPageUrl}`,
        '  2. Pulsa "Create the first page" y guarda cualquier contenido.',
        "  3. Vuelve a ejecutar: npm run wiki:publish",
      ].join("\n"),
    );
  }

  const pages = readdirSync(wikiDir).filter((file) => file.endsWith(".md"));
  if (pages.length === 0) fail(`No hay páginas .md en ${wikiDir}`);

  for (const page of pages) {
    cpSync(join(wikiDir, page), join(temp, page));
  }
  console.log(`\n✔ ${pages.length} páginas copiadas: ${pages.join(", ")}\n`);

  execFileSync("git", ["add", "-A"], { cwd: temp, stdio: "inherit" });

  const diff = spawnSync("git", ["diff", "--cached", "--quiet"], { cwd: temp });
  if (diff.status === 0) {
    console.log("✔ La wiki ya está actualizada. No hay cambios para publicar.\n");
    process.exit(0);
  }

  const shortSha = run(["rev-parse", "--short", "HEAD"]);
  execFileSync("git", ["commit", "-m", `docs(wiki): publicar páginas desde ${shortSha}`], {
    cwd: temp,
    stdio: "inherit",
  });
  execFileSync("git", ["push", "origin", "HEAD"], { cwd: temp, stdio: "inherit" });

  console.log(`\n✔ Wiki publicada: ${wikiPageUrl}\n`);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
