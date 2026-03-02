export interface Experience {
    company: string;
    role: string;
    location: string;
    period: string;
    description: string[];
    techHighlights: string[];
}

export const experiences: Experience[] = [
    {
        company: "Plymouth Rock Assurance",
        role: "Data Engineer (Co-op)",
        location: "Boston, USA",
        period: "Jun 2025 – Jan 2026",
        description: [
            "Built Kafka-driven streaming ingestion and Spark transformations using Python, SQL, Snowflake to power real-time operational dashboards (quotes, claim events, latency KPIs), reducing reporting turnaround from 24 hrs to 6 hrs",
            "Designed scalable PySpark pipelines on AWS EMR to process TB-scale datasets for customer journey and risk analytics, improving throughput 5× and reducing memory usage 50% via partition tuning and join optimization",
            "Developed agentic workflows for automated dataset enrichment and anomaly signal validation, reducing manual investigation cycles by 40% and improving metric consistency across weekly performance reporting",
            "Built a distributed querying layer for cross-source analytics validation between curated warehouse and raw ingestion zones, cutting ad-hoc query time by 30% and improving debugging speed for analytics consumers",
            "Implemented a serverless ingestion framework using AWS S3, Lambda, Glue to deliver analytics-ready datasets into Snowflake, improving query performance and reducing storage cost by 25% through optimized partitioning",
        ],
        techHighlights: [
            "Apache Kafka",
            "Spark / PySpark",
            "AWS EMR",
            "Snowflake",
            "AWS Lambda",
            "Glue",
        ],
    },
    {
        company: "KPMG India",
        role: "Software Engineer",
        location: "Mumbai, India",
        period: "Apr 2022 – Jul 2024",
        description: [
            "Designed scalable data engineering solution processing 100GB+ financial datasets daily, delivering trusted, audit-ready outputs through dimensional modeling, quality checks, and validation rules ensuring 99.9% accuracy",
            "Built automated ingestion and transformation pipelines in Python, SQL to standardize structured and semi-structured data sources, improving reporting readiness and reducing manual data prep efforts by 75%",
            "Migrated legacy processing systems to AWS S3 and Snowflake, improving scalability and accessibility while reducing storage costs by 30% through lifecycle policies and efficient table design",
            "Developed and maintained production Apache Airflow DAGs orchestrating multi-stage workflows with dependency handling, retries, SLAs, and alerting; optimized batch jobs from 6 hrs to 2 hrs",
        ],
        techHighlights: [
            "Python",
            "SQL",
            "Apache Airflow",
            "AWS S3",
            "Snowflake",
            "Dimensional Modeling",
        ],
    },
    {
        company: "Network Marvels",
        role: "Software Engineer",
        location: "Mumbai, India",
        period: "Jun 2021 – Mar 2022",
        description: [
            "Prepared a multi-disk security system using C++ and C# with AES-256 encryption, enhancing system integrity by 43.3% and ensuring compliance with military-grade security standards",
            "Designed a pipeline for data transfer across the Windows Registry in C++ which allowed transfer of SHA-256 encrypted data from disk drive to other Operating Systems",
            "Conducted data-driven testing, including UAT and SQL-based backend validation, ensuring system reliability",
        ],
        techHighlights: [
            "C++",
            "C#",
            "AES-256",
            "SHA-256",
            "Windows Registry",
            "SQL",
        ],
    },
];
