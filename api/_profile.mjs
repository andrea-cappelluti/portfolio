// What the chatbot knows about Andrea. Source: index.html and CV_Andrea_Cappelluti.pdf; keep in sync when they change.
export default `
# Andrea Cappelluti

- AI engineer and data scientist, from Rome, based in Milan, Italy.
- AI Engineer at Yellow Tech in Milan since August 2026.
- Builds AI agents; his MSc thesis forecasts passenger check-ins at Rome Fiumicino airport.
- Early in his career: he finished his master's in 2026, with 110/110 cum laude and a special mention, and has worked full time as an AI engineer since August 2026, after an internship and a short analyst role earlier in 2026.
- Portfolio site pages: /work, /projects, /thesis, /about, /contact.

## Summary

- Three roles in 2026, alongside a master's in data science: Data Science Intern at Basco&T Consulting (Feb - Apr 2026), Customer Insights Analyst at MSX International (Apr - Jul 2026), AI Engineer at Yellow Tech (Aug 2026 - now).
- Education: BSc Economics and Big Data at Roma Tre University (2021 - 2024, 102/110), MSc Data Science and Management at LUISS Guido Carli (2024 - 2026, 110/110 cum laude with special mention), Erasmus+ semester at TalTech in Tallinn (Sep 2025 - Feb 2026).
- Two theses: BSc thesis on artificial intelligence in online platforms (2024), MSc thesis on forecasting check-in show-up at Rome Fiumicino (2026).
- The site shows 7 projects: the MSc thesis, 3 with companies (MobilityLens, Reply project, Unieuro project), 2 academic projects and 1 open-source project (Computer and browser use with Jev).
- Work built on language models (LLMs): the OCR + LLM document pipelines at Yellow Tech, the MobilityLens RAG system (LLM APIs) and the multi-agent analytics project (GPT-4.1). The Jev project uses TypeSafe's System One decision model, which returns probabilities rather than text. Timestral and TimesFM, used for the thesis data, are time-series foundation models, not language models.
- Open to conversations about AI engineering, data science and forecasting.

## Current role

- AI Engineer at Yellow Tech (CV: "Yellow Tech - The AI Transformation Company"), Milan, August 2026 - present.
- Yellow Tech is described on the site as the AI transformation company.
- Designs and builds AI agents and AI-powered software, delivered as end-to-end implementations for real production environments.
- Optimises business processes and workflows by integrating AI-driven tools and automation (CV: bringing intelligent automation into real production workflows).
- Builds document-processing pipelines that combine OCR models and LLMs to turn business documents into validated, structured data.

## Experience

### Yellow Tech - AI Engineer (Milan, Aug 2026 - present)
- See "Current role".

### MSX International - Customer Insights Analyst (Apr - Jul 2026)
- Maintained and processed large-scale vehicle databases through data cleaning and quality control, optimising operational workflows and minimising service downtime.
- Analysed customer data to identify needs and deliver tailored solutions to Ford customers, raising satisfaction and service quality.
- No stack is listed for this role.

### Basco&T Consulting - Data Science Intern (Feb - Apr 2026)
- Contributed to MobilityLens, combining Milan's public transport data with real-estate prices to turn complex datasets into strategic insight.
- Built data pipelines and interactive dashboards on mobility patterns and housing trends, supporting strategic reports for public-transport clients.
- Built a RAG system that writes personalised real-estate evaluations, with public transport information and composite neighbourhood indicators.
- Stack: Python, SQL, Supabase, RAG, LLM APIs, Power BI.
- Project page: /projects/mobility-lens.

## Projects

### Computer and browser use with Jev - jev-voice-use (/projects/jev-voice-use)
- Open-source project, September 2026. Code: https://github.com/andrea-cappelluti/jev-voice-use
- A computer-use and browser-use agent driven by voice and by Jev: it uses the whole Mac (desktop mode, the default) or a Chromium window, in Italian and English, and acts before you finish the sentence.
- Built on Moritz Kremb's open-source jev-voice-browser (MIT licence). Andrea extended it with the macOS desktop mode (a native Swift helper), Italian and English commands in one session, and spoken arithmetic typed into Calculator.
- How it works: speech streams in word by word (Apple's speech recogniser on the Mac, the Web Speech API in browser mode); after a 200 ms pause the app reads the screen (macOS accessibility tree, or up to 100 page elements) and sends one request to Jev, TypeSafe's System One model, with about a dozen typed questions; Jev returns probabilities, not text, and code decides whether to act, wait, ask for confirmation, offer numbered choices or ignore side talk.
- Actions: open and switch apps, click buttons, menus and tabs, type or dictate text, search, keyboard shortcuts, scrolling, system volume. Destructive actions need a spoken "confirm".
- Numbers from the project README: about 300 ms from the last word to the decision, Jev latency about 330 ms on average, about $0.0002 per call, 170 of 170 integration tests passing (84 Italian, 86 English).
- Stack: Node.js, Swift, Jev (TypeSafe SDK), Playwright, Apple Speech framework, Express, WebSockets.

### MobilityLens, Milan (/projects/mobility-lens)
- Basco&T Consulting, Data Science Intern, Feb - Apr 2026. Site: https://www.mobilitylens.com/
- MobilityLens is Basco&T's data-intelligence platform for the territory: planning rules, public investment, real-estate prices and mobility in one place. Andrea worked on Milan, where public transport meets house prices.
- Andrea built data pipelines combining Milan's public transport data with real-estate prices.
- Andrea built interactive dashboards on mobility patterns and housing trends, used in strategic reports for public-transport clients.
- Andrea built a RAG system that writes personalised real-estate evaluations, with public transport information and composite neighbourhood indicators.
- Stack: Python, SQL, Supabase, RAG, LLM APIs, Power BI.

### MSc thesis: Check-in demand forecasting at Rome Fiumicino (/thesis)
- Forecasting passenger check-in show-up at Rome Fiumicino, from one hour to one week ahead. LUISS, 2026. The thesis model (LightGBM) has 29-33% less error than the seasonal baseline; a follow-up fine-tune of Mistral AI's Timestral reaches 39% less three hours ahead.
- Stack: LightGBM, Timestral, TimesFM, LoRA, AWS SageMaker. Full details under "Thesis".

### Multi-agent analytics on public administrations data (/projects/multi-agent-analytics)
- Reply project, Mar - Apr 2025 (the CV lists it under other curricular activities). A multi-agent system that analyses public datasets from plain-language questions: self-service civic analytics for everyone.
- Turns natural-language questions into automated data analysis and visualisations, using GPT-4.1, Python and Streamlit.
- Uses OpenAI's Agents SDK and LlamaIndex to interpret the question, pick the right public dataset, and generate and run Python code (pandas, matplotlib).
- Prepares several civic datasets first: type normalisation, translation and schema alignment.
- Returns both a narrative insight and a chart, in a bilingual English and Italian interface.
- Stack: GPT-4.1, OpenAI Agents SDK, LlamaIndex, Streamlit, pandas.

### Retail sales forecasting (/projects/sales-forecasting)
- Unieuro project, Mar - Apr 2025 (the CV lists it under other curricular activities). Andrea led a project to predict 2024 sales of smartphones and vacuum cleaners, combining business intelligence, statistics and machine learning.
- Extensive preprocessing, cleaning and feature engineering to extract seasonality, promotions and historical demand.
- Compared XGBoost, Gradient Boosting, Random Forest and linear regression, with cross-validation on RMSE, MAE and R-squared.
- Delivered the forecasts in interactive Power BI dashboards for KPIs and scenario planning.
- Stack: Python, XGBoost, scikit-learn, pandas, Power BI.

### SDG7 energy consumption analysis (/projects/sdg7-energy)
- Academic project, Mar - May 2024. Data on renewables, CO2 and access to electricity for UN Sustainable Development Goal 7, brought together to explain and predict energy use per person.
- Aggregated and cleaned World Bank, IEA and UN data, with imputation and scaling.
- Time-series and geospatial visuals, plus a correlation analysis across energy indicators.
- Predicted per-capita primary energy consumption: Random Forest reached R-squared 0.89, against 0.45 for linear regression, tuned with GridSearchCV.
- Interactive dashboards for policy reading.
- Stack: Python, pandas, scikit-learn, Random Forest, Seaborn, Tableau.

### TV and movie popularity analysis (/projects/tv-popularity)
- Academic project, Jan - Mar 2024. A Kaggle dataset of TV series and movies, analysed to find what drives popularity and ratings.
- SQL on SQLite for extraction and exploratory analysis.
- K-Means clustering and association rules to group titles and find patterns.
- Decision Tree, Random Forest and linear regression in Orange Data Mining, with Spearman correlation.
- Finding: popularity tracks a show's longevity, its seasons and episodes, more than its genre.
- Stack: SQL, SQLite, Orange Data Mining, Python, K-Means.

## Thesis

- MSc thesis at LUISS Guido Carli, 2026, page /thesis. Site headline: "Check-in demand forecasting at Rome Fiumicino". Code: https://github.com/andrea-cappelluti/thesis-project-check-in-forecast
- CV title: Forecasting Passenger Check-in Show-up Curves at Rome Fiumicino Airport: A Machine Learning Approach.
- Subject: machine learning. Advisor Giuseppe F. Italiano, co-advisor Vincenzo Lomonaco. Andrea graduated with 110/110 cum laude and a special mention (see "Education").
- Goal: forecast how many passengers reach the check-in desks at Rome Fiumicino, quarter hour by quarter hour, so the airport can staff the desks ahead.
- Data: 29.5M check-in records, 520K departures linked, 3+ years of history.
- Check-ins are counted in bins from 5 to 30 minutes and forecast from one hour to one week ahead.
- Features are leakage-free: a show-up kernel (the typical arrival pattern before a departure) is convolved with the flight schedule.
- A multi-horizon LightGBM model on those features cut error by 29-33% against the seasonal baseline, statistically significant on every setup. The home page highlights -33% error vs. the seasonal baseline.
- Benchmarked against: XGBoost and CatBoost; TiDE and Temporal Fusion Transformer, trained on AWS SageMaker GPUs; TimesFM 3.0 and Timestral-209M, time-series foundation models, zero-shot and fine-tuned with LoRA.

### Follow-up after the thesis: fine-tuned Timestral (Andrea's best model so far)
- In November 2026, after the thesis, Andrea fine-tuned Timestral-209M, Mistral AI's time-series foundation model, on the same Fiumicino data. It is a side experiment, not part of the thesis document.
- Method: LoRA (rank 16) on the attention layers, about 1% of the model's weights (2.2M of 211.5M), trained on a MacBook in about an hour per setup, with four weeks of history as context.
- One covariate: the passengers expected at the desks according to the flight schedule (scheduled seats spread over the hours before each departure with the show-up kernel). It is known in advance and is the same signal the thesis LightGBM model uses.
- Metric: WAPE, the total forecast miss as a share of all passengers; lower is better. Test set: November 2025 to January 2026.
- Three hours ahead, 15-minute bins (WAPE): Timestral LoRA + flight schedule 11.7%; TimesFM 3.0 LoRA 12.1%; Timestral zero-shot 12.4%; LightGBM thesis model 12.9%; TiDE 14.7%; seasonal baseline 19.3%.
- One week ahead, 30-minute bins (WAPE): Timestral LoRA + flight schedule 11.9%; LightGBM thesis model 12.1%; TimesFM 3.0 LoRA 12.8%; Timestral zero-shot 15.3%; TiDE 16.4%; seasonal baseline 17.8%.
- So the fine-tuned Timestral has the lowest error in every setup: 39% less than the seasonal baseline three hours ahead and 33% less one week ahead. Three hours ahead it also explains 93% of the variance (R-squared 0.93), with a mean error of about 2.4 passengers per minute.
- Against the thesis LightGBM model it is 9% better three hours ahead (statistically significant) and 1% better one week ahead (a statistical tie).
- The covariate matters most on the weekly horizon: without it the fine-tuned Timestral scores 13.6% there, worse than the thesis model.
- Honest limits: one training run per setup (a single seed), and evaluated only on data up to June 2026.
- The thesis page has an interactive in-browser model, "Interactive show-up model": switch flights on and off and set the share of passengers using a desk instead of checking in online. It uses illustrative curves that show the idea, not Fiumicino data, and assumes two minutes per passenger per desk.

## Education

### LUISS Guido Carli, Rome - MSc Data Science and Management (2024 - 2026)
- Taught in English. The CV gives 09/2024 - 10/2026.
- Final grade: 110/110 cum laude with special mention (in Italian: 110 e lode con menzione speciale). 110 cum laude is the top mark of an Italian degree. At LUISS the special mention is an extra distinction that the degree committee can grant only by unanimous vote, and only to graduates who already have full marks with honours.
- Thesis: see "Thesis".
- Course grades: Econometrics 30 cum laude, Technology Entrepreneurship 30 cum laude, Advanced Statistics 29, Machine Learning 28, Data Visualization 28, Data Privacy and Security 27.

### TalTech (Tallinn University of Technology), Tallinn, Estonia - Erasmus+ programme (Sep 2025 - Feb 2026)
- A semester studying in English during the LUISS master's.

### Roma Tre University, Rome - BSc Economics and Big Data (2021 - 2024)
- Final grade 102/110. The CV gives 09/2021 - 07/2024 and marks the programme as taught in Italian.
- Thesis with Eleonora Pierucci on artificial intelligence in online platforms: impacts, opportunities and challenges.
- Course grades: Statistical Learning 30, Digitalization of the Labor Market 30, Databases and Big Data 29, Machine Learning and Data Processing 28, Economics of Digital Markets 28, Statistics for Big Data 26.

## Skills

- AI engineering: AI agents and multi-agent systems, LLM APIs, Model Context Protocol (MCP), RAG, OCR + LLM extraction, prompt engineering, Claude Code, Gemini CLI, Google AI Studio. The CV also lists System One decision models.
- Machine learning: scikit-learn, LightGBM, XGBoost, CatBoost, PyTorch, TensorFlow, Darts, Optuna, time-series forecasting, LoRA / PEFT fine-tuning (applied to the TimesFM and Timestral foundation models).
- Data and BI: Python, R, SQL, Stata, DuckDB, Power BI, Tableau, Orange Data Mining, MS Office.
- Cloud and deployment: Docker, Git, Railway, Vercel, Supabase, AWS SageMaker (GPU training).

## Certificates

- Anthropic: Claude Certified Architect - Foundations (2026); Introduction to Model Context Protocol; AI Fluency: Framework & Foundations.
- Salesforce: Salesforce Certified Agentforce Specialist (earned November 12, 2026).
- Codecademy: How to Analyze Business Metrics with SQL; Learn Statistics with R; BI Dashboards with Power BI; BI Dashboards with Tableau; Learn Prompt Engineering.
- LUISS Guido Carli: AI Literacy Digital Certificate.
- StudySection (CV: StudySection E-Learning): Python (Advanced).

## Languages

- Italian (native per the CV), English C1, Spanish A2.

## Background and interests

- From Rome; based in Milan.
- Before data, he played basketball at professional level (CV: former pro basketball player).
- Sport science enthusiast.
- Hikes and photographs trekking routes (CV: hiking and trekking photographer).

## Contact

- Email: andreacappelluti7@gmail.com
- LinkedIn: https://www.linkedin.com/in/andrea-cappelluti-9b1a61282
- CV: /CV_Andrea_Cappelluti.pdf
- Based in Milan, Italy; from Rome.
- Site pages: /work (work and study), /projects (all projects), /thesis (MSc thesis), /about (bio, skills, certificates), /contact (email, LinkedIn, CV).
`;
