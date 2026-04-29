"use client";

import { useState, useEffect } from "react";

const words = ["Global Payments", "Study Abroad", "Subscriptions", "Online Shopping", "Your Dreams"];

export default function TypingEffect() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const speed = deleting ? 40 : 80;

    if (!deleting && text === current) {
      setTimeout(() => setDeleting(true), 2000);
      return;
    }
    if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
      return;
    }

    const timer = setTimeout(() => {
      setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex]);

  return (
    <span className="text-gradient">
      {text}
      <span className="animate-blink ml-0.5 inline-block w-[2px] h-[1em] bg-emerald-500 align-middle" />
    </span>
  );
}
