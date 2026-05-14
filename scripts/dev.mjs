/**
 * Arranca `next dev` na primeira porta livre a partir de DEV_PORT (ou 7000),
 * com hostname configurável (por defeito **0.0.0.0**, igual ao `next dev` — `http://localhost:PORT` no browser).
 *
 * Por defeito usa **Webpack** (`--webpack`) — em muitos Macs o Turbopack do `next dev` dispara
 * CPU/RAM e pode levar a engasgamentos com o Cursor aberto. Para voltar ao Turbopack:
 * `DEV_TURBOPACK=1 npm run dev` ou `npm run dev:turbo`.
 *
 * Variáveis: DEV_PORT, PORT (preferência DEV_PORT), DEV_HOSTNAME, DEV_TURBOPACK.
 */
import net from "node:net";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import process from "node:process";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(root, "package.json"));
const nextBin = require.resolve("next/dist/bin/next");
const startPort = Number(process.env.DEV_PORT ?? process.env.PORT ?? 7000);
const maxTries = 40;
/**
 * 0.0.0.0 = mesmo default do Next; o URL mostrado usa `localhost` (IPv4 loopback).
 * Se `http://localhost` falhar no teu SO (IPv6 primeiro), usa `DEV_HOSTNAME=127.0.0.1`
 * e abre **http://127.0.0.1:PORT**, ou mantém 0.0.0.0 e abre http://127.0.0.1:PORT na mesma.
 */
const hostname = process.env.DEV_HOSTNAME ?? "0.0.0.0";
const useTurbo =
  process.env.DEV_TURBOPACK === "1" || process.env.DEV_TURBOPACK === "true";

function portFree(port) {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    const fail = (err) => {
      s.removeAllListeners();
      if (/** @type {NodeJS.ErrnoException} */ (err).code === "EADDRINUSE") {
        resolve(false);
      } else {
        reject(err);
      }
    };
    s.once("error", fail);
    s.listen(port, hostname, () => {
      s.removeListener("error", fail);
      s.close(() => resolve(true));
    });
  });
}

async function pickPort() {
  for (let p = startPort; p < startPort + maxTries; p++) {
    if (await portFree(p)) return p;
  }
  throw new Error(
    `Nenhuma porta livre entre ${startPort} e ${startPort + maxTries - 1} em ${hostname}. Liberte uma porta ou defina DEV_PORT.`,
  );
}

const port = await pickPort();
const displayHost = hostname === "0.0.0.0" ? "localhost" : hostname;
const baseUrl = `http://${displayHost}:${port}`;
const loopbackV4 = `http://127.0.0.1:${port}`;
if (port !== startPort) {
  console.info(
    `\n[cormora] Porta preferida ${startPort} ocupada — a usar ${baseUrl}\n`,
  );
} else {
  console.info(`\n[cormora] Dev em ${baseUrl} (hostname bind=${hostname})\n`);
}
if (hostname === "0.0.0.0") {
  console.info(`[cormora] Se localhost não abrir, tenta ${loopbackV4}\n`);
}

if (!useTurbo) {
  console.info(
    "[cormora] Bundler: Webpack (mais suave no Mac com Cursor). Turbopack: DEV_TURBOPACK=1 ou npm run dev:turbo\n",
  );
}

const nextArgs = [
  nextBin,
  "dev",
  ...(useTurbo ? [] : ["--webpack"]),
  "-p",
  String(port),
  "-H",
  hostname,
];

const child = spawn(process.execPath, nextArgs, {
  cwd: root,
  stdio: "inherit",
});

child.on("exit", (code, signal) => {
  if (signal) process.exit(1);
  process.exit(code ?? 0);
});
