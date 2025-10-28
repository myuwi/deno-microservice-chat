import { type Message } from "../islands/Chat.tsx";

type Props = {
  msg: Message;
  me: boolean;
};

export default function ChatBubble({ msg, me }: Props) {
  return (
    <div
      data-me={me}
      class="flex flex-col max-w-[66%] w-max group data-[me=true]:self-end"
    >
      <div class="flex gap-2 items-baseline group-data-[me=true]:hidden">
        <span class="text-zinc-700">{msg.username}</span>
        <span class="text-sm text-zinc-400">
          {new Date(msg.timestamp).toLocaleString()}
        </span>
      </div>
      <div class="flex px-4 py-3 rounded-lg bg-zinc-100 group-data-[me=false]:rounded-bl-none group-data-[me=true]:rounded-br-none group-data-[me=true]:bg-blue-500 group-data-[me=true]:text-white">
        {msg.content}
      </div>
    </div>
  );
}
