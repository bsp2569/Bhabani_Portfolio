export const projects = [
  {
    id: "paid-search-campaign",
    title: "Paid Search Campaign Performance & GenAI Insights",
    techStack: ["Python", "SQL", "Streamlit", "Scikit-learn", "K-Means", "Random Forest", "LangChain", "FAISS", "Gemini/OpenAI APIs"],
    description: "GenAI-powered campaign analytics platform to evaluate paid search performance, acquisition efficiency, customer quality, and budget optimization.",
    highlights: [
      "Engineered KPIs: CTR, CPC, CPA, ROAS, conversion rate, funnel drop-off, CAC",
      "K-Means and Random Forest for campaign segmentation and conversion prediction",
      "GenAI insight assistant for campaign summaries and source-backed recommendations"
    ],
    problem: "Marketing teams lacked a unified view of paid search effectiveness across campaigns, sources, and customer quality dimensions.",
    dataset: "Paid search campaign logs with impressions, clicks, conversions, costs, customer attributes, and behavioral data.",
    kpis: ["CTR", "CPC", "CPA", "ROAS", "Conversion Rate", "Funnel Drop-off", "CAC"],
    featureEngineering: "Computed campaign-level KPIs, funnel stage metrics, cost efficiency ratios, and customer quality scores from raw event logs.",
    approach: "K-Means clustering for campaign segmentation, Random Forest for conversion probability scoring, LangChain + FAISS RAG for natural language insight generation.",
    impact: "Enabled marketers to identify underperforming campaigns, reallocate budget to high-ROAS sources, and get AI-generated recommendations grounded in actual data.",
    github: "https://github.com/bsp2569",
    liveDemo: "https://customer-acquisitiongenai-grdwwebntefqxdyhvbldek.streamlit.app"
  },
  {
    id: "fraud-risk-scoring",
    title: "Fraud Risk Scoring & Transaction Anomaly Detection",
    techStack: ["Python", "SQL", "Pandas", "Scikit-learn", "Random Forest", "Isolation Forest", "Streamlit", "Plotly"],
    description: "End-to-end fraud risk analytics system detecting suspicious transactions using customer, merchant, payment, location, and behavioral data.",
    highlights: [
      "Risk features: transaction velocity, amount deviation, failed attempts, merchant risk, device change, IP/location mismatch",
      "Random Forest for fraud probability scoring",
      "Isolation Forest for anomaly detection",
      "Dashboard for risk bands, high-risk transactions, merchant trends, and investigation priorities"
    ],
    problem: "Financial operations teams needed automated fraud detection across millions of transactions without manual rule writing.",
    dataset: "Transaction records with customer profiles, merchant data, payment methods, device info, location data, and historical fraud labels.",
    kpis: ["Fraud Probability Score", "Risk Band Classification", "Anomaly Score", "False Positive Rate", "Detection Coverage"],
    featureEngineering: "Transaction velocity windows, amount deviation z-scores, merchant risk scoring, device and IP change indicators, and behavioral pattern features.",
    approach: "Ensemble approach: Random Forest for supervised fraud probability scoring, Isolation Forest for unsupervised anomaly flagging. Combined scores into a unified risk band.",
    impact: "Reduced manual review time by surfacing top-risk transactions automatically, with explainable risk features for investigator context.",
    github: "https://github.com/bsp2569",
    liveDemo: "https://fraud-risk-scoring-pev9mcc2rx7yyzjfqbdj6p.streamlit.app"
  },
  {
    id: "route-profitability",
    title: "Route Profitability & Demand Forecasting Analytics",
    techStack: ["Python", "SQL", "Pandas", "Scikit-learn", "Time-Series Feature Engineering", "Random Forest", "Streamlit", "Plotly"],
    description: "Route profitability analytics system evaluating trip-level revenue, occupancy, demand patterns, cancellation trends, ETA deviation, and operator performance.",
    highlights: [
      "KPIs: revenue per trip, seat utilization, pickup density, cancellation rate, demand volatility, profit margin, route health score",
      "Regression and classification models for demand forecasting and underperformance identification",
      "Dashboard with route ranking, demand forecast comparison, operator performance, and expansion opportunity matrix"
    ],
    problem: "Transport operators lacked route-level profitability visibility, leading to inefficient capacity allocation and missed expansion opportunities.",
    dataset: "Trip records with route details, seat bookings, revenue, cancellations, ETA vs actual arrival times, and operator performance logs.",
    kpis: ["Revenue per Trip", "Seat Utilization", "Cancellation Rate", "Demand Volatility", "Profit Margin", "Route Health Score"],
    featureEngineering: "Time-series demand features (lags, rolling windows, seasonality), route-level aggregations, operator KPI rollups, ETA deviation calculations.",
    approach: "Random Forest regression for demand forecasting, classification for health score labeling, unsupervised clustering for route segmentation.",
    impact: "Identified top 20% profitable routes, flagged routes with structural demand issues, and surfaced expansion opportunity matrix for decision makers.",
    github: "https://github.com/bsp2569",
    liveDemo: "https://route-profitability-demand-forecasting-q4xvwrkdghfafmrhtkd4dy.streamlit.app"
  },
  {
    id: "customer-segmentation",
    title: "Customer Segmentation & Acquisition Quality Analytics",
    techStack: ["Python", "Pandas", "SQL", "Statistical Analysis", "Clustering", "Tableau", "Power BI"],
    description: "Customer behavior analytics workflows to identify high-engagement and low-quality customer segments for targeting and retention strategy.",
    highlights: [
      "Cleaned demographic, income, lifestyle, geography, and engagement data",
      "Clustering and cohort-style analysis",
      "Recommendations for targeting, personalization, retention, and customer quality improvement"
    ],
    problem: "Business teams were acquiring customers without distinguishing high-LTV segments from low-quality churn-prone cohorts.",
    dataset: "Customer demographic data, behavioral engagement metrics, income bands, geography, and lifecycle stage flags.",
    kpis: ["Customer LTV", "Engagement Score", "Churn Probability", "Acquisition Cost by Segment", "Retention Rate"],
    featureEngineering: "RFM-style features, income and geographic bands, engagement frequency metrics, and segment health indicators.",
    approach: "K-Means clustering on normalized behavioral features, cohort analysis for retention curves, statistical significance testing on segment differences.",
    impact: "Enabled targeted acquisition campaigns for high-LTV segments and reduced spend on low-quality acquisition channels.",
    github: "https://github.com/bsp2569",
    liveDemo: "#"
  },
  {
    id: "amazon-brazil-insights",
    title: "Amazon Brazil Data Insights – Marketing & Customer Segmentation",
    techStack: ["Python", "SQL", "Pandas", "RFM Analysis", "Power BI", "Tableau"],
    description: "Analysis of Brazilian e-commerce transaction data across orders, customers, products, sellers, payments, reviews, and delivery timelines.",
    highlights: [
      "RFM analysis and customer segmentation",
      "Purchase behavior, payment preferences, seasonal demand, category revenue, regional demand analysis",
      "Recommended loyalty programs, product bundling, payment optimization, and seasonal campaign timing"
    ],
    problem: "E-commerce platform needed granular customer and market intelligence to optimize campaigns, product mix, and logistics decisions.",
    dataset: "Brazilian e-commerce public dataset with 100k+ orders, customer geolocation, product catalog, payment methods, seller data, and review scores.",
    kpis: ["RFM Scores", "Category Revenue Share", "Regional Demand Index", "Delivery Performance", "Review Score Distribution"],
    featureEngineering: "RFM feature construction, geographic demand aggregation, payment method behavior encoding, seasonal decomposition on order timelines.",
    approach: "RFM-based customer segmentation, cohort-level retention analysis, category and regional revenue heatmaps, delivery SLA analysis.",
    impact: "Identified top-spending customer segments, underperforming delivery regions, and seasonal peaks for targeted campaign timing.",
    github: "https://github.com/bsp2569",
    liveDemo: "#"
  },
  {
    id: "bumble-analysis",
    title: "Bumble Dating App – User Behavior & Engagement Analysis",
    techStack: ["Python", "Pandas", "SQL", "EDA", "Statistical Analysis", "Matplotlib", "Seaborn"],
    description: "Exploratory data analysis of Bumble dating app user behavior — uncovering engagement patterns, match rates, activity trends, and platform usage insights.",
    highlights: [
      "Analyzed user activity, swipe behavior, match rates, and session patterns",
      "Identified peak engagement windows, drop-off points, and retention signals",
      "Produced visual insight reports on user demographics and platform trends"
    ],
    problem: "Understanding how users engage with a dating platform requires analysis of behavioral signals across swiping, matching, messaging, and session frequency.",
    dataset: "Bumble user activity dataset with demographic attributes, swipe events, match outcomes, messaging behavior, and session timestamps.",
    kpis: ["Match Rate", "Swipe-to-Match Ratio", "Session Duration", "Daily Active Users", "Retention Rate", "Engagement Score"],
    featureEngineering: "Session-level aggregations, time-of-day and day-of-week behavioral features, user activity windows, and engagement frequency metrics.",
    approach: "End-to-end EDA with descriptive statistics, distribution analysis, correlation mapping, and behavioral segmentation using Python and Pandas.",
    impact: "Surfaced actionable engagement patterns to inform product and retention decisions, with visualized findings across user cohorts and activity windows.",
    github: "https://github.com/bsp2569/Bumble_Analysis",
    liveDemo: "#"
  }
];
