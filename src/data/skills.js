// `used`: imported or run in a public repository of github.com/zyadragab (checked 30 Dec 2026). `learned`: the rest. No percentages
export const areas = [
  { id: "genai", name: "GenAI & agentic AI", text: "The learning assistant I worked on answers from a set of study notes, and lists the notes it used.",
    used: ["RAG systems", "LLMs", "LangChain", "Hugging Face", "Transformers", "Embeddings", "Prompt engineering"], learned: ["LangGraph", "Pydantic AI", "Google ADK", "NLP"] },
  { id: "ml", name: "Machine learning & deep learning", text: "I train several models on the same data and compare them: card fraud, credit risk, breast cancer, student grades.",
    used: ["Scikit-learn", "XGBoost", "SHAP", "imbalanced-learn", "NumPy", "Pandas", "Matplotlib", "Seaborn"], learned: ["TensorFlow", "PyTorch", "Keras", "NLTK", "Transfer learning"] },
  { id: "backend", name: "Backend & deployment", text: "FastAPI serves the learning assistant. Two of my machine learning projects run as Streamlit apps.",
    used: ["FastAPI", "REST APIs", "Streamlit"], learned: ["Node.js", "Express.js", "Flask", "Docker"] },
  { id: "databases", name: "Databases & vector search", text: "Where an assistant looks things up before it answers.",
    used: ["ChromaDB"], learned: ["Qdrant", "FAISS", "Pinecone", "PostgreSQL"] },
  { id: "languages", name: "Languages", text: "Most of my AI work is in Python.",
    used: ["Python"], learned: ["C++", "JavaScript", "SQL", "Assembly"] },
  { id: "foundations", name: "Foundations", text: "The computer science the rest stands on.",
    used: [], learned: ["OOP", "Data structures", "Algorithms", "Structured programming"] },
  { id: "tools", name: "Development tools", text: "Where I write, test and share my code.",
    used: ["Git", "GitHub", "Jupyter Notebook", "Google Colab"], learned: ["VS Code"] },
];
