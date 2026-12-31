export const profile = {
  name: "Hem Ratna Sai Ghanta",
  title: "AI / ML engineer",
  tagline:
    "I build AI agents and language model tools in Python, and I test how well they work.",
  location: "Delray Beach, Florida",
  email: "ratnasaisai3266@gmail.com",
  phone: "(561) 344-8794",
  linkedin: "https://www.linkedin.com/in/hem-ratna-sai-ghanta-83142a24b",
  github: "https://github.com/Saighanta264",
  about:
    "I finished my M.S. in Computer Science at Florida Atlantic University in May 2026. Most of my recent work is AI agents: one that writes code, one that handles personal finance, and a team of three that answers questions from documents.",
};

// Add roles here and an Experience section appears on the page automatically.
export type Job = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [];

export const education = [
  {
    degree: "Master of Science, Computer Science",
    school: "Florida Atlantic University",
    period: "May 2026",
  },
  {
    degree: "Bachelor of Engineering, Computer Science & Engineering",
    school: "Vignan University, India",
    period: "",
  },
];

const gh = "https://github.com/Saighanta264";

export type Bar = { label: string; value: number; text: string; good?: boolean };

export type Figure =
  | { kind: "steps"; title: string; steps: { name: string; text: string }[]; loop?: string }
  | { kind: "run"; title: string; task: string; lines: { did: string; result: string; state?: "bad" | "good" }[] }
  | { kind: "bars"; title: string; max: number; bars: Bar[]; mark?: { value: number; label: string }; note?: string };

export type Project = {
  id: string;
  name: string;
  summary: string;
  points: string[];
  tools: string;
  figure: Figure;
  repo?: string;
  report?: string;
};

// Order here is the order on the page. Numbers come from the result files in each repo.
export const projects: Project[] = [
  {
    id: "codeforge",
    name: "CodeForge",
    summary:
      "An AI agent that writes code. You describe a task in the browser, and it writes the files, runs them and fixes its own errors until the code works.",
    figure: {
      kind: "run",
      title: "What a run looks like (illustration)",
      task: "Write a script that totals sales.csv by month",
      lines: [
        { did: "Writes totals.py", result: "Saved" },
        { did: "Runs python totals.py", result: "Error: wrong date format", state: "bad" },
        { did: "Edits totals.py", result: "Saved" },
        { did: "Runs python totals.py", result: "Works", state: "good" },
      ],
    },
    points: [
      "I wrote the agent loop myself, without an agent framework.",
      "Every command is checked first. Dangerous commands and paths outside the workspace are blocked.",
      "Each step shows up live in the browser.",
    ],
    tools: "Python, FastAPI, JavaScript, Docker, Fly.io",
  },
  {
    id: "goblin",
    name: "GOBLIN",
    summary:
      "An AI agent for personal finance. It reads your accounts and suggests actions, but it can’t do anything until fixed safety rules approve it.",
    figure: {
      kind: "steps",
      title: "How an action gets approved",
      steps: [
        { name: "Suggest", text: "The agent proposes an action" },
        { name: "Check level", text: "Is it allowed to suggest this?" },
        { name: "Check rules", text: "Is it safe to carry out?" },
        { name: "Act or refuse", text: "The result is logged" },
      ],
    },
    points: [
      "The final check is ordinary code, so the AI can’t talk its way past it.",
      "Tests cover 100% of the branches in that safety code.",
      "Eight analysis engines study the accounts, which connect through Plaid.",
    ],
    tools: "Python, FastAPI, PostgreSQL, Celery, Redis, Plaid, Docker",
  },
  {
    id: "rag",
    name: "Multi-Agent RAG",
    summary:
      "Three AI agents that answer questions from a set of documents. One plans the search, one finds the answer, and one reviews it.",
    figure: {
      kind: "steps",
      title: "How a question gets answered",
      steps: [
        { name: "Planner", text: "Splits the question into searches" },
        { name: "Retriever", text: "Finds passages and drafts an answer" },
        { name: "Critic", text: "Approves it or sends it back" },
      ],
      loop: "If the critic says no, the planner tries again, up to a set limit.",
    },
    points: [
      "The best search setup found the right document for all 12 test questions.",
      "My first critic was too strict and made answers worse. I measured that, fixed it and wrote it up.",
      "It has 30 tests and runs without an API key.",
    ],
    tools: "Python, LangGraph, LangChain, FAISS, Anthropic and OpenAI APIs",
    repo: `${gh}/multi-agent-rag`,
    report: `${gh}/multi-agent-rag/blob/main/docs/REPORT.md`,
  },
  {
    id: "decoding",
    name: "Speculative Decoding",
    summary:
      "A way to make language models write faster. A small model guesses the next few words and a large model checks them all at once.",
    figure: {
      kind: "bars",
      title: "Speed compared with normal generation",
      max: 1.6,
      mark: { value: 1, label: "Normal speed" },
      bars: [
        { label: "Code", value: 1.542, text: "1.54×", good: true },
        { label: "Facts", value: 1.452, text: "1.45×", good: true },
        { label: "Word problems", value: 1.293, text: "1.29×", good: true },
        { label: "Letters", value: 1.138, text: "1.14×", good: true },
        { label: "Stories", value: 0.877, text: "0.88×" },
      ],
      note: "One prompt of each type, GPT-2 Medium on a CPU.",
    },
    points: [
      "It ran at 1.26× normal speed on average, with exactly the same output.",
      "It helps most on predictable text. On stories it was slower, because most guesses were wrong.",
      "I wrote the method from scratch in PyTorch.",
    ],
    tools: "Python, PyTorch, Hugging Face",
    repo: `${gh}/speculative-decoding-study`,
    report: `${gh}/speculative-decoding-study/blob/main/docs/REPORT.md`,
  },
  {
    id: "bert",
    name: "News Classifier",
    summary: "A BERT model I trained to sort news articles into four topics, ready to run as an API.",
    figure: {
      kind: "bars",
      title: "Articles sorted correctly, by topic",
      max: 100,
      bars: [
        { label: "Sports", value: 97.2, text: "97%", good: true },
        { label: "World", value: 89.2, text: "89%", good: true },
        { label: "Sci/Tech", value: 87.3, text: "87%", good: true },
        { label: "Business", value: 86.2, text: "86%", good: true },
      ],
      note: "1,900 test articles per topic.",
    },
    points: [
      "It’s 90% accurate on 7,600 articles it had never seen.",
      "Its most common mistake is mixing up Business and Sci/Tech.",
      "The Docker image includes the trained model, so it runs right away.",
    ],
    tools: "Python, PyTorch, Hugging Face, FastAPI, Docker",
    repo: `${gh}/bert-text-classification`,
    report: `${gh}/bert-text-classification/blob/main/docs/REPORT.md`,
  },
  {
    id: "gradients",
    name: "Reinforcement Learning Study",
    summary: "I wrote four versions of a learning algorithm to see which one learns to balance a pole soonest.",
    figure: {
      kind: "bars",
      title: "Practice rounds needed to solve CartPole (fewer is better)",
      max: 1900,
      bars: [
        { label: "Learned baseline", value: 1267, text: "1,267", good: true },
        { label: "Normalized", value: 1360, text: "1,360" },
        { label: "Basic version", value: 1717, text: "1,717" },
      ],
      note: "Average of three runs each. The fourth, Actor-Critic, solved it in only one of three runs.",
    },
    points: [
      "The best version needed 26% fewer rounds than the basic one.",
      "On a harder task, Actor-Critic was the most consistent across runs.",
      "It has 21 tests, and the same seed always gives the same result.",
    ],
    tools: "Python, PyTorch, Gymnasium",
    repo: `${gh}/rl-policy-gradients`,
    report: `${gh}/rl-policy-gradients/blob/main/docs/REPORT.md`,
  },
];

