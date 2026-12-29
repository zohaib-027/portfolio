import { useState, useRef, useEffect } from "react";

const API_URL = "https://portfolio-ai-backend-mtcj.onrender.com/api/chat";
const AI_AVATAR =
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=ZohaibAI&backgroundColor=E85D2A,18181b";

const QUICK_PROMPTS = ["Projects", "Skills", "Experience", "Contact"];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I'm M. Zohaib Butt's AI agent. Feel free to ask me about his projects, skills, experience, certifications, or contact details.",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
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

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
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
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "The server is waking up (Render free tier). Please try again in 15–20 seconds!",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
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
    <div className="fixed bottom-4 right-4 z-[999] font-sans sm:bottom-5 sm:right-5">
      <style>{`
        @keyframes zb-slide-up {
          0% { opacity: 0; transform: translateY(14px) scale(0.97); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .zb-slide-up {
          transform-origin: bottom right;
          animation: zb-slide-up 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .zb-slide-up { animation: none; }
        }
      `}</style>

      {/* Editorial Chat Window */}
      {open && (
        <div className="zb-slide-up mb-3 flex max-h-[calc(100vh-96px)] w-[min(340px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-zinc-950/15 bg-white shadow-[0_20px_50px_rgba(24,24,27,0.14)] sm:w-[375px]">
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-zinc-950/10 bg-white px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-zinc-950/10 bg-[#F7F6F2]">
                <img
                  src={AI_AVATAR}
                  alt="Zohaib AI"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-0.5 right-0.5 h-2.5 w-2.5 rounded-full bg-[#E85D2A] ring-2 ring-white" />
              </div>

              <div>
                <h3 className="font-display text-sm font-black leading-tight tracking-tight text-zinc-950">
                  Zohaib AI Assistant
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E85D2A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E85D2A] animate-pulse" />
                  <span>Online</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-950/10 bg-[#F7F6F2] text-zinc-600 transition-colors hover:border-[#E85D2A] hover:bg-[#E85D2A] hover:text-white"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="min-h-[200px] flex-1 space-y-3 overflow-y-auto bg-[#F7F6F2] p-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line break-words rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    msg.sender === "user"
                      ? "rounded-br-sm bg-[#E85D2A] font-medium text-white shadow-sm"
                      : "rounded-bl-sm border border-zinc-950/10 bg-white text-zinc-800 shadow-[0_2px_8px_rgba(24,24,27,0.03)]"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 px-1 font-mono text-[10px] font-medium text-zinc-400">
                  {msg.time}
                </span>
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-zinc-950/10 bg-white px-4 py-3 shadow-sm">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E85D2A] [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E85D2A] [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E85D2A]" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick Prompts */}
          <div className="flex shrink-0 gap-1.5 overflow-x-auto border-t border-zinc-950/10 bg-white px-3.5 py-2.5">
            {QUICK_PROMPTS.map((item) => (
              <button
                key={item}
                type="button"
                disabled={loading}
                onClick={() => sendMessage(item)}
                className="shrink-0 rounded-full border border-zinc-950/10 bg-[#F7F6F2] px-3 py-1 text-[11px] font-bold text-zinc-700 transition-colors hover:border-[#E85D2A] hover:bg-[#E85D2A] hover:text-white disabled:pointer-events-none disabled:opacity-50"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex shrink-0 items-center gap-2 border-t border-zinc-950/10 bg-white p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className="min-w-0 flex-1 rounded-xl border border-zinc-950/15 bg-[#F7F6F2] px-3.5 py-2 text-sm text-zinc-950 placeholder-zinc-400 outline-none transition focus:border-[#E85D2A] focus:bg-white"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E85D2A] text-white transition-colors hover:bg-[#cf4f20] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Editorial Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle AI Chat"
        className="group relative ml-auto flex h-13 w-13 items-center justify-center rounded-2xl border border-zinc-950/10 bg-zinc-950 text-white shadow-[0_12px_28px_rgba(24,24,27,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E85D2A] sm:h-14 sm:w-14"
      >
        {open ? (
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.4}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <>
            <img
              src={AI_AVATAR}
              alt="Ask Zohaib AI"
              className="h-9 w-9 rounded-xl object-cover"
            />
            <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2A] opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-[#E85D2A]" />
            </span>
            <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-lg border border-zinc-950/10 bg-white px-3 py-1.5 text-xs font-bold text-zinc-950 shadow-md opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
              Ask Zohaib AI
            </span>
          </>
        )}
      </button>
    </div>
  );
}