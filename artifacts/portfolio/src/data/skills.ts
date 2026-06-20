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
    category: "Databases & Business Intelligence",
    skills: [
      { name: "SQL", docs: "https://www.w3schools.com/sql/" },
      { name: "PostgreSQL", docs: "https://www.postgresql.org/docs/" },
      { name: "MySQL", docs: "https://dev.mysql.com/doc/" },
      { name: "SQL Server", docs: "https://learn.microsoft.com/en-us/sql/sql-server/" },
      { name: "Power BI", docs: "https://learn.microsoft.com/en-us/power-bi/" },
      { name: "Tableau", docs: "https://help.tableau.com/current/pro/desktop/en-us/getting_started_overview.htm" },
      { name: "Metabase", docs: "https://www.metabase.com/docs/latest/" },
      { name: "Excel", docs: "https://support.microsoft.com/en-us/excel" },
      { name: "Pivot Tables", docs: "https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576" },
      { name: "Power Query", docs: "https://learn.microsoft.com/en-us/power-query/" },
      { name: "Dashboard Design", docs: "https://en.wikipedia.org/wiki/Dashboard_(business)" },
      { name: "Data Visualization", docs: "https://en.wikipedia.org/wiki/Data_visualization" },
      { name: "Business Metrics Tracking", docs: "https://en.wikipedia.org/wiki/Performance_indicator" }
    ]
  },
  {
    category: "Data Analytics & Reporting",
    skills: [
      { name: "KPI Reporting", docs: "https://en.wikipedia.org/wiki/Performance_indicator" },
      { name: "Data Validation", docs: "https://en.wikipedia.org/wiki/Data_validation" },
      { name: "Data Cleansing", docs: "https://en.wikipedia.org/wiki/Data_cleansing" },
      { name: "Dashboard Automation", docs: "https://en.wikipedia.org/wiki/Dashboard_(business)" },
      { name: "Business Insights", docs: "https://en.wikipedia.org/wiki/Business_intelligence" },
      { name: "Stakeholder Reporting", docs: "https://en.wikipedia.org/wiki/Stakeholder_analysis" },
      { name: "Exploratory Data Analysis", docs: "https://en.wikipedia.org/wiki/Exploratory_data_analysis" },
      { name: "Trend Analysis", docs: "https://en.wikipedia.org/wiki/Trend_analysis" },
      { name: "Performance Monitoring", docs: "https://en.wikipedia.org/wiki/Performance_indicator" },
      { name: "Report Automation", docs: "https://en.wikipedia.org/wiki/Business_intelligence" },
      { name: "Ad-hoc Analysis", docs: "https://en.wikipedia.org/wiki/Ad_hoc_analysis" },
      { name: "Root Cause Analysis", docs: "https://en.wikipedia.org/wiki/Root_cause_analysis" },
      { name: "Sales Analysis", docs: "https://en.wikipedia.org/wiki/Sales_analysis" },
      { name: "Customer Behavior Analysis", docs: "https://en.wikipedia.org/wiki/Customer_analytics" },
      { name: "Operational Reporting", docs: "https://en.wikipedia.org/wiki/Business_intelligence" },
      { name: "Data Storytelling", docs: "https://en.wikipedia.org/wiki/Data_storytelling" }
    ]
  },
  {
    category: "Data Engineering",
    skills: [
      { name: "ETL Pipelines", docs: "https://en.wikipedia.org/wiki/Extract,_transform,_load" },
      { name: "Data Quality Checks", docs: "https://en.wikipedia.org/wiki/Data_quality" },
      { name: "Data Transformation", docs: "https://en.wikipedia.org/wiki/Data_transformation" },
      { name: "Query Optimization", docs: "https://use-the-index-luke.com/" },
      { name: "Data Cleaning Pipelines", docs: "https://pandas.pydata.org/docs/user_guide/missing_data.html" },
      { name: "Data Integration", docs: "https://en.wikipedia.org/wiki/Data_integration" },
      { name: "Data Preprocessing", docs: "https://scikit-learn.org/stable/modules/preprocessing.html" },
      { name: "Batch Data Processing", docs: "https://en.wikipedia.org/wiki/Batch_processing" },
      { name: "Data Reconciliation", docs: "https://en.wikipedia.org/wiki/Data_reconciliation" },
      { name: "Structured Data Processing", docs: "https://en.wikipedia.org/wiki/Structured_data" },
      { name: "Automated Reporting Workflows", docs: "https://en.wikipedia.org/wiki/Workflow_automation" }
    ]
  },
  {
    category: "Machine Learning",
    skills: [
      { name: "Scikit-learn", docs: "https://scikit-learn.org/stable/documentation.html" },
      { name: "XGBoost", docs: "https://xgboost.readthedocs.io/" },
      { name: "Random Forest", docs: "https://scikit-learn.org/stable/modules/ensemble.html#forests-of-randomized-trees" },
      { name: "Regression", docs: "https://scikit-learn.org/stable/supervised_learning.html" },
      { name: "Classification", docs: "https://scikit-learn.org/stable/supervised_learning.html" },
      { name: "K-Means Clustering", docs: "https://scikit-learn.org/stable/modules/clustering.html#k-means" },
      { name: "Customer Segmentation", docs: "https://en.wikipedia.org/wiki/Market_segmentation" },
      { name: "Feature Engineering", docs: "https://en.wikipedia.org/wiki/Feature_engineering" },
      { name: "Model Evaluation", docs: "https://scikit-learn.org/stable/model_selection.html" },
      { name: "Predictive Analytics", docs: "https://en.wikipedia.org/wiki/Predictive_analytics" },
      { name: "Supervised Learning", docs: "https://scikit-learn.org/stable/supervised_learning.html" },
      { name: "Unsupervised Learning", docs: "https://scikit-learn.org/stable/unsupervised_learning.html" },
      { name: "Train-Test Split", docs: "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html" },
      { name: "Cross Validation", docs: "https://scikit-learn.org/stable/modules/cross_validation.html" },
      { name: "Confusion Matrix", docs: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html" },
      { name: "Accuracy", docs: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.accuracy_score.html" },
      { name: "Precision", docs: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_score.html" },
      { name: "Recall", docs: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.recall_score.html" },
      { name: "F1 Score", docs: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html" }
    ]
  },
  {
    category: "Software Development",
    skills: [
      { name: "Python", docs: "https://docs.python.org/3/" },
      { name: "JavaScript", docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "React.js", docs: "https://react.dev/" },
      { name: "Node.js", docs: "https://nodejs.org/en/docs/" },
      { name: "Express.js", docs: "https://expressjs.com/" },
      { name: "FastAPI", docs: "https://fastapi.tiangolo.com/" },
      { name: "REST APIs", docs: "https://restfulapi.net/" },
      { name: "Git", docs: "https://git-scm.com/doc" },
      { name: "GitHub", docs: "https://docs.github.com/" },
      { name: "HTML", docs: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { name: "CSS", docs: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { name: "Tailwind CSS", docs: "https://tailwindcss.com/docs/" },
      { name: "Bootstrap", docs: "https://getbootstrap.com/docs/" },
      { name: "API Integration", docs: "https://restfulapi.net/" },
      { name: "Responsive Web Design", docs: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design" },
      { name: "Component-Based Development", docs: "https://react.dev/learn/thinking-in-react" },
      { name: "State Management", docs: "https://react.dev/learn/managing-state" },
      { name: "Debugging", docs: "https://developer.mozilla.org/en-US/docs/Tools/Debugger" }
    ]
  },
  {
    category: "Backend & Full-Stack Development",
    skills: [
      { name: "REST API Development", docs: "https://restfulapi.net/" },
      { name: "CRUD Operations", docs: "https://en.wikipedia.org/wiki/Create,_read,_update_and_delete" },
      { name: "Server-Side Logic", docs: "https://developer.mozilla.org/en-US/docs/Learn/Server-side" },
      { name: "Database Integration", docs: "https://www.postgresql.org/docs/" },
      { name: "Routing", docs: "https://expressjs.com/en/guide/routing.html" },
      { name: "Middleware", docs: "https://expressjs.com/en/guide/using-middleware.html" },
      { name: "Error Handling", docs: "https://expressjs.com/en/guide/error-handling.html" },
      { name: "Request Validation", docs: "https://zod.dev/" },
      { name: "JSON Handling", docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON" },
      { name: "Environment Variables", docs: "https://nodejs.org/en/learn/command-line/how-to-read-environment-variables-from-nodejs" },
      { name: "Streamlit Apps", docs: "https://docs.streamlit.io/" },
      { name: "Flask", docs: "https://flask.palletsprojects.com/" }
    ]
  },
  {
    category: "Computer Science Fundamentals",
    skills: [
      { name: "Data Structures", docs: "https://en.wikipedia.org/wiki/Data_structure" },
      { name: "Algorithms", docs: "https://en.wikipedia.org/wiki/Algorithm" },
      { name: "Object-Oriented Programming", docs: "https://en.wikipedia.org/wiki/Object-oriented_programming" },
      { name: "Problem Solving", docs: "https://en.wikipedia.org/wiki/Problem_solving" },
      { name: "Time Complexity", docs: "https://en.wikipedia.org/wiki/Time_complexity" },
      { name: "Space Complexity", docs: "https://en.wikipedia.org/wiki/Space_complexity" },
      { name: "Arrays", docs: "https://en.wikipedia.org/wiki/Array_(data_structure)" },
      { name: "Strings", docs: "https://en.wikipedia.org/wiki/String_(computer_science)" },
      { name: "Hash Maps", docs: "https://en.wikipedia.org/wiki/Hash_table" },
      { name: "Stacks", docs: "https://en.wikipedia.org/wiki/Stack_(abstract_data_type)" },
      { name: "Queues", docs: "https://en.wikipedia.org/wiki/Queue_(abstract_data_type)" },
      { name: "Recursion", docs: "https://en.wikipedia.org/wiki/Recursion_(computer_science)" },
      { name: "Sorting", docs: "https://en.wikipedia.org/wiki/Sorting_algorithm" },
      { name: "Searching", docs: "https://en.wikipedia.org/wiki/Search_algorithm" }
    ]
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "VS Code", docs: "https://code.visualstudio.com/docs" },
      { name: "GitHub", docs: "https://docs.github.com/" },
      { name: "Postman", docs: "https://learning.postman.com/docs/" },
      { name: "Jupyter Notebook", docs: "https://jupyter-notebook.readthedocs.io/" },
      { name: "Google Colab", docs: "https://colab.research.google.com/" },
      { name: "Streamlit", docs: "https://docs.streamlit.io/" },
      { name: "Replit", docs: "https://docs.replit.com/" },
      { name: "Vercel", docs: "https://vercel.com/docs" },
      { name: "Render", docs: "https://render.com/docs" },
      { name: "npm", docs: "https://docs.npmjs.com/" },
      { name: "pip", docs: "https://pip.pypa.io/en/stable/" },
      { name: "Virtual Environments", docs: "https://docs.python.org/3/library/venv.html" },
      { name: "Terminal", docs: "https://en.wikipedia.org/wiki/Unix_shell" }
    ]
  }
];
