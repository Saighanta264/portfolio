import { basicRuns, bestRuns } from "@/lib/trainingRuns";

export function TrainingChart() {
  return (
    <div className="rl">
      <div>
        <svg
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          role="img"
          aria-label="Training runs: the best version reaches the goal sooner than the basic one"
        >
          <path className="goal" d="M0 20H1000" />
          {basicRuns.map((d) => (
            <path key={d} className="old" d={d} />
          ))}
          {bestRuns.map((d) => (
            <path key={d} className="best" d={d} />
          ))}
        </svg>
        <span className="g">Goal</span>
      </div>
      <p className="axis">
        <span>First attempt</span>
        <span>2,000 attempts</span>
      </p>
      <p className="key">
        <span className="kb">Best version</span>
        <span className="ko">Basic version</span>
      </p>
    </div>
  );
}

/** Speed compared with running the big model alone, which is 1. */
const speeds = [
  { kind: "Code", speed: 1.542 },
  { kind: "Facts", speed: 1.452 },
  { kind: "Word problems", speed: 1.293 },
  { kind: "Letters", speed: 1.138 },
  { kind: "Stories", speed: 0.877 },
];
const FULL_BAR = 1.6;

export function SpeedChart() {
  return (
    <div className="bars">
      <p className="base">
        <span>Normal speed</span>
      </p>
      {speeds.map(({ kind, speed }) => (
        <div key={kind} className={speed < 1 ? "slow" : undefined}>
          <span>{kind}</span>
          <i>
            <u style={{ width: `${(speed / FULL_BAR) * 100}%` }} />
          </i>
          <b>{speed.toFixed(2)}×</b>
        </div>
      ))}
      <p className="cap">One prompt of each kind, measured with GPT-2 Medium on a CPU.</p>
    </div>
  );
}
