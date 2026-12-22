import { Router } from "@oak/oak";
import  users from "../../classes/Users.ts";

const router = new Router();

const loginPage = await Deno.readTextFile("./views/login/login.html");

router.get("/login", (ctx) => {
    ctx.response.headers.set("Content-Type", "text/html");
    ctx.response.body = loginPage;
});

router.post("/login", async (ctx) => {
  const body = ctx.request.body;
  const content = await body.text();
  // IS this tupid to htop
   
  const { mail, password } = JSON.parse(content);
  const result = await users.login(mail, password);
  if (result) {
    console.log(result);
    ctx.response.status = 200;
    ctx.response.body = { message: "Login successful", user: result };
  } else {
    ctx.response.status = 401;
    ctx.response.body = { message: "Invalid credentials" };
  }
});

export default router;