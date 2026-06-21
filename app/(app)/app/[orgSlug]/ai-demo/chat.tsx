"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { SendIcon, SparklesIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const isLoading = status === "submitted" || status === "streaming";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  }

  return (
    <div className="flex h-[480px] flex-col">
      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-primary">
              <SparklesIcon className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <p className="font-medium text-sm">Faça uma pergunta</p>
              <p className="max-w-xs text-balance text-muted-foreground text-sm">
                Tipo "como adiciono uma tabela de produtos?" ou qualquer dúvida sobre o template.
              </p>
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <Message
              key={m.id}
              role={m.role}
              content={m.parts.map((p) => (p.type === "text" ? p.text : "")).join("")}
            />
          ))
        )}
        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <Message role="assistant" content="" thinking />
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-border bg-card/40 p-3"
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Pergunte algo..."
          disabled={isLoading}
          className="flex-1"
        />
        <Button type="submit" size="icon" disabled={!input.trim() || isLoading} aria-label="Enviar">
          <SendIcon className="h-3.5 w-3.5" />
        </Button>
      </form>
    </div>
  );
}

function Message({
  role,
  content,
  thinking = false,
}: {
  role: "user" | "assistant" | "system";
  content: string;
  thinking?: boolean;
}) {
  const isUser = role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-md text-[11px] font-medium ${
          isUser ? "bg-foreground text-background" : "bg-primary text-primary-foreground"
        }`}
      >
        {isUser ? "VC" : "AI"}
      </div>
      <div
        className={`max-w-[80%] rounded-lg px-3.5 py-2.5 text-sm ${
          isUser ? "bg-foreground text-background" : "bg-card/80 border border-border/60"
        }`}
      >
        {thinking ? (
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:200ms]" />
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:400ms]" />
          </span>
        ) : (
          <div className="whitespace-pre-wrap leading-relaxed">{content}</div>
        )}
      </div>
    </div>
  );
}
