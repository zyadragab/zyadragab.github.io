/*
  One row per project, newest first. Every number is from the notebook or the README in its repository.
  With no projects at all, the page shows person.projects.empty instead.

  line      one sentence, shown in the closed row
  about     what it is, in your words
  team      who did it with you. Say it when you didn't do it alone
  numbers   [label, value] or [label, before, after, technical name]
  care      how to read the numbers: what was measured, on how much, and what they don't show
  steps     how it works: [step, note]. A third value of 1 marks a check that can stop it (stop sign).
            A list inside the list means those steps run side by side.
  links     { label, url }
  feature   only the work with a big card, in the order of `at` (four look best):
            title, sub, short (your part, in one line), problem, role (your part, in full), details (how it was done),
            note (what isn't measured or finished), shot (caption of a real picture, public/projects/<id>.webp, 1200 x 750)
            ground: "card", "raised" or "light", the colour the card stands on
            art: the picture on top of the card, drawn from the work itself:
              { type: "list" }    the steps, one under the other
              { type: "chain" }   the steps, in a row that wraps
              { type: "dots", before: 47, after: 2, text: "..." }   a number that went down
              { type: "field", before: 1482, after: 7, wide: 78, narrow: 57, text: "..." }   the same for a big number, one small
                              dot for each. wide and narrow: dots in a row on a laptop and on a phone, both must divide `before`
              { type: "scores", unit: "R²", rows: [["Model", "0.845"], ...] }   a short list of results, the best one first
              { type: "screen", alt: "..." }   the real picture
*/
export const projects = [
  {
    id: "assistant", name: "AI learning assistant", when: "Aug 2026",
    line: "A study helper that answers questions about AI from a fixed set of notes.",
    about: "You ask about machine learning, deep learning, computer vision, NLP, RAG or LLMs. It looks the answer up in seven study guides and names the ones it used.",
    team: "Omar Ahmed Fouad and I built it together.",
    steps: [["Your question"], ["Embedding"], ["ChromaDB", "4 closest passages"], ["Qwen2.5", "runs locally"], ["Answer", "with its sources"]],
    stack: ["LangChain", "ChromaDB", "Hugging Face", "Qwen2.5", "FastAPI", "Pydantic", "Python"],
    links: [{ label: "Code", url: "https://github.com/zyadragab/AI-Learning-Assistant" }],
    feature: {
      at: 2, ground: "raised", art: { type: "list" },
      title: "AI Learning Assistant", sub: "A RAG assistant for students who are starting in AI",
      short: "The final project of our ITI training. Omar Ahmed Fouad and I built it together.",
      problem: "Somebody new to AI finds scattered notes that disagree with each other, and a general chatbot can make up a course or a fact.",
      role: "Omar Ahmed Fouad and I built it together, as the final project of our applied AI training at ITI: from the study guides, through the search, to an API that returns the answer and its sources.",
      details: [
        "Seven Markdown guides are cut into passages, embedded and stored in ChromaDB.",
        "The four closest passages go to the model with the question. The instructions are to use only those, and to say so when the answer isn’t there.",
        "The language model and the embeddings run locally, so it needs no API key.",
        "FastAPI returns every answer together with the names of the guides it came from.",
      ],
      note: "The model is small, 1.5 billion parameters, so answers are limited by that and by what the guides cover. We haven’t measured the quality of the answers. There is no live demo.",
    },
  },
  {
    id: "fraud", name: "Credit card fraud detection", when: "Jun 2026",
    line: "Finds the few fraudulent payments among hundreds of thousands of normal ones.",
    about: "Only 0.17% of the payments in the data are fraud, so a model that always says “fine” is 99.8% accurate and useless. I compared three models by what matters: the fraud they find, and the customers they disturb for nothing.",
    steps: [["284,807 payments"], ["Remove duplicates"], ["SMOTE", "on training data only"], [["Logistic regression"], ["Random forest"], ["XGBoost"]], ["Choose the threshold"], ["Streamlit app"]],
    numbers: [["Fraud alerts that were right", "5%", "91%", "Precision"], ["Fraud that was found", "87%", "76%", "Recall"], ["False alarms", "1,482", "7"]],
    care: "From logistic regression to random forest, on 56,746 test payments, 95 of them fraud. The random forest finds a little less fraud and disturbs far fewer customers. In the app the threshold is 0.40, which gives 87% precision and 79% recall. I picked it on the same test data, so expect a bit less on new payments.",
    stack: ["Scikit-learn", "XGBoost", "imbalanced-learn", "SHAP", "Streamlit", "Pandas", "Python"],
    links: [{ label: "Live demo", url: "https://credit-card-fraud-detection-hopygpheevrjofre8rsngh.streamlit.app/" }, { label: "Code", url: "https://github.com/zyadragab/credit-card-fraud-detection" }],
    feature: {
      at: 1, ground: "card", art: { type: "field", before: 1482, after: 7, wide: 78, narrow: 57, text: "false alarms on 56,746 test payments, from logistic regression to random forest" },
      title: "Credit Card Fraud Detection", sub: "Finding 0.17% of fraud without blocking everybody else",
      short: "I built the whole pipeline, from the raw data to the app.",
      problem: "Fraud is so rare that accuracy says nothing: always answering “not fraud” is right 99.8% of the time and catches nobody. And every false alarm is a real customer with a blocked card.",
      role: "I built it from start to finish: exploring the data, training and comparing three models, explaining the result, and putting it in an app.",
      details: [
        "SMOTE makes extra fraud examples inside the pipeline, so they never leak into the data used for checking.",
        "Every model went through stratified 5-fold cross-validation, and I compared training and test results to catch overfitting.",
        "SHAP shows which signals make the model suspicious of a payment.",
      ],
      note: "The data is a public Kaggle set with hidden column names. The demo sleeps when nobody uses it. One click on the page wakes it up.",
    },
  },
  {
    id: "students", name: "Student grade prediction", when: "May 2026",
    line: "Predicts a student’s final grade, and compares five ways to do it.",
    about: "395 students, 33 facts about each, and one question: what will the final grade be, from 0 to 20? Five regression models answer it side by side in an app.",
    steps: [["395 students"], ["Clean and encode"], ["24 features"], ["Five models"], ["Compare on 79 students"], ["Streamlit app"]],
    numbers: [["Average miss, in points out of 20", "1.12"], ["Of the differences between grades explained", "0.845", undefined, "R²"], ["Root mean square error", "1.78", undefined, "RMSE"]],
    care: "The random forest, on 79 students it had never seen. Two of its inputs are the grades of the first and second period, which say a lot about the last one, so it works late in the year and not at the start.",
    stack: ["Scikit-learn", "Pandas", "Seaborn", "Streamlit", "Python"],
    links: [{ label: "Live demo", url: "https://student-performance-project-qfpr33dmljmxwu8ntmgu5u.streamlit.app/" }, { label: "Code", url: "https://github.com/zyadragab/Student-Performance-Project" }],
    feature: {
      at: 3, ground: "light", art: { type: "scores", unit: "R² on 79 test students", rows: [["Random forest", "0.845"], ["ElasticNet", "0.792"], ["Lasso", "0.792"], ["SVR", "0.784"], ["Ridge", "0.756"]] },
      title: "Student Grade Prediction", sub: "Five models predict a final grade, side by side",
      short: "I trained the models and built the six-page app around them.",
      problem: "A single model gives a number and no way to judge it. I wanted to see how different kinds of models do on the same students.",
      role: "I prepared the data, trained and compared the five models, and built an app where you can enter a student and see all five answers.",
      details: [
        "Seven columns that say little about the grade were dropped, and extreme absences were capped.",
        "Each model’s error on training and test data is compared, to see if it only learned by heart.",
        "The app shows the comparison, which features matter most, and a form to try it yourself.",
      ],
      note: "The students are from two schools in Portugal, so it says nothing about other schools. The demo sleeps when nobody uses it. One click on the page wakes it up.",
    },
  },
  {
    id: "lifesync", name: "LifeSync, system design", when: "Dec 2025",
    line: "The complete design of a life management app, on paper first.",
    about: "The project of my software engineering course: an app that brings daily tasks, health tracking and challenges together. The repository holds the requirements, the use cases and the diagrams, from data flow to classes and states. It is a design with a front-end prototype, not a finished app.",
    steps: [["Requirements"], ["Use cases"], ["Data flow"], ["Classes and objects"], ["Sequence, state, activity"], ["Prototype"]],
    stack: ["Requirements", "UML", "Data flow diagrams", "System design"],
    links: [{ label: "Documents", url: "https://github.com/zyadragab/software-engineering-project" }],
  },
  {
    id: "credit-risk", name: "Credit risk prediction", when: "Sep 2025",
    line: "Which loans are likely to go wrong?",
    about: "Three models on 32,581 loans. The random forest did best overall, and the simple decision tree found slightly more of the bad loans.",
    numbers: [["Flagged loans that were bad", "96%", undefined, "Precision"], ["Bad loans that were found", "72%", undefined, "Recall"], ["F1 score", "0.82"]],
    care: "The random forest, on the 20% of the loans kept for testing. Logistic regression reached an F1 score of 0.58, the decision tree 0.76.",
    steps: [["32,581 loans"], ["Fill the gaps", "with medians"], ["Encode and scale"], ["Three models"], ["Compare"]],
    stack: ["Scikit-learn", "Pandas", "Seaborn", "Python"],
    links: [{ label: "Code", url: "https://github.com/zyadragab/Credit-Risk-Prediction" }],
  },
  {
    id: "breast-cancer", name: "Breast cancer prediction", when: "Aug 2025",
    line: "Tells malignant from benign tumours, with four models compared.",
    about: "My first project after the NTI summer training, on the public Wisconsin data set: 569 cases with 30 measurements each. The simplest model won.",
    steps: [["569 cases"], ["Split 70 / 30"], ["Scale"], [["Logistic regression"], ["Random forest"], ["SVM"], ["XGBoost"]], ["171 test cases"]],
    numbers: [["Test cases right", "169 of 171"], ["Logistic regression", "98.8%", undefined, "Accuracy"], ["Malignant cases found", "98%", undefined, "Recall"]],
    care: "One split of a small, clean and well-known data set, so the numbers look better than real life would. It is an exercise and not a medical tool.",
    stack: ["Scikit-learn", "XGBoost", "Pandas", "Matplotlib", "Python"],
    links: [{ label: "Code", url: "https://github.com/zyadragab/Breast-Cancer-Disease-Prediction" }],
    feature: {
      at: 4, ground: "card", art: { type: "chain" },
      title: "Breast Cancer Prediction", sub: "Four models on the same 569 cases, and the simplest one won",
      short: "I trained and compared the four models.",
      problem: "It is tempting to reach for the most complicated model. I wanted to see if it is really better on a small data set.",
      role: "I explored the data, trained four models on the same split, and compared them with four measures instead of accuracy alone.",
      details: [
        "Logistic regression got 169 of 171 test cases right, SVM 167, XGBoost 165 and random forest 160.",
        "The measurements are scaled, because logistic regression and SVM depend on it.",
        "Confusion matrices show which kind of mistake each model makes.",
      ],
    },
  },
];

export const featured = projects.filter((p) => p.feature).sort((a, b) => a.feature.at - b.feature.at);
