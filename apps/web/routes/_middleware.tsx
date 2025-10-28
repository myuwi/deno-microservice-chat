import { FreshContext } from "$fresh/server.ts";
import { getCookies } from "$std/http/cookie.ts";

const AUTH_URL = Deno.env.get("AUTH_URL")!;

export type ServerState = {
  token: string;
  user: { username: string };
};

export async function handler(
  req: Request,
  ctx: FreshContext,
) {
  if (ctx.destination !== "route") {
    return await ctx.next();
  }

  const url = new URL(req.url);
  const cookies = getCookies(req.headers);
  const token = cookies.chat_token;

  if (token) {
    const res = await fetch(`${AUTH_URL}/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      const data = await res.json();
      ctx.state.token = token;
      ctx.state.user = data;
    }
  }

  if (url.pathname !== "/login" && !ctx.state.token) {
    const headers = new Headers();
    headers.set("location", "/login");
    return new Response(null, { headers, status: 303 });
  }

  return await ctx.next();
}
