import Image from "next/image";
import type { ReactNode } from "react";
import AgentRun from "@/components/AgentRun";
import { SpeedChart, TrainingChart } from "@/components/Charts";
import HeadlineQuiz from "@/components/HeadlineQuiz";
import Hero from "@/components/Hero";
import dashboard from "@/images/goblin-dashboard.webp";
import refused from "@/images/goblin-refused.webp";

const EMAIL = "ratnasaisai3266@gmail.com";
const PHONE = "(561) 344-8794";
const GITHUB = "https://github.com/Saighanta264";
const LINKEDIN = "https://www.linkedin.com/in/hem-ratna-sai-ghanta-83142a24b";

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function RepoLinks({ repo }: { repo: string }) {
  return (
    <p className="links">
      <Out href={`${GITHUB}/${repo}`}>See the code</Out>
      <Out href={`${GITHUB}/${repo}/blob/main/docs/REPORT.md`}>Read the write-up</Out>
    </p>
  );
}

function Project({
  name,
  title,
  color,
  figure,
  children,
}: {
  name: string;
  title: string;
  color: string;
  figure: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className={`case ${color}`}>
      <div className="tx">
        <p className="name">{name}</p>
        <h3>{title}</h3>
        {children}
      </div>
      {figure}
    </article>
  );
}

const skills = [
  ["Agents and LLMs", "Tool use, agent loops, guardrails, LangGraph, LangChain, RAG, FAISS, Anthropic and OpenAI APIs"],
  ["Machine learning", "PyTorch, Hugging Face, BERT fine-tuning, reinforcement learning, scikit-learn, XGBoost, TensorFlow"],
  ["Backend and data", "FastAPI, Flask, PostgreSQL, SQL, Redis, Celery, pandas, NumPy"],
  ["Everyday tools", "Python, TypeScript, JavaScript, Next.js, Docker, GitHub Actions, MLflow, pytest, Git"],
];

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <section className="w made">
          <div className="tx">
            <h2>That lamp taught itself with my code</h2>
            <p>
              A small neural network is balancing it live in your browser. Fifty times a second it looks at the
              angle and the speed, then picks left or right. Nobody told it how. It worked that out by trying and
              failing thousands of times.
            </p>
            <p>
              I wrote four versions of the training method to see which learns soonest. The best needed 26% fewer
              attempts than the basic one. Each line here is one full training run.
            </p>
            <RepoLinks repo="rl-policy-gradients" />
          </div>
          <TrainingChart />
        </section>

        <section className="w" id="work">
          <h2 className="lead">More things I’ve built</h2>
          <div className="stack">
            <Project
              name="GOBLIN"
              title="A money agent that can be told no"
              color="sage"
              figure={
                <div className="shot">
                  <Image
                    className="full"
                    src={dashboard}
                    unoptimized
                    alt="GOBLIN dashboard showing a health score of 70, $8,420 cash, safety limits, and a $1,200 transfer blocked for exceeding the $1,000 limit"
                  />
                  <Image
                    className="zoom"
                    src={refused}
                    unoptimized
                    alt="Suggested actions panel: transfer $1,200 to savings, with the message Blocked by guardrail: $1200.00 exceeds the $1000 per-transfer limit"
                  />
                </div>
              }
            >
              <p>
                GOBLIN watches a bank account and suggests moves, like topping up your savings. Before any money
                goes anywhere, five fixed limits have to agree, and the AI has no say in them.
              </p>
              <p>
                In this screenshot a $1,200 transfer gets approved. The code still refuses, because the limit is
                $1,000.
              </p>
              <p className="links">
                <span>Real dashboard, demo data. The code is private, but I’m happy to walk you through it.</span>
              </p>
            </Project>

            <Project name="Multi-Agent RAG" title="Three agents, one of them fussy" color="blue" figure={<AgentRun />}>
              <p>
                One agent plans the search, one finds the passages, and one checks the answer. My first checker was
                so strict that it made the answers worse. I measured it, fixed it and wrote down why.
              </p>
              <p>This is a real run. The checker sent the answer back twice before it ran out of retries.</p>
              <RepoLinks repo="multi-agent-rag" />
            </Project>

            <Project
              name="Speculative Decoding"
              title="Getting a language model to type faster"
              color="brick"
              figure={<SpeedChart />}
            >
              <p>
                A small model guesses the next few words and a big one checks them all in one go. When the text is
                predictable, that’s much quicker. When it’s a story, the guesses are mostly wrong and it’s slower.
              </p>
              <p>I wrote it from scratch in PyTorch. The output is exactly the same as without it.</p>
              <RepoLinks repo="speculative-decoding-study" />
            </Project>

            <Project
              name="News Classifier"
              title="It’s right nine times out of ten. These are the others."
              color="sand"
              figure={<HeadlineQuiz />}
            >
              <p>
                I trained a small BERT model to sort news into four topics. It got 90% of 7,600 articles right. What
                it mixes up most is business and technology, and honestly, so do I. Try these three.
              </p>
              <RepoLinks repo="bert-text-classification" />
            </Project>

            <Project
              name="CodeForge"
              title="An agent that writes code and runs it"
              color="teal"
              figure={
                <ol className="steps">
                  <li>
                    You ask<span>Describe what you want built</span>
                  </li>
                  <li>
                    It writes<span>The agent creates the files</span>
                  </li>
                  <li>
                    It runs them<span>And reads whatever went wrong</span>
                  </li>
                  <li>
                    It fixes them<span>Then you download the result</span>
                  </li>
                </ol>
              }
            >
              <p>
                You describe a task in the browser. It writes the files, runs them, reads what went wrong and tries
                again. I wrote the whole loop by hand in Python, without an agent framework.
              </p>
              <p className="links">
                <span>Private code. I’m happy to walk you through it.</span>
              </p>
            </Project>
          </div>
        </section>

        <section className="w about" id="about">
          <h2>About me</h2>
          <div>
            <p className="big">
              I finished my master’s in computer science at Florida Atlantic University in May 2026, and I live in
              Delray Beach. I like the part after the demo works, when you find out what it does with bad input, a
              stubborn critic or someone pushing it over.
            </p>
            <div className="facts">
              <div>
                <h3>Education</h3>
                <p>
                  <b>M.S. Computer Science</b>
                  <br />
                  Florida Atlantic University, May 2026
                </p>
                <p>
                  <b>B.E. Computer Science and Engineering</b>
                  <br />
                  Vignan University, India
                </p>
              </div>
              <div>
                <h3>Courses</h3>
                <p>Machine Learning Specialization, DeepLearning.AI and Stanford Online</p>
                <p>AI for Beginners, Microsoft</p>
                <p>Advanced Python, freeCodeCamp</p>
              </div>
              <div className="all">
                <h3>What I work with</h3>
                <dl className="skills">
                  {skills.map(([group, list]) => (
                    <div key={group}>
                      <dt>{group}</dt>
                      <dd>{list}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="all">
                <h3>Earlier projects</h3>
                <p>
                  <Out href={`${GITHUB}/image-classification-cnn`}>Image classification</Out>,{" "}
                  <Out href={`${GITHUB}/heart-disease-prediction`}>heart disease prediction</Out> and{" "}
                  <Out href={`${GITHUB}/sentiment-analysis-engine`}>sentiment analysis</Out>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="w">
          <h2>Looking for an AI engineer?</h2>
          <p className="mail">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p className="last">
            <span>{PHONE}</span>
            <Out href={LINKEDIN}>LinkedIn</Out>
            <Out href={GITHUB}>GitHub</Out>
            <a href="#hero">Back to the lamp</a>
          </p>
        </div>
      </footer>
    </>
  );
}
