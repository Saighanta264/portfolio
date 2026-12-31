"use client";

import { useEffect, useRef, useState } from "react";

/** A real run from the multi-agent-rag repo. */
const steps: { agent: string; did: string; rejected?: boolean }[] = [
  { agent: "Planner", did: "Splits it into two searches" },
  { agent: "Retriever", did: "Finds 4 passages and drafts an answer" },
  { agent: "Critic", did: "“The draft does not address: rejected.”", rejected: true },
  { agent: "Retriever", did: "Adds a passage and writes a longer answer" },
  { agent: "Critic", did: "“The draft does not address: rejected.”", rejected: true },
  { agent: "Retriever", did: "Tries once more" },
  { agent: "Critic", did: "Out of retries, so the answer goes through" },
];

export default function AgentRun() {
  const root = useRef<HTMLDivElement>(null);
  // null shows every step, so the run is readable before or without the animation.
  const [reached, setReached] = useState<number | null>(null);

  useEffect(() => {
    if (!root.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watcher.disconnect();
        let count = 0;
        setReached(0);
        timer = setInterval(() => {
          count += 1;
          setReached(count);
          if (count === steps.length) clearInterval(timer);
        }, 650);
      },
      { threshold: 0.6 },
    );
    watcher.observe(root.current);
    return () => {
      watcher.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="run" ref={root}>
      <p className="q">
        How is the lookahead chosen in speculative decoding, and how is the cache rolled back when drafted
        tokens are rejected?
      </p>
      <ol>
        {steps.map(({ agent, did, rejected }, i) => (
          <li
            key={i}
            className={[rejected && "no", reached !== null && i >= reached && "wait"].filter(Boolean).join(" ")}
          >
            <b>{agent}</b>
            <span>{did}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
