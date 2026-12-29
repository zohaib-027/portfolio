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
      {/* Minimal Editorial Inline Pill */}
      <span className="relative inline-flex max-w-full items-center rounded-lg border border-[#E85D2A]/25 bg-[#E85D2A]/10 px-2.5 py-0.5 font-mono text-[0.9em] font-bold tracking-tight text-[#C84A1B]">
        <span className="break-words">{displayedText}</span>

        {/* Crisp Editorial Orange Caret */}
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-[1.05em] w-[2px] shrink-0 rounded-full bg-[#E85D2A] animate-pulse"
          />
        )}
      </span>

      {/* Screen-Reader Live Announcement */}
      <span className="sr-only">{words[wordIndex % words.length]}</span>
    </span>
  );
}