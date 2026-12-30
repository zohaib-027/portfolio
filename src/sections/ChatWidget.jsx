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

// Full-Body 3D Animated AI Robot Companion
function Robot3DFullBody({ hovered }) {
  return (
    <div className="relative flex flex-col items-center justify-end">
      {/* Main Floating Body */}
      <motion.svg
        viewBox="0 0 110 140"
        className="h-24 w-20 overflow-visible drop-shadow-[0_12px_18px_rgba(24,24,27,0.28)] sm:h-28 sm:w-24"
        fill="none"
        aria-hidden="true"
        animate={{
          y: [0, -7, 0],
          rotate: hovered ? [0, -3, 3, 0] : [0, 1.5, -1.5, 0],
        }}
        transition={{
          y: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
          rotate: {
            duration: hovered ? 0.9 : 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        <defs>
          <linearGradient id="armorWhite" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#EAE7DE" />
            <stop offset="100%" stopColor="#C4BFB2" />
          </linearGradient>
          <linearGradient id="armorDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3F3F46" />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
          <linearGradient id="glowOrange" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF966B" />
            <stop offset="50%" stopColor="#E85D2A" />
            <stop offset="100%" stopColor="#B83D12" />
          </linearGradient>
          <radialGradient id="thrusterGlow" cx="50%" cy="0%" r="100%">
            <stop offset="0%" stopColor="#FF8A58" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#E85D2A" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#E85D2A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Thruster Glow Under Feet */}
        <motion.ellipse
          cx="55"
          cy="122"
          rx="18"
          ry="10"
          fill="url(#thrusterGlow)"
          animate={{ opacity: [0.55, 0.95, 0.55], scaleX: [0.9, 1.12, 0.9] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "55px 122px" }}
        />

        {/* === LEGS & BOOTS === */}
        <g>
          {/* Left Leg */}
          <rect x="38" y="96" width="12" height="15" rx="5" fill="url(#armorDark)" />
          <rect
            x="34"
            y="107"
            width="18"
            height="10"
            rx="5"
            fill="url(#armorWhite)"
            stroke="#18181B"
            strokeWidth="1.5"
          />
          <rect x="38" y="114" width="10" height="3" rx="1.5" fill="#E85D2A" />

          {/* Right Leg */}
          <rect x="60" y="96" width="12" height="15" rx="5" fill="url(#armorDark)" />
          <rect
            x="58"
            y="107"
            width="18"
            height="10"
            rx="5"
            fill="url(#armorWhite)"
            stroke="#18181B"
            strokeWidth="1.5"
          />
          <rect x="62" y="114" width="10" height="3" rx="1.5" fill="#E85D2A" />
        </g>

        {/* === LEFT ARM (Subtle Sway) === */}
        <motion.g
          animate={{ rotate: [0, 6, 0, -4, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "30px 64px" }}
        >
          <circle cx="29" cy="64" r="6" fill="url(#armorDark)" />
          <rect
            x="17"
            y="64"
            width="12"
            height="24"
            rx="6"
            transform="rotate(14 17 64)"
            fill="url(#armorWhite)"
            stroke="#18181B"
            strokeWidth="1.5"
          />
          <circle cx="17" cy="90" r="5" fill="url(#glowOrange)" stroke="#18181B" strokeWidth="1.2" />
        </motion.g>

        {/* === RIGHT ARM (Waves on Hover / Idle) === */}
        <motion.g
          animate={
            hovered
              ? { rotate: [-45, -80, -45, -80, -45] }
              : { rotate: [-12, -26, -12] }
          }
          transition={{
            duration: hovered ? 1.1 : 2.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "81px 64px" }}
        >
          <circle cx="81" cy="64" r="6" fill="url(#armorDark)" />
          <rect
            x="81"
            y="64"
            width="12"
            height="24"
            rx="6"
            transform="rotate(-18 81 64)"
            fill="url(#armorWhite)"
            stroke="#18181B"
            strokeWidth="1.5"
          />
          <circle cx="94" cy="88" r="5" fill="url(#glowOrange)" stroke="#18181B" strokeWidth="1.2" />
        </motion.g>

        {/* === TORSO / CHEST === */}
        <g>
          {/* Hip / Waist Joint */}
          <rect x="42" y="90" width="26" height="8" rx="4" fill="url(#armorDark)" />
          {/* Main Chest Armor */}
          <path
            d="M32 60C32 54 38 52 55 52C72 52 78 54 78 60L74 88C73 92 68 94 55 94C42 94 37 92 36 88L32 60Z"
            fill="url(#armorWhite)"
            stroke="#18181B"
            strokeWidth="1.6"
          />
          {/* Gloss Highlight */}
          <path
            d="M38 58C44 55 66 55 72 58"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Chest Panel */}
          <rect x="41" y="61" width="28" height="20" rx="6" fill="url(#armorDark)" />
          {/* Glowing Orange AI Core */}
          <motion.circle
            cx="55"
            cy="71"
            r="6"
            fill="url(#glowOrange)"
            animate={{ scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "55px 71px" }}
          />
          <circle cx="55" cy="71" r="2.2" fill="#FFF3EE" />
          {/* Side Accent Strips */}
          <rect x="35" y="70" width="4" height="10" rx="2" fill="#E85D2A" />
          <rect x="71" y="70" width="4" height="10" rx="2" fill="#E85D2A" />
        </g>

        {/* === HEAD === */}
        <motion.g
          animate={{ rotate: hovered ? [0, 3, -3, 0] : [0, -2, 2, 0] }}
          transition={{ duration: hovered ? 1.4 : 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "55px 48px" }}
        >
          {/* Antenna */}
          <rect x="53" y="4" width="4" height="11" rx="2" fill="url(#armorDark)" />
          <motion.circle
            cx="55"
            cy="5"
            r="4.2"
            fill="url(#glowOrange)"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />

          {/* Side Ear Pods */}
          <rect x="21" y="25" width="7" height="16" rx="3.5" fill="url(#glowOrange)" stroke="#18181B" strokeWidth="1.2" />
          <rect x="82" y="25" width="7" height="16" rx="3.5" fill="url(#glowOrange)" stroke="#18181B" strokeWidth="1.2" />

          {/* Helmet Shell */}
          <rect
            x="27"
            y="14"
            width="56"
            height="37"
            rx="15"
            fill="url(#armorWhite)"
            stroke="#18181B"
            strokeWidth="1.6"
          />
          {/* Helmet Top Specular Gloss */}
          <path
            d="M38 17H72C76 17 79 19 80 22C74 20 66 19.5 55 19.5C44 19.5 36 20 30 22C31 19 34 17 38 17Z"
            fill="#FFFFFF"
            opacity="0.9"
          />

          {/* Dark Glossy Visor */}
          <rect x="34" y="22" width="42" height="21" rx="8" fill="url(#armorDark)" />

          {/* Blinking Orange AI Eyes */}
          <motion.g
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.45, 0.48, 0.52, 1] }}
            style={{ transformOrigin: "55px 32px" }}
          >
            <circle cx="46" cy="31.5" r="4" fill="#E85D2A" />
            <circle cx="47.2" cy="30.2" r="1.3" fill="#FFD9C9" />
            <circle cx="64" cy="31.5" r="4" fill="#E85D2A" />
            <circle cx="65.2" cy="30.2" r="1.3" fill="#FFD9C9" />
          </motion.g>

          {/* Smile / Voice Line */}
          <path
            d="M49 38.5C51.5 40.5 58.5 40.5 61 38.5"
            stroke="#FF966B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.g>
      </motion.svg>

      {/* Breathing Ground Shadow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 0.78, 1], opacity: [0.32, 0.18, 0.32] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="h-2.5 w-14 rounded-full bg-zinc-950 blur-[4px] -mt-2"
      />
    </div>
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

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const mousePxX = useMotionValue(50);
  const mousePxY = useMotionValue(50);

  const smoothX = useSpring(normX, { stiffness: 180, damping: 24, mass: 0.4 });
  const smoothY = useSpring(normY, { stiffness: 180, damping: 24, mass: 0.4 });

  const rotateX = useTransform(smoothY, [-1, 1], [3, -3]);
  const rotateY = useTransform(smoothX, [-1, 1], [-3, 3]);
  const bgX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const bgY = useTransform(smoothY, [-1, 1], [-10, 10]);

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
    <div className="fixed bottom-3 right-3 z-[999] font-sans [perspective:1200px] sm:bottom-5 sm:right-5">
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
            className="relative mb-3 flex max-h-[calc(100vh-110px)] w-[min(340px,calc(100vw-1.5rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-zinc-950/15 bg-white shadow-[0_24px_60px_rgba(24,24,27,0.16)] sm:w-[375px]"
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

            {/* Messages Area */}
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

      {/* Full-Body Floating 3D Robot Trigger + Hover Speech Bubble */}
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
              className="pointer-events-none relative mr-2 hidden items-center gap-2 whitespace-nowrap rounded-2xl border border-zinc-950/10 bg-white px-3.5 py-2 text-xs font-bold text-zinc-950 shadow-[0_12px_28px_rgba(24,24,27,0.14)] sm:flex"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E85D2A]" />
              <span>
                Hi! I&apos;m{" "}
                <span className="text-[#E85D2A]">Zohaib&apos;s Assistant</span>
              </span>
              <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-r border-t border-zinc-950/10 bg-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {open ? (
          <motion.button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close AI Chat"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-950/10 bg-zinc-950 text-white shadow-[0_14px_30px_rgba(24,24,27,0.28)] transition-colors hover:bg-[#E85D2A] sm:h-14 sm:w-14"
          >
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
          </motion.button>
        ) : (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open Zohaib AI Assistant"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="relative cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
          >
            <Robot3DFullBody hovered={hovered} />
          </motion.button>
        )}
      </div>
    </div>
  );
}