export interface SkillCategory {
    name: string;
    skills: string[];
}

export const skillCategories: SkillCategory[] = [
    {
        name: "Streaming & Distributed",
        skills: [
            "Apache Kafka",
            "Apache Spark / PySpark",
            "Apache Flink",
        ],
    },
    {
        name: "Data Warehouse & Databases",
        skills: [
            "Snowflake",
            "Trino",
            "MySQL",
            "SQL Server",
            "PostgreSQL",
            "Oracle Cloud",
        ],
    },
    {
        name: "ETL / Orchestration",
        skills: [
            "Apache Airflow",
            "Batch ETL / ELT",
            "Real-Time Ingestion",
            "Data Quality & Schema Validation",
        ],
    },
    {
        name: "Cloud & DevOps",
        skills: [
            "AWS (S3, EMR, Lambda, Glue, CloudWatch)",
            "Docker",
            "Kubernetes",
            "Terraform",
        ],
    },
    {
        name: "Programming Languages",
        skills: ["Python", "Java", "C++", "C", "SQL"],
    },
    {
        name: "GenAI / ML",
        skills: [
            "RAG Pipelines",
            "LLM Analytics",
            "Agentic Workflows",
            "Anomaly Detection",
        ],
    },
    {
        name: "Monitoring & Reliability",
        skills: [
            "Operational Dashboards",
            "Observability",
            "Alerting",
            "Performance Tuning",
        ],
    },
];
