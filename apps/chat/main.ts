import { Hono } from "hono";
import { upgradeWebSocket } from "hono/deno";
import { logger } from "hono/logger";
import { type JwtVariables } from "hono/jwt";

import { getMessages, insertMessage, type NewMessage } from "./db.ts";
import { jwt } from "./middleware.ts";

const SESSION_SECRET = Deno.env.get("SESSION_SECRET");
if (!SESSION_SECRET) throw new Error("Missing SESSION_SECRET env variable");

type WebSocketExt = WebSocket & { ext: { room: string; username: string } };
const clients = new Set<WebSocketExt>();

const app = new Hono();
app.use(logger());

const api = new Hono<{ Variables: JwtVariables<{ username: string }> }>();

api.use("*", jwt({ secret: SESSION_SECRET, alg: "RS256" }));

api.get("/messages", async (c) => {
  const room = c.req.query("room")?.trim();
  if (!room) return new Response("Invalid room", { status: 400 });

  const data = await getMessages(room);
  return c.json(data);
});

api.get(
  "/ws",
  upgradeWebSocket((c) => {
    return {
      onOpen(_e, ws) {
        const room = c.req.query("room")?.trim();
        if (!room) return ws.close(4000, "Invalid room");

        const { username } = c.get("jwtPayload");

        const raw = ws.raw as WebSocketExt;
        raw.ext = { room, username };

        clients.add(raw);

        console.log("Connection opened");
      },
      async onMessage(e, ws) {
        const content = e.data.toString();
        const { username, room } = (ws.raw as WebSocketExt).ext;

        const newMessage: NewMessage = {
          content,
          username,
          room,
          timestamp: new Date(),
        };
        const [message] = await insertMessage(newMessage);

        clients.forEach((client) => {
          if (client.ext.room === room) {
            client.send(JSON.stringify(message));
          }
        });
      },
      onClose: (_e, ws) => {
        clients.delete(ws.raw as WebSocketExt);
        console.log("Connection closed");
      },
    };
  }),
);

app.route("/api", api);

Deno.serve({ port: 8010 }, app.fetch);
