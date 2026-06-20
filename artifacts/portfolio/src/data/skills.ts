export interface Skill {
  name: string;
  docs: string;
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Core Competencies",
    skills: [
      { name: "Data Analysis", docs: "https://en.wikipedia.org/wiki/Data_analysis" },
      { name: "Statistical Modeling", docs: "https://en.wikipedia.org/wiki/Statistical_model" },
      { name: "Business Intelligence", docs: "https://en.wikipedia.org/wiki/Business_intelligence" },
      { name: "Data Visualization", docs: "https://en.wikipedia.org/wiki/Data_visualization" },
      { name: "Machine Learning", docs: "https://en.wikipedia.org/wiki/Machine_learning" },
      { name: "GenAI / LLMs", docs: "https://en.wikipedia.org/wiki/Large_language_model" },
      { name: "A/B Testing", docs: "https://en.wikipedia.org/wiki/A/B_testing" },
      { name: "Data Storytelling", docs: "https://en.wikipedia.org/wiki/Data_storytelling" },
      { name: "KPI Design", docs: "https://en.wikipedia.org/wiki/Performance_indicator" },
      { name: "Dashboard Design", docs: "https://en.wikipedia.org/wiki/Dashboard_(business)" },
      { name: "ETL & Data Engineering", docs: "https://en.wikipedia.org/wiki/Extract,_transform,_load" },
      { name: "Problem Framing", docs: "https://en.wikipedia.org/wiki/Problem_solving" }
    ]
  },
  {
    category: "Programming & Analytics",
    skills: [
      { name: "Python", docs: "https://docs.python.org/3/" },
      { name: "SQL", docs: "https://www.w3schools.com/sql/" },
      { name: "Pandas", docs: "https://pandas.pydata.org/docs/" },
      { name: "NumPy", docs: "https://numpy.org/doc/" }
    ]
  },
  {
    category: "Machine Learning",
    skills: [
      { name: "Scikit-learn", docs: "https://scikit-learn.org/stable/documentation.html" },
      { name: "XGBoost", docs: "https://xgboost.readthedocs.io/" },
      { name: "Random Forest", docs: "https://scikit-learn.org/stable/modules/ensemble.html#forests-of-randomized-trees" },
      { name: "Regression", docs: "https://scikit-learn.org/stable/supervised_learning.html#supervised-learning" },
      { name: "K-Means", docs: "https://scikit-learn.org/stable/modules/clustering.html#k-means" },
      { name: "Isolation Forest", docs: "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.IsolationForest.html" }
    ]
  },
  {
    category: "BI & Databases",
    skills: [
      { name: "Power BI", docs: "https://learn.microsoft.com/en-us/power-bi/" },
      { name: "Tableau", docs: "https://help.tableau.com/current/pro/desktop/en-us/getting_started_overview.htm" },
      { name: "Metabase", docs: "https://www.metabase.com/docs/latest/" },
      { name: "PostgreSQL", docs: "https://www.postgresql.org/docs/" },
      { name: "MySQL", docs: "https://dev.mysql.com/doc/" },
      { name: "Excel", docs: "https://support.microsoft.com/en-us/excel" }
    ]
  },
  {
    category: "Data Engineering",
    skills: [
      { name: "ETL Pipelines", docs: "https://pandas.pydata.org/docs/user_guide/io.html" },
      { name: "Data Cleaning", docs: "https://pandas.pydata.org/docs/user_guide/missing_data.html" },
      { name: "Data Validation", docs: "https://pandera.readthedocs.io/en/stable/" },
      { name: "Query Optimization", docs: "https://www.postgresql.org/docs/current/performance-tips.html" }
    ]
  },
  {
    category: "GenAI & NLP",
    skills: [
      { name: "LangChain", docs: "https://python.langchain.com/docs/introduction/" },
      { name: "FAISS", docs: "https://faiss.ai/index.html" },
      { name: "Gemini API", docs: "https://ai.google.dev/gemini-api/docs" },
      { name: "OpenAI API", docs: "https://platform.openai.com/docs/" },
      { name: "RAG", docs: "https://python.langchain.com/docs/concepts/rag/" },
      { name: "Semantic Search", docs: "https://www.sbert.net/" }
    ]
  },
  {
    category: "Frontend / Full Stack",
    skills: [
      { name: "React", docs: "https://react.dev/" },
      { name: "Node.js", docs: "https://nodejs.org/en/docs/" },
      { name: "FastAPI", docs: "https://fastapi.tiangolo.com/" },
      { name: "Streamlit", docs: "https://docs.streamlit.io/" }
    ]
  }
];
