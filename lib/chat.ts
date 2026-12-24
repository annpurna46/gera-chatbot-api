/** Client for the Gera assistant backend (chatbot/backend). */

export const CHATBOT_API = (process.env.NEXT_PUBLIC_CHATBOT_API || "http://localhost:8005").replace(/\/$/, "");

export type Instance = "site" | "reports";
export type Source = { title: string; url: string };
export type ChatProject = {
  project_id: number | null;
  name: string;
  path: string | null;
  price: string | null;
  configurations: string | null;
  possession: string | null;
  location: string;
};
export type NextStep = { kind: "enquiry" | "site_visit" | "support" | "report_download"; project_id: number | null; label: string | null };
export type ChatAnswer = { answer: string; sources: Source[]; next_step: NextStep | null; projects: ChatProject[] };
export type Turn = { role: "user" | "assistant"; content: string };

const FAIL = "The assistant is taking longer than usual. Please ask again, or contact the Gera team directly.";

async function plain(instance: Instance, question: string, history: Turn[]): Promise<ChatAnswer> {
  // Retry quietly on network errors, 429 and 5xx.
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(`${CHATBOT_API}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ instance, question, history }),
      });
      if (res.ok) return await res.json();
      if (res.status !== 429 && res.status < 500) {
        const body = await res.json().catch(() => ({}));
        throw new Error(typeof body.detail === "string" ? body.detail : FAIL);
      }
    } catch (err) {
      if (err instanceof Error && err.message !== "Failed to fetch" && !(err instanceof TypeError)) throw err;
    }
    await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
  }
  throw new Error(FAIL);
}

/** Streams progress lines ("Looking through…") then the answer; falls back to the plain request. */
export async function ask(instance: Instance, question: string, history: Turn[], onStatus?: (text: string) => void): Promise<ChatAnswer> {
  try {
    const res = await fetch(`${CHATBOT_API}/chat/stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ instance, question, history }),
    });
    if (!res.ok || !res.body) throw new Error("stream unavailable");
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf("\n\n")) >= 0) {
        const line = buf.slice(0, i).trim();
        buf = buf.slice(i + 2);
        if (!line.startsWith("data:")) continue;
        const ev = JSON.parse(line.slice(5));
        if (ev.type === "status") onStatus?.(ev.text);
        else if (ev.type === "final") return ev.data as ChatAnswer;
        else if (ev.type === "error") throw new Error(ev.detail || FAIL);
      }
    }
  } catch {
    /* fall through */
  }
  return plain(instance, question, history);
}

/** Where a call to action in the chat leads on the website. */
export function nextStepHref(step: NextStep): { href: string; label: string } {
  const project = step.project_id ? `&project=${step.project_id}` : "";
  switch (step.kind) {
    case "site_visit":
      return { href: `/contact-us?intent=site-visit${project}`, label: step.label || "Book a site visit" };
    case "support":
      return { href: "/contact-us?intent=support", label: step.label || "Raise a service request" };
    case "report_download":
      return { href: "/realty-reports#get-report", label: step.label || "Download the full report" };
    default:
      return { href: `/contact-us?intent=enquiry${project}`, label: step.label || "Talk to the Gera team" };
  }
}
