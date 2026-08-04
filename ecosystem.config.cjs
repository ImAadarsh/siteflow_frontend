/**
 * PM2 process for MakeMyOps marketing site (TanStack Start / Nitro node-server).
 * Prefer: pm2 start ecosystem.config.cjs
 *
 * TanStack Start requires Node >= 22 — use NVM Node 22 as interpreter so
 * system Node 20 (lunar / my-gym) stays untouched.
 */
const fs = require("fs");
const path = require("path");

const appDir = __dirname;
const name = process.env.PROCESS_NAME || "makemyops-frontend";
const port = String(process.env.PORT || "4005");
const nvmNode =
  process.env.NODE_BIN ||
  "/root/.nvm/versions/node/v22.23.2/bin/node";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const out = {};
  for (const line of fs.readFileSync(filePath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

const fileEnv = {
  ...loadEnvFile(path.join(appDir, ".env")),
  ...loadEnvFile(path.join(appDir, ".env.production")),
};

module.exports = {
  apps: [
    {
      name,
      cwd: appDir,
      script: path.join(appDir, ".output/server/index.mjs"),
      interpreter: fs.existsSync(nvmNode) ? nvmNode : "node",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_restarts: 15,
      min_uptime: "10s",
      exp_backoff_restart_delay: 200,
      kill_timeout: 8000,
      max_memory_restart: "900M",
      time: true,
      merge_logs: true,
      env: {
        NODE_ENV: "production",
        PORT: port,
        NITRO_PORT: port,
        NITRO_HOST: "0.0.0.0",
        HOST: "0.0.0.0",
        ...fileEnv,
      },
    },
  ],
};
