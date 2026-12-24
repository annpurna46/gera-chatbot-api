"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ask, nextStepHref, type ChatAnswer, type Instance, type Turn } from "@/lib/chat";

type Message = Turn & Partial<Pick<ChatAnswer, "sources" | "projects" | "next_step">> & { error?: boolean };

type ChatApi = {
  /** Opens the assistant; with a question, sends it straight away. */
  openChat: (question?: string) => void;
};

const ChatContext = createContext<ChatApi>({ openChat: () => {} });
export const useChat = () => useContext(ChatContext);

const STORE = "gera-chat-v1";
const MAX_HISTORY = 12;

const greeting: Record<Instance, string> = {
  site: "Hi, I'm the Gera assistant. Ask me about Gera projects, configurations, amenities or the 7-year warranty.",
  reports: "Hi, I'm the Realty Report assistant. Ask me about Pune's housing market: prices, sales, supply and zones.",
};

/** Plain-text answer with URLs turned into links; internal URLs open in the same tab. */
function Linkified({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (/^https?:\/\//.test(p)) {
          let href = p;
          try {
            const u = new URL(p);
            if (u.origin === window.location.origin || u.hostname === "localhost") href = u.pathname + u.search + u.hash;
          } catch {}
          return href.startsWith("/") ? (
            <Link key={i} href={href} className="break-all text-brand underline underline-offset-2">{p}</Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="break-all text-brand underline underline-offset-2">{p}</a>
          );
        }
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

/**
 * Site-wide Gera assistant (mounted once in the root layout, so it survives page changes).
 * - Opens from the floating button, any link to #ask-gera, or `useChat().openChat(question)`
 *   (the homepage banner search sends its question this way).
 * - The conversation is kept in sessionStorage, so it continues across pages and reloads
 *   until the browser tab is closed. Earlier turns go with each question as context.
 * - On /realty-reports it talks to the Realty Report assistant, elsewhere to the website one.
 */
export function ChatProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const instance: Instance = pathname?.startsWith("/realty-reports") ? "reports" : "site";
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [input, setInput] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const loaded = useRef(false);

  // Restore the conversation once, then keep it saved.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) || "null");
      if (saved?.messages) setMessages(saved.messages);
      if (saved?.open) setOpen(true);
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ messages, open }));
    } catch {}
  }, [messages, open]);

  // The native dialog gives focus trapping, Esc to close and an inert page behind it.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const send = useCallback(
    async (question: string) => {
      const q = question.trim();
      if (!q || busy) return;
      const history: Turn[] = messages.filter((m) => !m.error).slice(-MAX_HISTORY).map(({ role, content }) => ({ role, content }));
      setMessages((m) => [...m, { role: "user", content: q }]);
      setInput("");
      setBusy(true);
      setStatus("");
      try {
        const res = await ask(instance, q, history, setStatus);
        setMessages((m) => [...m, { role: "assistant", content: res.answer, sources: res.sources, projects: res.projects, next_step: res.next_step }]);
      } catch (err) {
        setMessages((m) => [...m, { role: "assistant", content: err instanceof Error ? err.message : "Something went wrong.", error: true }]);
      } finally {
        setBusy(false);
        setStatus("");
      }
    },
    [busy, instance, messages],
  );

  const openChat = useCallback(
    (question?: string) => {
      setOpen(true);
      if (question?.trim()) void send(question);
    },
    [send],
  );

  // Footer "Ask Gera" and any other link to #ask-gera open the assistant.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href$="#ask-gera"]');
      if (a) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  function clearChat() {
    setMessages([]);
    try {
      sessionStorage.removeItem(STORE);
    } catch {}
  }

  return (
    <ChatContext.Provider value={{ openChat }}>
      {children}

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ask Gera"
          className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-brand px-5 py-3 font-[family-name:var(--font-futura)] text-[16px] font-medium text-white shadow-[0_8px_24px_rgba(2,84,132,0.35)] transition-transform hover:-translate-y-0.5 lg:right-8 lg:bottom-8"
        >
          <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          Ask Gera
          {messages.length ? <span className="size-2 rounded-full bg-accent" aria-hidden /> : null}
        </button>
      ) : null}

      <dialog
        ref={dialogRef}
        aria-labelledby="ask-gera-title"
        onCancel={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        onClick={(e) => e.target === dialogRef.current && setOpen(false)}
        className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-black/50 sm:m-auto sm:h-[min(820px,88vh)] sm:w-[min(920px,92vw)]"
      >
        <div className="flex h-full flex-col overflow-hidden bg-white text-text sm:rounded-[8px]">
          <header className="flex items-center justify-between gap-4 bg-brand px-5 py-4 text-white sm:px-8">
            <div>
              <h2 id="ask-gera-title" className="t-xl">{instance === "reports" ? "Realty Report assistant" : "Ask Gera"}</h2>
              <p className="t-s text-white/75">Answers come from Gera&apos;s published information.</p>
            </div>
            <div className="flex items-center gap-4">
              {messages.length ? (
                <button type="button" onClick={clearChat} className="t-s text-white/80 underline underline-offset-2 hover:text-white">
                  New chat
                </button>
              ) : null}
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="text-[28px] leading-none text-white/90 hover:text-white">
                ×
              </button>
            </div>
          </header>

          <div ref={listRef} className="flex-1 space-y-5 overflow-y-auto px-5 py-6 sm:px-8" aria-live="polite">
            <p className="t-r max-w-[80%] rounded-[8px] bg-ice px-4 py-3 text-body">{greeting[instance]}</p>
            {messages.map((m, i) =>
              m.role === "user" ? (
                <p key={i} className="t-r ml-auto w-fit max-w-[80%] rounded-[8px] bg-brand px-4 py-3 whitespace-pre-wrap text-white">{m.content}</p>
              ) : (
                <div key={i} className="flex max-w-[88%] flex-col gap-3">
                  <p className={`t-r rounded-[8px] px-4 py-3 whitespace-pre-wrap ${m.error ? "bg-[#fdecea] text-[#8a1c12]" : "bg-ice text-text"}`}>
                    <Linkified text={m.content} />
                  </p>
                  {m.projects?.length ? (
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {m.projects.slice(0, 4).map((p) => (
                        <li key={`${p.project_id}-${p.name}`} className="rounded-[8px] border border-line p-3">
                          <p className="t-r text-text">{p.name}</p>
                          <p className="t-s text-body/80">{[p.location, p.configurations, p.price, p.possession && `Possession ${p.possession}`].filter(Boolean).join(" · ")}</p>
                          {p.path ? (
                            <Link href={p.path} className="t-s mt-1 inline-block text-brand underline underline-offset-2">View project</Link>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {m.sources?.length ? (
                    <p className="t-s text-body/70">
                      Source:{" "}
                      {m.sources.slice(0, 3).map((s, j) => (
                        <span key={s.url}>
                          {j ? ", " : ""}
                          <Link href={s.url.replace(/^https?:\/\/[^/]+/, "") || "/"} className="underline underline-offset-2 hover:text-brand">{s.title}</Link>
                        </span>
                      ))}
                    </p>
                  ) : null}
                  {m.next_step ? (
                    <Link
                      href={nextStepHref(m.next_step).href}
                      onClick={() => m.next_step?.kind === "report_download" && setOpen(false)}
                      className="t-r w-fit rounded-[2px] border border-ink px-4 py-2 text-ink transition-colors hover:bg-ink hover:text-white"
                    >
                      {nextStepHref(m.next_step).label}
                    </Link>
                  ) : null}
                </div>
              ),
            )}
            {busy ? (
              <p className="t-s flex items-center gap-2 text-body/70">
                <span className="inline-flex gap-1" aria-hidden>
                  <span className="size-1.5 animate-pulse rounded-full bg-brand" />
                  <span className="size-1.5 animate-pulse rounded-full bg-brand [animation-delay:150ms]" />
                  <span className="size-1.5 animate-pulse rounded-full bg-brand [animation-delay:300ms]" />
                </span>
                {status || "Thinking…"}
              </p>
            ) : null}
          </div>

          <form onSubmit={onSubmit} className="flex items-end gap-3 border-t border-line px-5 py-4 sm:px-8">
            <label htmlFor="ask-gera-input" className="sr-only">Your question</label>
            <textarea
              id="ask-gera-input"
              ref={inputRef}
              rows={1}
              maxLength={1000}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              placeholder="Ask about projects, prices, amenities…"
              className="t-r max-h-32 min-h-[48px] flex-1 resize-none rounded-[8px] border border-line px-4 py-3 focus:border-brand focus:outline-none"
            />
            <button type="submit" disabled={busy || !input.trim()} className="t-r h-12 shrink-0 rounded-[2px] bg-brand px-5 text-white transition-opacity disabled:opacity-40">
              Send
            </button>
          </form>
        </div>
      </dialog>
    </ChatContext.Provider>
  );
}
