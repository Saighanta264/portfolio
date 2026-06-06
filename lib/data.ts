export const profile = {
  name: "Hem Ratna Sai Ghanta",
  title: "AI / Machine Learning Engineer",
  tagline:
    "MS Computer Science candidate building end-to-end ML, deep learning, and NLP systems — from data pipelines to deployed inference APIs.",
  location: "Florida, USA",
  email: "hghanta2024@fau.edu",
  phone: "(561) 344-8794",
  linkedin: "https://www.linkedin.com/in/hem-ratna-sai-ghanta-83142a24b",
  github: "https://github.com/Saighanta264",
  about:
    "I am a Computer Science graduate student specializing in machine learning, deep learning, and generative AI. I enjoy taking models from raw data all the way to production — building reproducible training pipelines, fine-tuning transformers, and serving real-time inference behind monitored APIs. I care about data quality, rigorous evaluation, and shipping work that holds up in the real world.",
};

export const education = [
  {
    degree: "Master of Science — Computer Science",
    school: "Florida Atlantic University",
    period: "Expected May 2026",
  },
  {
    degree: "Bachelor of Engineering — Computer Science & Engineering",
    school: "Vignan University, India",
    period: "",
  },
];

export type Project = {
  slug: string;
  name: string;
  blurb: string;
  stack: string[];
  highlights: string[];
  repo: string;
  metric?: string;
};

export const projects: Project[] = [
  {
    slug: "heart-disease-prediction",
    name: "Heart Disease Prediction System",
    blurb:
      "End-to-end ML pipeline predicting heart-disease risk from clinical data, with leakage-safe preprocessing, a multi-model bake-off, and MLflow experiment tracking.",
    stack: ["Python", "scikit-learn", "XGBoost", "TensorFlow", "MLflow", "pandas"],
    highlights: [
      "Leakage-safe ColumnTransformer pipeline fit inside each CV fold",
      "Logistic Regression, Random Forest, XGBoost & a Keras NN compared with 5-fold stratified CV",
      "Every run tracked in MLflow; best model auto-selected by CV AUC-ROC",
      "Data-quality gate (missing values, duplicates, class balance) before training",
    ],
    repo: "https://github.com/Saighanta264/heart-disease-prediction",
    metric: "0.91 CV AUC-ROC",
  },
  {
    slug: "sentiment-analysis-engine",
    name: "Sentiment Analysis & Text Classification Engine",
    blurb:
      "Fine-tuned a BERT transformer for multi-class sentiment and served it as a production REST API with logging and latency monitoring.",
    stack: ["Python", "PyTorch", "Hugging Face", "BERT", "Flask", "NLP"],
    highlights: [
      "Fine-tuned DistilBERT/BERT with the Hugging Face Trainer",
      "Tokenization with attention masks and dynamic padding",
      "Macro precision / recall / F1 evaluation on a held-out test split",
      "Flask API with /predict, /predict/batch, request logging & latency tracking",
    ],
    repo: "https://github.com/Saighanta264/sentiment-analysis-engine",
    metric: "Real-time inference API",
  },
  {
    slug: "image-classification-cnn",
    name: "Image Classification with CNNs",
    blurb:
      "Benchmarked a from-scratch CNN against transfer learning (ResNet-50 / VGG16) for multiclass image classification, with an OpenCV augmentation pipeline.",
    stack: ["Python", "PyTorch", "torchvision", "OpenCV", "NumPy"],
    highlights: [
      "Transfer learning with frozen ImageNet backbones + a fresh classifier head",
      "Data augmentation (crop, flip, rotation) to curb overfitting",
      "Head-to-head accuracy, F1 & training-time comparison",
      "Transfer learning delivered a +0.22 accuracy gain over the custom CNN",
    ],
    repo: "https://github.com/Saighanta264/image-classification-cnn",
    metric: "+22% accuracy via transfer learning",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "SQL", "JavaScript (ES6+)", "C", "HTML5", "CSS3", "Bash"],
  },
  {
    group: "Machine Learning",
    items: [
      "Supervised & Unsupervised Learning",
      "Reinforcement Learning",
      "Ensemble Methods",
      "Feature Engineering",
      "Hyperparameter Tuning",
      "AutoML",
    ],
  },
  {
    group: "Deep Learning",
    items: ["CNNs", "RNNs / LSTMs", "Transformers", "Attention", "GANs", "Autoencoders", "BERT", "GPT fine-tuning"],
  },
  {
    group: "NLP & Generative AI",
    items: [
      "Text Classification",
      "NER",
      "Sentiment Analysis",
      "Word Embeddings",
      "Prompt Engineering",
      "LLM APIs (OpenAI, Hugging Face)",
    ],
  },
  {
    group: "Frameworks & Libraries",
    items: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "XGBoost", "LightGBM", "Hugging Face", "OpenCV"],
  },
  {
    group: "Data Engineering",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "EDA", "MySQL", "PostgreSQL", "ETL"],
  },
  {
    group: "MLOps & Deployment",
    items: ["MLflow", "Flask / FastAPI", "Docker", "Model Registry", "Drift Monitoring", "CI/CD"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS (S3, SageMaker)", "GCP (Vertex AI)", "Azure ML", "IBM Cloud", "Git & GitHub"],
  },
];

export const certifications = [
  "Microsoft Certified: AI for Beginners — Microsoft",
  "Advanced Python — freeCodeCamp",
  "Machine Learning Specialization — Coursera / Stanford Online (DeepLearning.AI)",
];
