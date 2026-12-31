"use client";

import { useEffect, useRef, useState } from "react";
import type { LampScene } from "@/lib/scene/lampScene";

const INTRO =
  "An AI trained with my code is balancing this lamp. It takes a random knock every few seconds. Add your own.";

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<LampScene | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "flat">("loading");
  const [message, setMessage] = useState(INTRO);
  const [score, setScore] = useState({ seconds: 0, survived: 0 });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let gone = false;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("@/lib/scene/lampScene")
      .then(({ startLampScene }) => {
        if (gone || !canvas.current || !root.current) return;
        scene.current = startLampScene({
          canvas: canvas.current,
          root: root.current,
          follow: !calm,
          onSay: setMessage,
          onTick: (seconds, survived) => setScore({ seconds, survived }),
        });
        scene.current.play(!calm);
        setPlaying(!calm);
        setStatus("ready");
      })
      // No 3D in this browser: show the name as plain text instead.
      .catch(() => setStatus("flat"));
    return () => {
      gone = true;
      scene.current?.destroy();
      scene.current = null;
    };
  }, []);

  function play(on: boolean) {
    scene.current?.play(on);
    setPlaying(on);
  }

  function push(direction: 1 | -1) {
    scene.current?.push(direction);
    if (!playing) play(true);
  }

  return (
    <header id="hero" ref={root} className={status}>
      <canvas
        id="scene"
        ref={canvas}
        role="img"
        aria-label="A cart balancing a tall lamp in front of the name Sai Ghanta. A trained model keeps the lamp upright."
        onPointerDown={() => !playing && play(true)}
      />
      <p className="flatname" aria-hidden="true">
        Sai Ghanta
      </p>
      <div className="over w">
        <div className="bar">
          <h1>Hem Ratna Sai Ghanta</h1>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="low">
          <p className="pitch">
            AI and machine learning engineer. I build agents, and I test what they do when things go wrong.
          </p>
          <div className="game">
            <p aria-live="polite">{message}</p>
            <p>
              Upright for <b>{clock(score.seconds)}</b>, pushes survived <b>{score.survived}</b>
            </p>
            <div className="push">
              <button type="button" onClick={() => push(-1)}>
                Push left
              </button>
              <button type="button" onClick={() => push(1)}>
                Push right
              </button>
              <button type="button" className="quiet" onClick={() => play(!playing)}>
                {playing ? "Pause" : "Play"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <noscript>
        <style>{".flatname{display:block!important}.game{display:none}"}</style>
      </noscript>
    </header>
  );
}
