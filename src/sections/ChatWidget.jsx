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
    <div className="fixed bottom-5 right-5 z-[999] font-sans [perspective:1400px]">
      <style>{`
        @keyframes zb-pop-3d {
          0% { opacity: 0; transform: translateY(28px) rotateX(-16deg) rotateY(6deg) scale(0.92); }
          100% { opacity: 1; transform: translateY(0) rotateX(0deg) rotateY(0deg) scale(1); }
        }
        @keyframes zb-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        .zb-pop-3d {
          transform-origin: bottom right;
          transform-style: preserve-3d;
          animation: zb-pop-3d 0.38s cubic-bezier(0.18, 0.9, 0.32, 1.18) both;
        }
        .zb-float {
          animation: zb-float 3.4s ease-in-out infinite;
        }
        .zb-float:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .zb-pop-3d, .zb-float { animation: none; }
        }
      `}</style>

      {/* 3D Chat Window */}
      {open && (
        <div className="zb-pop-3d mb-5 w-[min(345px,calc(100vw-2.5rem))] sm:w-[390px] rounded-[28px] bg-gradient-to-b from-slate-800/95 via-zinc-900/95 to-zinc-950/98 backdrop-blur-2xl border border-white/15 shadow-[0_10px_0_#050816,0_12px_2px_rgba(34,211,238,0.12),0_40px_80px_rgba(0,0,0,0.8),0_0_50px_rgba(56,189,248,0.18),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-1px_1px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col">
          {/* 3D Header */}
          <div className="relative z-10 flex items-center justify-between px-4 py-4 bg-gradient-to-b from-white/[0.08] via-slate-900/90 to-zinc-950/95 border-b border-black/70 shadow-[0_8px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.18)]">
            {/* Subtle top neon edge highlight */}
            <div className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />

            <div className="flex items-center gap-3">
              {/* 3D Avatar Cube */}
              <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-800 text-white border border-white/25 shadow-[0_5px_0_#1e1b4b,0_10px_22px_rgba(34,211,238,0.35),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-3px_6px_rgba(0,0,0,0.35)]">
                <svg className="h-5 w-5 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
                <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-600 ring-2 ring-zinc-950 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-white leading-tight tracking-wide drop-shadow-[0_2px_2px_rgba(0,0,0,0.7)]">
                  Zohaib AI Assistant
                </h3>
                <p className="text-[11px] text-zinc-400 flex items-center gap-1.5 mt-0.5">
                  <span className="text-emerald-400 font-semibold">Online</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-cyan-300/80">Custom PyTorch Model</span>
                </p>
              </div>
            </div>

            {/* 3D Close Button */}
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-xl p-2 text-zinc-300 bg-gradient-to-b from-zinc-700 to-zinc-900 border border-white/10 shadow-[0_4px_0_#09090b,0_6px_12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] hover:text-white hover:from-zinc-600 hover:to-zinc-800 active:translate-y-[3px] active:shadow-[0_1px_0_#09090b] transition-all"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Recessed 3D Messages Well */}
          <div className="p-4 h-[325px] overflow-y-auto space-y-3.5 bg-[#070b14] shadow-[inset_0_12px_28px_rgba(0,0,0,0.85),inset_0_-8px_20px_rgba(0,0,0,0.65)]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line break-words ${
                    msg.sender === "user"
                      ? "bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 text-white rounded-br-sm border border-white/20 shadow-[0_5px_0_#172554,0_12px_22px_rgba(37,99,235,0.35),inset_0_1px_1px_rgba(255,255,255,0.4)]"
                      : "bg-gradient-to-b from-slate-800/95 to-zinc-900/95 text-zinc-100 border border-white/10 rounded-bl-sm shadow-[0_5px_0_#020617,0_12px_20px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.14)]"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-2 px-1 text-[10px] font-medium text-zinc-500 tracking-wide">
                  {msg.time}
                </span>
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="px-4 py-3.5 rounded-2xl rounded-bl-sm bg-gradient-to-b from-slate-800 to-zinc-900 border border-white/10 shadow-[0_5px_0_#020617,inset_0_1px_0_rgba(255,255,255,0.14)] flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-br from-cyan-300 to-blue-600 shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-bounce [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 rounded-full bg-gradient-to-br from-blue-300 to-indigo-600 shadow-[0_0_8px_rgba(99,102,241,0.8)] animate-bounce [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 rounded-full bg-gradient-to-br from-indigo-300 to-violet-600 shadow-[0_0_8px_rgba(167,139,250,0.8)] animate-bounce" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* 3D Tactile Quick Suggestion Chips */}
          <div className="px-3.5 pt-3 pb-3.5 border-t border-white/5 bg-gradient-to-b from-zinc-900 to-zinc-950 flex gap-2 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map((item) => (
              <button
                key={item}
                type="button"
                disabled={loading}
                onClick={() => sendMessage(item)}
                className="shrink-0 text-[11px] font-semibold px-3.5 py-1.5 rounded-full bg-gradient-to-b from-slate-700/90 to-zinc-900 text-zinc-200 border border-white/10 shadow-[0_4px_0_#020617,0_6px_12px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] hover:text-white hover:from-cyan-500 hover:to-indigo-600 hover:border-cyan-300/40 active:translate-y-[3px] active:shadow-[0_1px_0_#020617] transition-all disabled:opacity-50 disabled:pointer-events-none"
              >
                {item}
              </button>
            ))}
          </div>

          {/* 3D Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 pb-4 border-t border-black/80 bg-gradient-to-b from-slate-800/60 to-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] flex items-center gap-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className="flex-1 min-w-0 bg-black/70 text-zinc-100 placeholder-zinc-500 text-sm px-4 py-2.5 rounded-2xl outline-none border border-white/10 shadow-[inset_0_4px_10px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.08)] focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="h-11 w-11 shrink-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-700 text-white border border-white/20 shadow-[0_5px_0_#1e1b4b,0_10px_18px_rgba(37,99,235,0.45),inset_0_2px_2px_rgba(255,255,255,0.4)] hover:brightness-110 active:translate-y-[4px] active:shadow-[0_1px_0_#1e1b4b] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:active:translate-y-0"
            >
              <svg className="h-4 w-4 drop-shadow-[0_2px_1px_rgba(0,0,0,0.4)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* 3D Floating AI Agent Sphere Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle AI Chat"
        className={`ml-auto relative group flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-800 text-white border border-white/30 shadow-[0_8px_0_#172554,0_22px_38px_rgba(34,211,238,0.42),0_0_28px_rgba(79,70,229,0.5),inset_0_4px_6px_rgba(255,255,255,0.5),inset_0_-6px_10px_rgba(0,0,0,0.4)] transition-all duration-200 hover:-translate-y-1 hover:brightness-110 active:translate-y-[6px] active:shadow-[0_2px_0_#172554,inset_0_4px_8px_rgba(0,0,0,0.45)] ${
          !open ? "zb-float" : ""
        }`}
      >
        {/* Top glossy specular reflection for real 3D sphere look */}
        <span className="pointer-events-none absolute top-1.5 left-3 h-4 w-7 rounded-full bg-white/30 blur-[2px] -rotate-12" />

        {open ? (
          <svg className="relative h-6 w-6 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <>
            {/* AI Robot / Agent Icon */}
            <svg className="relative h-8 w-8 drop-shadow-[0_3px_2px_rgba(0,0,0,0.5)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m-6 6H4m16 0h-2M7 8h10a2 2 0 012 2v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7a2 2 0 012-2z" />
              <circle cx="9.5" cy="13.5" r="1" fill="currentColor" />
              <circle cx="14.5" cy="13.5" r="1" fill="currentColor" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 16.5h5" />
            </svg>

            {/* Online Green Dot */}
            <span className="absolute top-0.5 right-0.5 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-gradient-to-br from-emerald-300 to-emerald-600 border-2 border-zinc-950 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
            </span>

            {/* 3D Hover Tooltip */}
            <span className="pointer-events-none absolute right-20 whitespace-nowrap rounded-xl bg-gradient-to-b from-slate-800 to-zinc-950 px-3.5 py-2 text-xs font-semibold text-white border border-white/15 shadow-[0_5px_0_#020617,0_12px_24px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.2)] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
              Ask Zohaib AI
            </span>
          </>
        )}
      </button>
    </div>
  );
}