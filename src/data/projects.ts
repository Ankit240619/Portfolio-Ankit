export interface Project {
    slug: string;
    title: string;
    tagline: string;
    problem: string;
    architecture: string;
    techStack: string[];
    decisions: string[];
    github: string;
    highlights: string[];
    category: string;
}

export const projects: Project[] = [
    {
        slug: "finance-ai",
        title: "FinanceAI",
        tagline: "Privacy-first personal finance assistant — 100% on-device AI",
        problem:
            "Users need to analyze bank statements and spending patterns without exposing sensitive financial data to third-party servers. Existing tools require cloud processing, creating privacy and compliance risks.",
        architecture:
            "Built on a fully client-side architecture with Vite/React. Leverages Gemini Nano for on-device AI inference, IndexedDB for local persistence, and a SecurityAgent that monkey-patches fetch/XHR to enforce zero-network data transmission. CSP headers block all external connections.",
        techStack: [
            "React",
            "Vite",
            "Gemini Nano",
            "IndexedDB",
            "TypeScript",
            "Chart.js",
        ],
        decisions: [
            "Chose on-device AI (Gemini Nano) over cloud APIs to ensure zero data leaves the browser",
            "Implemented SHA-256 file-level deduplication to prevent duplicate statement imports",
            "Built a rule-based AI fallback engine for browsers without Gemini Nano support",
            "Used Content Security Policy to enforce network isolation at the browser level",
        ],
        github: "https://github.com/Ankit240619/Financial-AI-Analysis",
        highlights: [
            "Zero network requests — full CSP enforcement",
            "14-category smart transaction classification",
            "ML-style cash flow forecasting",
            "3σ anomaly detection for outlier spending",
        ],
        category: "AI / Privacy",
    },
    {
        slug: "agentic-rag",
        title: "Agentic RAG Research Assistant",
        tagline:
            "Multi-agent AI system for automated financial research and report generation",
        problem:
            "Financial analysts need to synthesize data from multiple heterogeneous sources — structured databases, unstructured reports, and real-time news — into coherent research reports. Manual processes are slow and error-prone.",
        architecture:
            "Multi-agent system orchestrated with LangGraph. Three specialized agents (Snowflake Agent for structured data, RAG Agent with Pinecone for historical insights, Web Search Agent for real-time news) collaborate to produce comprehensive research reports with visualizations.",
        techStack: [
            "Python",
            "LangGraph",
            "OpenAI API",
            "Pinecone",
            "Snowflake",
            "Streamlit",
            "Yahoo Finance API",
        ],
        decisions: [
            "Used LangGraph for agent orchestration to enable dynamic routing between agents",
            "Implemented metadata-filtered search in Pinecone for quarter-specific retrieval",
            "Separated agents by data modality (structured, unstructured, real-time) for specialized processing",
            "Built interactive Streamlit frontend for iterative report refinement",
        ],
        github: "https://github.com/Ankit240619/Agentic-RAG",
        highlights: [
            "3-agent orchestration with LangGraph",
            "Metadata-filtered vector search (Year, Quarter)",
            "Real-time news integration via SerpAPI/Tavily",
            "Interactive Streamlit report UI",
        ],
        category: "AI / Data Engineering",
    },
    {
        slug: "nvidia-earnings-platform",
        title: "NVIDIA Earnings Intelligence Platform",
        tagline:
            "Production-grade RAG pipeline with multi-vector storage for financial document processing",
        problem:
            "Querying across large sets of unstructured quarterly earnings reports requires scalable document processing, intelligent chunking strategies, and efficient vector retrieval across multiple time periods.",
        architecture:
            "Multi-stage pipeline with Apache Airflow orchestrating data ingestion DAGs. Three parallel document processing pipelines (Docling, Mistral AI, web scraping) feed into Databricks for vector processing. Dual vector stores (Pinecone + Redis) enable hybrid search with quarter-specific filtering.",
        techStack: [
            "Apache Airflow",
            "Databricks",
            "Pinecone",
            "Redis",
            "FastAPI",
            "Streamlit",
            "Docker",
            "AWS S3",
        ],
        decisions: [
            "Implemented 3 chunking strategies (sentence, word-overlap, character-overlap) for comparison",
            "Used Databricks as the core vector processing engine for scalability",
            "Built hybrid search combining dense vectors with metadata filtering",
            "Designed multi-DAG Airflow pipeline for parallel document ingestion",
        ],
        github: "https://github.com/Ankit240619/financial-multimodal-rag",
        highlights: [
            "3 Airflow DAGs for parallel document processing",
            "Databricks-powered vector processing at scale",
            "Hybrid search across Pinecone + Redis",
            "Multi-chunking strategy comparison framework",
        ],
        category: "Data Engineering / AI",
    },
    {
        slug: "pytract",
        title: "Pytract — Data Extraction Platform",
        tagline:
            "Enterprise-grade multi-engine data extraction and standardization with RAG-powered Q&A",
        problem:
            "Organizations deal with diverse document formats (PDF, HTML, CSV) across multiple extraction engines without a unified interface. Manual extraction is slow and inconsistent, and lacks intelligent querying capabilities.",
        architecture:
            "FastAPI backend with pluggable extraction engines (Docling, Azure Document Intelligence, PyPDF, Firecrawl). AWS S3 for document storage, Redis for request-level caching, Snowflake for LLM inference logging. RAG pipeline enables document Q&A through LiteLLM abstraction layer.",
        techStack: [
            "FastAPI",
            "AWS S3",
            "Redis",
            "Snowflake",
            "Azure Document Intelligence",
            "Streamlit",
            "Docker",
            "LiteLLM",
        ],
        decisions: [
            "Built pluggable engine architecture to support 5+ extraction backends",
            "Used Redis for request-level caching to avoid redundant processing",
            "Integrated LiteLLM for provider-agnostic LLM access (OpenAI, Gemini)",
            "Designed Snowflake logging for full LLM inference observability",
        ],
        github: "https://github.com/Ankit240619/DataExtractStandardization",
        highlights: [
            "5 extraction engines under unified API",
            "Redis-cached request pipeline",
            "RAG-powered document Q&A",
            "Snowflake-logged LLM observability",
        ],
        category: "Data Engineering / Platform",
    },
    {
        slug: "madison-transparency-agent",
        title: "Madison Transparency Agent",
        tagline:
            "AI-driven KPI anomaly detection with real-time news correlation and executive reporting",
        problem:
            "Engineering leaders need to quickly identify system anomalies and correlate them with external events (tech news, industry shifts) to generate actionable executive summaries — without manual investigation.",
        architecture:
            "Ingests CPU utilization metrics from NAB dataset, aggregates tech news from TechCrunch RSS, VentureBeat, and NewsAPI. GPT-4o-mini classifies anomalies by severity (CRITICAL/HIGH/MEDIUM) and generates executive summaries with recommendations. Outputs HTML, JSON, and Markdown reports.",
        techStack: [
            "Python",
            "OpenAI GPT-4o-mini",
            "Streamlit",
            "Plotly",
            "Pandas",
            "NewsAPI",
            "feedparser",
        ],
        decisions: [
            "Used GPT-4o-mini for cost-efficient anomaly classification at scale",
            "Built RSS aggregation pipeline for real-time tech news correlation",
            "Implemented statistical anomaly thresholds (avg, stddev) before AI classification",
            "Generated multi-format reports (HTML, JSON, Markdown) for different stakeholder needs",
        ],
        github: "https://github.com/Ankit240619/Madison-Framework",
        highlights: [
            "3-tier anomaly severity classification",
            "Real-time news correlation engine",
            "Multi-format executive report generation",
            "Live Streamlit deployment",
        ],
        category: "AI / DevOps",
    },
];
