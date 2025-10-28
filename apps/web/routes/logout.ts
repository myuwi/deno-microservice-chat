import { deleteCookie } from "$std/http/cookie.ts";
import { Handlers } from "$fresh/server.ts";

export const handler: Handlers = {
  GET(_req, _ctx) {
    const headers = new Headers();
    deleteCookie(headers, "chat_token");
    headers.set("location", "/login");

    return new Response(null, { headers, status: 302 });
  },
};