export const earlierProjects: { name: string; note: string; repo: string }[] = [
  {
    name: "Image Classification with CNNs",
    note: "A pretrained ResNet-50 reached 66% accuracy against 44% for my own small network, on 2,000 images.",
    repo: `${gh}/image-classification-cnn`,
  },
  {
    name: "Heart Disease Prediction",
    note: "Compares four models on clinical data, with every run tracked in MLflow.",
    repo: `${gh}/heart-disease-prediction`,
  },
  {
    name: "Sentiment Analysis Engine",
    note: "A fine-tuned DistilBERT model behind a Flask API.",
    repo: `${gh}/sentiment-analysis-engine`,
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "LLMs & Agents",
    items: ["Tool use", "Agent loops", "Guardrails", "LangGraph", "LangChain", "RAG", "FAISS", "Prompt engineering", "Anthropic API", "OpenAI API"],
  },
  {
    group: "Machine Learning",
    items: ["PyTorch", "Hugging Face", "Transformers", "BERT fine-tuning", "Speculative decoding", "Reinforcement learning", "scikit-learn", "XGBoost", "TensorFlow / Keras", "OpenCV"],
  },
  {
    group: "Backend & Data",
    items: ["FastAPI", "Flask", "PostgreSQL", "SQL", "Redis", "Celery", "Alembic", "Server-Sent Events", "pandas", "NumPy"],
  },
  {
    group: "Languages & Tooling",
    items: ["Python", "TypeScript / JavaScript", "Bash", "C", "Docker", "Fly.io", "GitHub Actions", "MLflow", "pytest", "Git"],
  },
];

export const certifications = [
  "Machine Learning Specialization, DeepLearning.AI & Stanford Online (Coursera)",
  "AI for Beginners, Microsoft",
  "Advanced Python, freeCodeCamp",
];
