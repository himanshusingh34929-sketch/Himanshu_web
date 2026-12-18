import { loadConfig } from "./config/env.js";
import { createApp } from "./app.js";
import { logSecurityEvent } from "./utils/logger.js";

const config = loadConfig();
const app = createApp(config);

app.listen(config.port, () => {
  logSecurityEvent("server_started", {
    port: config.port,
    env: config.nodeEnv,
  });
  console.log(
    `CRAVE HOUSE hardened server listening on http://localhost:${config.port} (${config.nodeEnv})`
  );
});
