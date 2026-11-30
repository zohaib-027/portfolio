import { useEffect, useState } from "react";

export function TypingText({
  words = [],
  typingSpeed = 72,
  deletingSpeed = 38,
  pauseDuration = 1600,
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Respect user reduced-motion accessibility preference
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!words || words.length === 0 || prefersReducedMotion) return;

    const currentWord = words[wordIndex % words.length];
    const isComplete = text === currentWord;
    const isEmpty = text === "";

    const timeout = setTimeout(
      () => {
        if (!deleting && isComplete) {
          setDeleting(true);
          return;
        }
        if (deleting && isEmpty) {
          setDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
          return;
        }
        setText(currentWord.slice(0, text.length + (deleting ? -1 : 1)));
      },
      isComplete ? pauseDuration : deleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [
    deleting,
    text,
    wordIndex,
    words,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    prefersReducedMotion,
  ]);

  if (!words || words.length === 0) return null;

  const displayedText = prefersReducedMotion ? words[0] : text;

  return (
    <span className="inline-flex max-w-full flex-wrap items-center align-baseline">
      {/* Frosted Glass Inline Pill Badge */}
      <span className="relative inline-flex items-center rounded-lg border border-cyan-300/25 bg-cyan-400/[0.08] px-2.5 py-0.5 font-mono text-[0.92em] font-semibold tracking-tight text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.14)] backdrop-blur-md">
        {/* Subtle Gradient Text */}
        <span className="bg-gradient-to-r from-cyan-200 via-sky-200 to-indigo-200 bg-clip-text text-transparent">
          {displayedText}
        </span>

        {/* Glowing Precision Caret */}
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-[1.1em] w-[2px] shrink-0 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.95)] animate-pulse"
          />
        )}
      </span>

      {/* Screen-Reader Live Announcement */}
      <span className="sr-only">{words[wordIndex % words.length]}</span>
    </span>
  );
}