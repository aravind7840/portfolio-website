import { useEffect, useState } from "react";

export function useTypingText(words: string[], speed = 70, pause = 1300) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) setIsDeleting(true);
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length === 0) {
            setIsDeleting(false);
            setWordIndex((index) => (index + 1) % words.length);
          }
        }
      },
      !isDeleting && text === current ? pause : isDeleting ? speed / 1.5 : speed,
    );

    return () => window.clearTimeout(timeout);
  }, [isDeleting, pause, speed, text, wordIndex, words]);

  return text;
}