import { type JSX } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { Send } from "lucide-preact";

import ChatBubble from "../components/ChatBubble.tsx";

export type Message = {
  username: string;
  content: string;
  timestamp: string;
};

type Props = {
  initialMessages: Message[];
  room: string;
  username: string;
  apiUrl: string;
};

function getCookie(name: string) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()!.split(";").shift();
  return null;
}

export default function Chat(
  { initialMessages, room, username, apiUrl }: Props,
) {
  const [messages, setMessages] = useState(initialMessages ?? []);
  const wsRef = useRef<WebSocket | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = getCookie("chat_token")!;
    const ws = new WebSocket(`${apiUrl}/ws?room=${room}`, ["jwt", token]);
    wsRef.current = ws;

    ws.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      setMessages((msgs) => msgs.concat(msg));
    };

    return () => ws.close();
  }, [room]);

  const handleSubmit = (e?: JSX.TargetedSubmitEvent<HTMLFormElement>) => {
    e?.preventDefault();
    const form = formRef.current as HTMLFormElement;
    const formData = new FormData(form);
    const message = (formData.get("message") ?? "").toString().trim();

    if (!message) {
      return console.warn("Cannot send an empty message");
    }

    if (wsRef.current?.readyState !== WebSocket.OPEN) {
      return console.warn("WebSocket is not open. Message not sent.");
    }

    wsRef.current.send(message);
    scrollRef.current?.scrollTo({ top: scrollRef.current!.scrollHeight });
    form.reset();
  };

  const handleInput: JSX.KeyboardEventHandler<HTMLTextAreaElement> = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div class="grid overflow-hidden grid-rows-[1fr_auto]">
      <div class="flex overflow-y-auto flex-col-reverse h-full" ref={scrollRef}>
        <div class="flex flex-col gap-2 p-4">
          {messages.map((msg) => {
            return <ChatBubble msg={msg} me={msg.username === username} />;
          })}
        </div>
      </div>
      <form
        class="flex gap-4 items-end p-4"
        ref={formRef}
        onSubmit={handleSubmit}
      >
        <textarea
          name="message"
          class="flex-1 h-14 resize-none input"
          placeholder="Enter a message..."
          autofocus
          onKeyDown={handleInput}
        />
        <button
          class="p-4 bg-blue-500 rounded hover:bg-blue-500/90"
          type="submit"
        >
          <Send class="text-white" />
        </button>
      </form>
    </div>
  );
}
