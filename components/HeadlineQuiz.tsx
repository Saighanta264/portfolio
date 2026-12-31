"use client";

import { useState } from "react";

const topics = ["Business", "Sci/Tech"] as const;
type Topic = (typeof topics)[number];

/** Headlines from the AG News test set that the model got wrong. */
const headlines: { text: string; label: Topic; model: Topic }[] = [
  { text: "Dell Exits Low-End China Consumer PC Market", label: "Sci/Tech", model: "Business" },
  { text: "Intel to delay product aimed for high-definition TVs", label: "Business", model: "Sci/Tech" },
  { text: "Vodafone hires Citi for Cesky bid", label: "Sci/Tech", model: "Business" },
];

export default function HeadlineQuiz() {
  const [picks, setPicks] = useState<(Topic | undefined)[]>([]);

  return (
    <div className="quiz">
      {headlines.map(({ text, label, model }, i) => (
        <div key={text}>
          <p>{text}</p>
          <span>
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                aria-pressed={picks[i] === topic}
                onClick={() => setPicks((old) => headlines.map((_, j) => (j === i ? topic : old[j])))}
              >
                {topic}
              </button>
            ))}
          </span>
          <p className="ans" aria-live="polite">
            {picks[i] &&
              `${picks[i] === label ? "You got it." : "Not this time."} It was filed under ${label}. The model said ${model}.`}
          </p>
        </div>
      ))}
      <p className="cap">Real headlines from the AG News test set. The model got all three wrong.</p>
    </div>
  );
}
