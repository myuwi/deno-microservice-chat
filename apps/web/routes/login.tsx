import { Handlers } from "$fresh/server.ts";
import { setCookie } from "$std/http/cookie.ts";

const AUTH_URL = Deno.env.get("AUTH_URL")!;

export const handler: Handlers = {
  async POST(req, ctx) {
    const data = await req.formData();

    const username = data.get("username") as string;
    const res = await fetch(`${AUTH_URL}/login`, {
      method: "post",
      body: JSON.stringify({ username }),
    });

    if (!res.ok) {
      return ctx.render();
    }

    const { token } = await res.json();

    const headers = new Headers();
    headers.set("location", "/");

    setCookie(headers, {
      name: "chat_token",
      value: token,
      path: "/",
      maxAge: 3600,
      sameSite: "Lax",
    });

    return new Response(null, { headers, status: 302 });
  },
};

export default function Login() {
  return (
    <div class="flex px-4 mx-auto">
      <div class="flex flex-col gap-4 py-8 mx-auto w-full max-w-72">
        <h1 class="mb-2 text-xl">Log in</h1>
        <form method="post" class="contents">
          <input
            class="input"
            name="username"
            placeholder="Username"
            autofocus
          />
          <button class="px-3 h-10 text-white bg-blue-500 rounded hover:bg-blue-500/90">
            Log in
          </button>
        </form>
      </div>
    </div>
  );
}
