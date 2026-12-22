import users from "./Users.ts";

Deno.test("login with correct credentials", async () => {
  const result = await users.login("admin@example.com", "password");
  if (!result) {
    throw new Error("Login failed with correct credentials");
  }
});

Deno.test("login with incorrect credentials", async () => {
  const result = await users.login("admin@example.com", "wrongpassword");
  if (result) {
    throw new Error("Login succeeded with incorrect credentials");
  }
});

Deno.test("login with correct credentials", async () => {
  const result = await users.login("linus.larsson@bahnhof.se", "lotta");
  if (!result) {
    throw new Error("Login failed with correct credentials");
  }
});

Deno.test("login with correct credentials", async () => {
  const result = await users.login("john@example.com", "john");
  if (!result) {
    throw new Error("Login failed with correct credentials");
  }
});