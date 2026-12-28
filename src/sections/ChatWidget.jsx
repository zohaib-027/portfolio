import { useState, useRef, useEffect } from "react";

const API_URL = "https://portfolio-ai-backend-mtcj.onrender.com/api/chat";

const QUICK_PROMPTS = [
  "Projects",
  "Skills",
  "Experience",
  "Contact",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I'm M. Zohaib Butt's custom Python AI agent. Feel free to ask me about his projects, skills, experience, certifications, or contact details.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open]);

  const sendMessage = async (textToSend) => {
    const text = (textToSend ?? input).trim();
    if (!text || loading) return;

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { sender: "user", text, time: now }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: data.reply,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "The server is waking up (Render free tier). Please try again in 15–20 seconds!",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="fixed bottom-5 right-5 z-[999] font-sans [perspective:1200px]">
      <style>{`
        @keyframes zb-pop {
          from { opacity: 0; transform: translateY(24px) rotateX(-14deg) scale(.94); }
          to { opacity: 1; transform: none; }
        }
        .zb-pop { transform-origin: bottom right; animation: zb-pop .35s cubic-bezier(.2,.9,.3,1.2) both; }
        @media (prefers-reduced-motion: reduce) { .zb-pop { animation: none; } }
      `}</style>

      {/* Chat Window */}
      {open && (
        <div className="zb-pop mb-5 w-[min(340px,calc(100vw-2.5rem))] sm:w-[380px] rounded-3xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-700/70 shadow-[0_8px_0_#09090b,0_35px_70px_rgba(0,0,0,0.7),0_0_40px_rgba(79,70,229,0.18),inset_0_1px_0_rgba(255,255,255,0.12)] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="relative z-10 flex items-center justify-between px-4 py-3.5 bg-gradient-to-b from-zinc-800 to-zinc-900 border-b border-black/60 shadow-[0_6px_16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)]">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-700 text-white shadow-[0_4px_0_#1e1b4b,0_8px_16px_rgba(37,99,235,0.45),inset_0_2px_1px_rgba(255,255,255,0.4)]">
                <svg className="h-5 w-5 drop-shadow-[0_2px_1px_rgba(0,0,0,0.4)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-600 ring-2 ring-zinc-900" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white leading-tight tracking-wide drop-shadow-[0_2px_1px_rgba(0,0,0,0.6)]">
                  Zohaib AI Assistant
                </h3>
                <p className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                  <span className="text-emerald-400 font-medium">Online</span>
                  <span>•</span>
                  <span>Custom PyTorch Model</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-xl p-1.5 text-zinc-400 bg-gradient-to-b from-zinc-700 to-zinc-800 shadow-[0_3px_0_#09090b,inset_0_1px_0_rgba(255,255,255,0.15)] hover:text-white active:translate-y-[3px] active:shadow-none transition-all"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="p-4 h-[320px] overflow-y-auto space-y-3 bg-zinc-950 shadow-[inset_0_10px_24px_rgba(0,0,0,0.7)]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line break-words ${
                    msg.sender === "user"
                      ? "bg-gradient-to-br from-blue-500 to-indigo-700 text-white rounded-br-sm shadow-[0_4px_0_#1e1b4b,0_10px_18px_rgba(37,99,235,0.3),inset_0_1px_0_rgba(255,255,255,0.3)]"
                      : "bg-gradient-to-b from-zinc-800 to-zinc-900 text-zinc-100 border border-zinc-700/60 rounded-bl-sm shadow-[0_4px_0_#000,0_10px_18px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)]"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-2 px-1 text-[10px] text-zinc-500">
                  {msg.time}
                </span>
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-gradient-to-b from-zinc-800 to-zinc-900 border border-zinc-700/60 shadow-[0_4px_0_#000,inset_0_1px_0_rgba(255,255,255,0.1)] flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-br from-blue-300 to-indigo-600 animate-bounce [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 rounded-full bg-gradient-to-br from-blue-300 to-indigo-600 animate-bounce [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 rounded-full bg-gradient-to-br from-blue-300 to-indigo-600 animate-bounce" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-3 pt-2.5 pb-3 border-t border-zinc-800 bg-zinc-900 flex gap-2 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map((item) => (
              <button
                key={item}
                type="button"
                disabled={loading}
                onClick={() => sendMessage(item)}
                className="shrink-0 text-[11px] font-medium px-3 py-1.5 rounded-full bg-gradient-to-b from-zinc-700 to-zinc-800 text-zinc-200 border border-zinc-600/60 shadow-[0_3px_0_#000,inset_0_1px_0_rgba(255,255,255,0.14)] hover:text-white hover:from-blue-600 hover:to-indigo-700 active:translate-y-[3px] active:shadow-none transition-all disabled:opacity-50 disabled:pointer-events-none"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 pb-3.5 border-t border-black/60 bg-gradient-to-b from-zinc-800/80 to-zinc-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className="flex-1 min-w-0 bg-black/60 text-zinc-100 placeholder-zinc-500 text-sm px-3.5 py-2.5 rounded-xl outline-none border border-zinc-800 shadow-[inset_0_3px_8px_rgba(0,0,0,0.8),0_1px_0_rgba(255,255,255,0.08)] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="h-10 w-10 shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-b from-blue-500 to-indigo-700 text-white shadow-[0_4px_0_#1e1b4b,0_8px_14px_rgba(37,99,235,0.4),inset_0_1px_0_rgba(255,255,255,0.35)] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating AI Agent Icon Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle AI Chat"
        className="ml-auto relative group flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-800 text-white border border-white/20 shadow-[0_6px_0_#1e1b4b,0_18px_32px_rgba(37,99,235,0.55),inset_0_3px_4px_rgba(255,255,255,0.4),inset_0_-4px_8px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-1 hover:brightness-110 active:translate-y-1 active:shadow-[0_2px_0_#1e1b4b,inset_0_3px_6px_rgba(0,0,0,0.35)]"
      >
        {open ? (
          <svg className="h-6 w-6 drop-shadow-[0_2px_1px_rgba(0,0,0,0.45)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <>
            {/* AI Robot / Agent Icon */}
            <svg className="h-8 w-8 drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m-6 6H4m16 0h-2M7 8h10a2 2 0 012 2v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7a2 2 0 012-2z" />
              <circle cx="9.5" cy="13.5" r="1" fill="currentColor" />
              <circle cx="14.5" cy="13.5" r="1" fill="currentColor" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 16.5h5" />
            </svg>

            {/* Online Green Dot */}
            <span className="absolute top-0.5 right-0.5 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-gradient-to-br from-emerald-300 to-emerald-600 border-2 border-zinc-950" />
            </span>

            {/* Hover Tooltip */}
            <span className="pointer-events-none absolute right-20 whitespace-nowrap rounded-xl bg-gradient-to-b from-zinc-800 to-zinc-900 px-3 py-1.5 text-xs font-medium text-white border border-zinc-700 shadow-[0_4px_0_#000,0_10px_20px_rgba(0,0,0,0.4)] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
              Ask Zohaib AI
            </span>
          </>
        )}
      </button>
    </div>
  );
}