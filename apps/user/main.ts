import { Hono } from "hono";
import { logger } from "hono/logger";
import { jwt, sign } from "hono/jwt";

const SESSION_SECRET_PUBLIC = Deno.env.get("SESSION_SECRET_PUBLIC");
if (!SESSION_SECRET_PUBLIC) {
  throw new Error("Missing SESSION_SECRET_PUBLIC env variable");
}
const SESSION_SECRET_PRIVATE = Deno.env.get("SESSION_SECRET_PRIVATE");
if (!SESSION_SECRET_PRIVATE) {
  throw new Error("Missing SESSION_SECRET_PRIVATE env variable");
}

const app = new Hono();
app.use(logger());

const auth = new Hono();

auth.post("/login", async (c) => {
  const { username } = await c.req.json();
  if (!username || typeof username !== "string") {
    return new Response("Missing username", { status: 400 });
  }

  const token = await sign({ username }, SESSION_SECRET_PRIVATE, "RS256");
  return c.json({ token });
});

auth.get("/me", jwt({ secret: SESSION_SECRET_PUBLIC, alg: "RS256" }), (c) => {
  const payload = c.get("jwtPayload");
  return c.json(payload);
});

app.route("/auth", auth);

Deno.serve({ port: 8020 }, app.fetch);
