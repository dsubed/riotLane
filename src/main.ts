import { Application, Router } from "@oak/oak";
import { exists } from "@std/fs";

import login from "./views/login/login.ts";
import config from "./config/application.json" with { type: "json" };

const app = new Application();
app.use(login.routes());
console.log(`Server running on http://localhost:${config.port}`);
await app.listen({ port: config.port });