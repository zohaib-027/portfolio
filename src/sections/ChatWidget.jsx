import { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

const API_URL = "https://portfolio-ai-backend-mtcj.onrender.com/api/chat";
const AI_AVATAR =
  "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=ZohaibAI&backgroundColor=E85D2A,18181b";

const QUICK_PROMPTS = ["Projects", "Skills", "Experience", "Contact"];

// Custom 3D-styled mini robot launcher icon (SVG)
function Robot3DIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-10 w-10 drop-shadow-[0_6px_10px_rgba(24,24,27,0.35)] sm:h-11 sm:w-11"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="botBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E6E3DA" />
          <stop offset="100%" stopColor="#C9C5B9" />
        </linearGradient>
        <linearGradient id="botVisor" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id="botOrange" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF8A58" />
          <stop offset="100%" stopColor="#E85D2A" />
        </linearGradient>
      </defs>

      {/* Antenna */}
      <rect x="30" y="6" width="4" height="10" rx="2" fill="#27272A" />
      <circle cx="32" cy="6" r="4" fill="url(#botOrange)" />

      {/* Side Ear Pods */}
      <rect x="6" y="25" width="7" height="16" rx="3.5" fill="url(#botOrange)" />
      <rect x="51" y="25" width="7" height="16" rx="3.5" fill="url(#botOrange)" />

      {/* 3D Robot Head / Helmet */}
      <rect
        x="11"
        y="15"
        width="42"
        height="34"
        rx="12"
        fill="url(#botBody)"
        stroke="#18181B"
        strokeWidth="1.5"
      />
      {/* Top Gloss Highlight */}
      <path
        d="M21 17H43C46.5 17 49 18.5 50 21C45 19.5 39 19 32 19C25 19 19 19.5 14 21C15 18.5 17.5 17 21 17Z"
        fill="#FFFFFF"
        opacity="0.85"
      />

      {/* Dark Visor Screen */}
      <rect x="17" y="23" width="30" height="18" rx="6" fill="url(#botVisor)" />

      {/* Glowing Orange Eyes */}
      <circle cx="25.5" cy="32" r="3.2" fill="#E85D2A" />
      <circle cx="26.4" cy="31" r="1" fill="#FFD3C2" />
      <circle cx="38.5" cy="32" r="3.2" fill="#E85D2A" />
      <circle cx="39.4" cy="31" r="1" fill="#FFD3C2" />

      {/* Subtle Smile / Voice Bar */}
      <path
        d="M28 37.5C29.5 38.8 34.5 38.8 36 37.5"
        stroke="#FF8A58"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Neck Base Shadow */}
      <rect x="24" y="49" width="16" height="5" rx="2.5" fill="#18181B" />
      <rect x="28" y="51" width="8" height="2" rx="1" fill="#E85D2A" />
    </svg>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [canTrackPointer, setCanTrackPointer] = useState(false);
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
  const panelRef = useRef(null);

  // Normalized mouse coordinates (-1 to 1) & % for orange spotlight
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const mousePxX = useMotionValue(50);
  const mousePxY = useMotionValue(50);

  const smoothX = useSpring(normX, { stiffness: 180, damping: 24, mass: 0.4 });
  const smoothY = useSpring(normY, { stiffness: 180, damping: 24, mass: 0.4 });

  // Subtle 3D tilt for the chat window
  const rotateX = useTransform(smoothY, [-1, 1], [3, -3]);
  const rotateY = useTransform(smoothX, [-1, 1], [-3, 3]);

  // Subtle parallax for 3D background ring inside chat area
  const bgX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const bgY = useTransform(smoothY, [-1, 1], [-10, 10]);

  // Interactive Orange Cursor Spotlight
  const cursorSpotlight = useMotionTemplate`radial-gradient(280px circle at ${mousePxX}% ${mousePxY}%, rgba(232, 93, 42, 0.14), rgba(232, 93, 42, 0.03) 45%, transparent 72%)`;

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setCanTrackPointer(hoverQuery.matches && !motionQuery.matches);
    };

    update();
    hoverQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);

    return () => {
      hoverQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open]);

  const handlePointerMove = (e) => {
    if (!canTrackPointer || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    mousePxX.set(relX * 100);
    mousePxY.set(relY * 100);
    normX.set(relX * 2 - 1);
    normY.set(relY * 2 - 1);
  };

  const handlePointerLeave = () => {
    normX.set(0);
    normY.set(0);
    mousePxX.set(50);
    mousePxY.set(50);
  };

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
    <div className="fixed bottom-4 right-4 z-[999] font-sans [perspective:1200px] sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={{ opacity: 0, y: 18, scale: 0.96, rotateX: -8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 14, scale: 0.96, rotateX: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={
              canTrackPointer
                ? { rotateX, rotateY, transformStyle: "preserve-3d" }
                : undefined
            }
            className="relative mb-3 flex max-h-[calc(100vh-96px)] w-[min(340px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-zinc-950/15 bg-white shadow-[0_24px_60px_rgba(24,24,27,0.16)] sm:w-[375px]"
          >
            {/* Interactive Orange Cursor Spotlight */}
            {canTrackPointer && (
              <motion.div
                aria-hidden="true"
                style={{ background: cursorSpotlight }}
                className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
              />
            )}

            {/* Header */}
            <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-zinc-950/10 bg-white/95 px-4 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-zinc-950/10 bg-[#F7F6F2] shadow-sm">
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
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E85D2A]" />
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

            {/* Messages Area with Subtle 3D Grid & Floating Orbital Ring */}
            <div className="relative min-h-[200px] flex-1 overflow-hidden bg-[#F7F6F2]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(232,93,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,24,27,0.04)_1px,transparent_1px)] bg-[size:28px_28px]"
              />

              <motion.div
                aria-hidden="true"
                style={canTrackPointer ? { x: bgX, y: bgY } : undefined}
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-dashed border-[#E85D2A]/25"
              />

              <div className="relative z-10 h-full space-y-3 overflow-y-auto p-4">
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
                          ? "rounded-br-sm bg-[#E85D2A] font-medium text-white shadow-[0_6px_16px_rgba(232,93,42,0.28)]"
                          : "rounded-bl-sm border border-zinc-950/10 bg-white/95 text-zinc-800 shadow-[0_4px_12px_rgba(24,24,27,0.04)] backdrop-blur-sm"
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
            </div>

            {/* Quick Prompts */}
            <div className="relative z-10 flex shrink-0 gap-1.5 overflow-x-auto border-t border-zinc-950/10 bg-white/95 px-3.5 py-2.5 backdrop-blur-sm">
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
              className="relative z-10 flex shrink-0 items-center gap-2 border-t border-zinc-950/10 bg-white p-3"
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
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E85D2A] text-white shadow-[0_6px_14px_rgba(232,93,42,0.28)] transition-all hover:bg-[#cf4f20] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating 3D Robot Toggle + Hover Speech Bubble */}
      <div
        className="relative ml-auto flex w-fit items-center justify-end"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <AnimatePresence>
          {!open && hovered && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.94 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none relative mr-3 hidden items-center gap-2 whitespace-nowrap rounded-2xl border border-zinc-950/10 bg-white px-3.5 py-2 text-xs font-bold text-zinc-950 shadow-[0_12px_28px_rgba(24,24,27,0.14)] sm:flex"
            >
              <span className="h-2 w-2 rounded-full bg-[#E85D2A] animate-pulse" />
              <span>
                Hi! I&apos;m{" "}
                <span className="text-[#E85D2A]">Zohaib&apos;s Assistant</span>
              </span>
              {/* Speech Bubble Pointer */}
              <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-r border-t border-zinc-950/10 bg-white" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle AI Chat"
          animate={open ? { y: 0 } : { y: [0, -5, 0] }}
          transition={
            open
              ? { duration: 0.2 }
              : { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }
          whileHover={{ scale: 1.08, y: -4 }}
          whileTap={{ scale: 0.95 }}
          className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border transition-colors duration-200 sm:h-16 sm:w-16 ${
            open
              ? "border-zinc-950/10 bg-zinc-950 text-white shadow-[0_14px_30px_rgba(24,24,27,0.28)] hover:bg-[#E85D2A]"
              : "border-[#E85D2A]/35 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 shadow-[0_16px_34px_rgba(24,24,27,0.32),0_0_24px_rgba(232,93,42,0.22)] hover:border-[#E85D2A]"
          }`}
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
              <Robot3DIcon />
              {/* Live Online Pulse Dot */}
              <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2A] opacity-75" />
                <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-[#E85D2A]" />
              </span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}