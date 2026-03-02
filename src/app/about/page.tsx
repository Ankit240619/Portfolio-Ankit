import type { Metadata } from "next";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
    title: "About",
    description:
        "Learn about Ankit Deopurkar — Data Engineer specializing in distributed systems, real-time pipelines, and AI-powered platforms.",
};

const specializations = [
    {
        title: "Real-Time Data Pipelines",
        description:
            "Building streaming architectures with Kafka, Spark Streaming, and Flink that process millions of events with sub-second latency.",
    },
    {
        title: "Distributed Processing",
        description:
            "Designing and optimizing large-scale batch and stream processing on Spark, EMR, and Databricks for enterprise workloads.",
    },
    {
        title: "AI & RAG Systems",
        description:
            "Architecting multi-agent RAG pipelines, vector search systems, and LLM-powered workflows that deliver production-grade AI capabilities.",
    },
    {
        title: "Cloud Infrastructure",
        description:
            "Engineering cloud-native data platforms on AWS with infrastructure-as-code, containerization, and cost-optimized architectures.",
    },
];

export default function AboutPage() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <AnimatedSection>
                    <SectionHeading
                        title="About"
                        subtitle="The story behind the systems I build."
                    />
                </AnimatedSection>

                {/* Journey */}
                <AnimatedSection delay={0.1}>
                    <div className="space-y-6 text-text-secondary leading-relaxed">
                        <p className="text-lg">
                            I&apos;m a <span className="text-text-primary font-medium">Data Engineer</span> with
                            4+ years of experience building real-time and batch pipelines in insurance
                            and risk analytics. Currently pursuing my Master&apos;s in Information Systems at{" "}
                            <span className="text-text-primary font-medium">
                                Northeastern University
                            </span>{" "}
                            in <span className="text-text-primary font-medium">Boston, MA</span>.
                        </p>
                        <p className="text-lg">
                            My career started at{" "}
                            <span className="text-text-primary font-medium">
                                Network Marvels
                            </span>
                            , where I designed military-grade multi-disk security systems using AES-256
                            encryption, enhancing system integrity by 43%. I then joined{" "}
                            <span className="text-text-primary font-medium">KPMG India</span>{" "}
                            as a Software Engineer, where I designed scalable data engineering solutions
                            processing 100GB+ financial datasets daily, built automated ingestion pipelines,
                            and migrated legacy systems to AWS S3 and Snowflake — reducing storage costs by 30%
                            and optimizing Airflow batch jobs from 6 hours to 2.
                        </p>
                        <p className="text-lg">
                            Most recently at{" "}
                            <span className="text-text-primary font-medium">
                                Plymouth Rock Assurance
                            </span>
                            , I built Kafka-driven streaming ingestion and Spark transformations
                            powering real-time operational dashboards, reducing reporting turnaround
                            from 24 hours to 6. I designed PySpark pipelines on AWS EMR processing
                            TB-scale datasets with 5× throughput improvement and built agentic workflows
                            that reduced manual investigation cycles by 40%.
                        </p>
                        <p className="text-lg">
                            I&apos;m skilled in Python, SQL, Kafka, Spark, Snowflake, and Airflow,
                            with exposure to distributed querying and applied GenAI patterns such as
                            retrieval-augmented Q&amp;A and workflow orchestration. I care deeply about
                            architecture, SLA-driven reliability, and building systems that are
                            robust under pressure.
                        </p>
                    </div>
                </AnimatedSection>

                {/* What I Specialize In */}
                <AnimatedSection delay={0.2}>
                    <div className="mt-20">
                        <h3 className="text-2xl font-bold text-text-primary mb-8">
                            What I Specialize In
                            <span className="gradient-text">.</span>
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {specializations.map((spec, index) => (
                                <div
                                    key={spec.title}
                                    className="bg-surface rounded-2xl border border-border p-6 hover:border-border-light transition-all duration-300"
                                >
                                    <h4 className="text-base font-semibold text-text-primary mb-2">
                                        {spec.title}
                                    </h4>
                                    <p className="text-sm text-text-secondary leading-relaxed">
                                        {spec.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </AnimatedSection>

                {/* Engineering Philosophy */}
                <AnimatedSection delay={0.3}>
                    <div className="mt-20">
                        <h3 className="text-2xl font-bold text-text-primary mb-8">
                            Engineering Philosophy
                            <span className="gradient-text">.</span>
                        </h3>
                        <div className="space-y-6">
                            {[
                                {
                                    principle: "Design for failure",
                                    detail:
                                        "Every system I build assumes components will fail. Idempotent pipelines, graceful degradation, and circuit breakers are non-negotiable.",
                                },
                                {
                                    principle: "Optimize for clarity",
                                    detail:
                                        "Clean abstractions, well-named variables, and comprehensive documentation. The next engineer should understand my code without a walkthrough.",
                                },
                                {
                                    principle: "Measure everything",
                                    detail:
                                        "If you can't measure it, you can't improve it. I instrument pipelines with observability from day one — logs, metrics, and traces.",
                                },
                                {
                                    principle: "Build incrementally",
                                    detail:
                                        "Start with the simplest architecture that solves the problem. Add complexity only when the data demands it.",
                                },
                            ].map((item) => (
                                <div
                                    key={item.principle}
                                    className="flex items-start gap-4"
                                >
                                    <span className="text-accent-blue mt-1 flex-shrink-0 font-mono text-sm">
                                        ▹
                                    </span>
                                    <div>
                                        <p className="text-text-primary font-medium">
                                            {item.principle}
                                        </p>
                                        <p className="text-text-secondary text-sm mt-1">
                                            {item.detail}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}
