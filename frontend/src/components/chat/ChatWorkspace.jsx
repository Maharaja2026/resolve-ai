"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bot, Plus, Send, Sparkles, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { toast } from "sonner";
import { api } from "@/services/api";
import Button from "@/components/shared/Button";
import { Card, CardBody } from "@/components/shared/Card";
import Skeleton from "@/components/shared/Skeleton";
import EmptyState from "@/components/shared/EmptyState";
import { cn, formatDate } from "@/lib/utils";

const QUICK_PROMPTS = [
  "Where is order ORD-1001?",
  "What is your return and refund policy?",
  "I want to request a refund for ORD-1009",
];

export default function ChatWorkspace() {
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [loadingList, setLoadingList] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  const loadConversations = useCallback(async () => {
    setLoadingList(true);
    try {
      const rows = await api.listConversations();
      setConversations(rows);
      setActiveId((prev) => prev ?? rows[0]?.id ?? null);
    } catch (err) {
      toast.error(err.message || "Could not load conversations");
    } finally {
      setLoadingList(false);
    }
  }, []);

  const loadMessages = useCallback(async (conversationId) => {
    if (!conversationId) return;
    setLoadingMessages(true);
    try {
      const rows = await api.listConversationMessages(conversationId);
      setMessages(rows);
    } catch (err) {
      toast.error(err.message || "Could not load messages");
      setMessages([]);
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    loadMessages(activeId);
  }, [activeId, loadMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const handleCreate = async () => {
    try {
      const created = await api.createConversation("Support request");
      setConversations((prev) => [created, ...prev]);
      setActiveId(created.id);
      setMessages([]);
      toast.success("Conversation started");
      return created;
    } catch (err) {
      toast.error(err.message || "Could not create conversation");
      return null;
    }
  };

  const dispatchMessage = async (rawText) => {
    const text = rawText.trim();
    if (!text || sending) return;

    let conversationId = activeId;
    if (!conversationId) {
      const created = await handleCreate();
      if (!created) return;
      conversationId = created.id;
    }

    setDraft("");
    setSending(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        role: "user",
        content: text,
        created_at: new Date().toISOString(),
      },
    ]);
    try {
      await api.sendConversationMessage(conversationId, text);
      await loadMessages(conversationId);
      await loadConversations();
    } catch (err) {
      toast.error(err.message || "Message failed");
      await loadMessages(conversationId);
    } finally {
      setSending(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    await dispatchMessage(draft);
  };

  return (
    <div className="grid h-[min(740px,calc(100dvh-11.5rem))] gap-4 lg:grid-cols-[280px_1fr]">
      <Card className="flex min-h-0 flex-col overflow-hidden rounded-2xl border-slate-200/90">
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-3.5 py-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">Conversations</p>
            <p className="text-[11px] text-slate-400">
              {conversations.length} {conversations.length === 1 ? "thread" : "threads"}
            </p>
          </div>
          <Button
            variant="ghost"
            className="h-8 w-8 px-0 py-0"
            onClick={handleCreate}
            aria-label="New conversation"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <CardBody className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2">
          {loadingList ? (
            <div className="space-y-2 p-1">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
          ) : null}
          {!loadingList && conversations.length === 0 ? (
            <EmptyState
              title="No chats yet"
              description="Start a conversation with the ResolveAI agent."
              action={<Button onClick={handleCreate}>New chat</Button>}
            />
          ) : null}
          {conversations.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveId(c.id)}
              className={cn(
                "block w-full rounded-xl px-3 py-2.5 text-left text-sm transition-all",
                activeId === c.id
                  ? "bg-teal-50 text-teal-900 ring-1 ring-teal-200/70"
                  : "text-slate-700 hover:bg-slate-100/80",
              )}
            >
              <span className="line-clamp-2 block font-medium leading-snug">{c.title}</span>
              <span className="mt-1 block text-[11px] text-slate-500">
                {formatDate(c.updated_at)}
              </span>
            </button>
          ))}
        </CardBody>
      </Card>

      <Card className="flex min-h-0 flex-col overflow-hidden rounded-2xl border-slate-200/90">
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-white px-5 py-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">AI support chat</p>
            <p className="text-xs text-slate-500">
              Powered by LangGraph · Tool-calling + policy retrieval
            </p>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-medium text-teal-800 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
            Agent online
          </span>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-slate-50/40 px-4 py-5 sm:px-6">
          {loadingMessages ? (
            <div className="space-y-3">
              <Skeleton className="ml-auto h-14 w-3/5 rounded-2xl" />
              <Skeleton className="h-28 w-4/5 rounded-2xl" />
            </div>
          ) : null}
          {!loadingMessages && messages.length === 0 ? (
            <div className="mx-auto flex max-w-xl flex-col items-center justify-center py-12 text-center animate-fade-up">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600/10 text-teal-700 ring-1 ring-teal-600/20">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                How can ResolveAI help today?
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Ask about order status, returns, cancellations, or store policies.
              </p>
              <div className="mt-5 grid w-full gap-2 sm:grid-cols-3">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={sending}
                    onClick={() => dispatchMessage(prompt)}
                    className="rounded-xl border border-slate-200 bg-white p-3 text-left text-xs leading-relaxed text-slate-700 shadow-2xs transition hover:border-teal-300 hover:bg-teal-50/40 hover:text-slate-900 disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
          {sending ? (
            <div className="flex items-start gap-3 animate-fade-up">
              <Avatar kind="assistant" />
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-medium text-slate-600 shadow-xs">
                <div className="flex items-center gap-2">
                  <span className="inline-flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-500 [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-500 [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-500" />
                  </span>
                  Running agent tools & checking policies...
                </div>
              </div>
            </div>
          ) : null}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={handleSend}
          className="shrink-0 border-t border-slate-100 bg-white px-4 py-3 sm:px-5"
        >
          <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-2 shadow-2xs focus-within:border-teal-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-500/15">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
              rows={1}
              placeholder="Describe your issue or enter an order reference..."
              disabled={sending}
              className="max-h-32 min-h-[40px] flex-1 resize-none bg-transparent px-2.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
            />
            <Button
              type="submit"
              className="h-10 shrink-0 rounded-xl px-4"
              disabled={sending || !draft.trim()}
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
              Send
            </Button>
          </div>
          <p className="mt-1.5 px-1 text-[11px] text-slate-400">
            Press Enter to send · Shift+Enter for new line
          </p>
        </form>
      </Card>
    </div>
  );
}

function MessageBubble({ message }) {
  const isUser = message.role === "user";
  return (
    <div
      className={cn(
        "flex w-full items-start gap-3 animate-fade-up",
        isUser ? "flex-row-reverse" : "flex-row",
      )}
    >
      <Avatar kind={isUser ? "user" : "assistant"} />
      <div
        className={cn(
          "min-w-0 max-w-[min(100%,42rem)] rounded-2xl px-4 py-3 text-sm leading-relaxed",
          isUser
            ? "bg-teal-600 text-white shadow-sm"
            : "border border-slate-200/90 bg-white text-slate-800 shadow-xs",
        )}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        ) : (
          <AssistantMarkdown content={message.content || ""} />
        )}
        <p className={cn("mt-2 text-[11px]", isUser ? "text-teal-100" : "text-slate-400")}>
          {formatDate(message.created_at)}
        </p>
      </div>
    </div>
  );
}

function Avatar({ kind }) {
  const Icon = kind === "user" ? User : Bot;
  return (
    <div
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
        kind === "user"
          ? "bg-slate-900 text-white"
          : "bg-teal-600/10 text-teal-700 ring-1 ring-teal-600/20",
      )}
      aria-hidden
    >
      <Icon className="h-4 w-4" />
    </div>
  );
}

function AssistantMarkdown({ content }) {
  return (
    <div className="space-y-2 break-words [&_a]:text-teal-700 [&_a]:underline [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[0.85em] [&_h1]:text-base [&_h1]:font-semibold [&_h2]:text-sm [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:font-semibold [&_li]:my-0.5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_p]:my-1.5 [&_p]:leading-relaxed [&_strong]:font-semibold [&_ul]:my-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}
