import { Handlers, PageProps } from "$fresh/server.ts";
import { ArrowLeft } from "lucide-preact";
import { ServerState } from "../_middleware.tsx";
import Chat from "../../islands/Chat.tsx";

const API_URL = Deno.env.get("API_URL")!;
const PUBLIC_API_URL = Deno.env.get("PUBLIC_API_URL")!;

export const handler: Handlers<unknown, ServerState> = {
  async GET(_req, ctx) {
    const username = ctx.state.user.username;
    const token = ctx.state.token;

    const messages = await fetch(
      `${API_URL}/messages?room=${ctx.params.id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return ctx.render({
      messages: await messages.json(),
      username,
    });
  },
};

export default function Room({ params, data }: PageProps) {
  const id = decodeURIComponent(params.id);
  const { messages, username } = data;

  return (
    <div class="grid overflow-hidden h-dvh grid-rows-[auto_1fr]">
      <nav class="flex gap-4 items-center">
        <a class="flex p-4" href="/">
          <ArrowLeft />
        </a>
        <span class="text-lg">
          {id}
        </span>
      </nav>

      <Chat
        initialMessages={messages}
        room={id}
        username={username}
        apiUrl={PUBLIC_API_URL}
      />
    </div>
  );
}
