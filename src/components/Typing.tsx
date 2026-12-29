"use client";

import { useEffect, useState } from "react";

/** Types a line out, waits, and starts again. Shows the whole line when not playing. */
export default function Typing({ text, playing = true, speed = 38, loop = true }: { text: string; playing?: boolean; speed?: number; loop?: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!playing) return;
    let n = 0;
    let wait = 0;
    setCount(0);
    const timer = setInterval(() => {
      if (n < text.length) setCount(++n);
      else if (loop && ++wait > 60) {
        n = wait = 0;
        setCount(0);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, playing, speed, loop]);
  if (!playing) return <>{text}</>;
  return (
    <>
      {text.slice(0, count)}
      <span className="caret" />
    </>
  );
}
