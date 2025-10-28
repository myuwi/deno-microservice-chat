import { Handlers, PageProps } from "$fresh/server.ts";
import { ServerState } from "./_middleware.tsx";

export const handler: Handlers = {
  async POST(req, ctx) {
    const data = await req.formData();

    const room = data.get("room");

    if (!room) {
      return ctx.render({ error: "Please enter a room name" });
    }

    const headers = new Headers();
    headers.set("location", `/room/${room}`);
    return new Response(null, { headers, status: 302 });
  },
};

export default function Home(props: PageProps<unknown, ServerState>) {
  const { user } = props.state;

  return (
    <div class="flex flex-col px-4 mx-auto max-w-screen-sm">
      <nav class="flex flex-row gap-2 justify-end py-4">
        Logged in as {user.username}.
        <a class="text-blue-500 underline" href="/logout">Log out</a>
      </nav>
      <div class="flex flex-col gap-4 py-8 mx-auto w-full max-w-72">
        <h1 class="mb-2 text-xl">Join a room</h1>
        <form method="post" class="contents">
          <input class="input" name="room" placeholder="Room ID" autofocus />
          <button class="px-3 h-10 text-white bg-blue-500 rounded hover:bg-blue-500/90">
            Join
          </button>
        </form>
      </div>
    </div>
  );
}
