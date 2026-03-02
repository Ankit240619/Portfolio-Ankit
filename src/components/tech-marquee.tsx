"use client";

import { motion } from "framer-motion";

const techItems = [
    { name: "Apache Kafka", icon: "⚡" },
    { name: "Apache Spark", icon: "🔥" },
    { name: "Snowflake", icon: "❄️" },
    { name: "Apache Airflow", icon: "🌪️" },
    { name: "AWS", icon: "☁️" },
    { name: "Kubernetes", icon: "⎈" },
    { name: "Docker", icon: "🐳" },
    { name: "Terraform", icon: "🏗️" },
    { name: "Python", icon: "🐍" },
    { name: "Apache Flink", icon: "🔄" },
    { name: "Trino", icon: "⚙️" },
    { name: "PostgreSQL", icon: "🐘" },
];

export function TechMarquee() {
    const doubled = [...techItems, ...techItems];

    return (
        <div className="relative overflow-hidden py-6">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

            <motion.div
                className="flex gap-6"
                animate={{ x: [0, -50 * techItems.length] }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                }}
            >
                {doubled.map((tech, index) => (
                    <div
                        key={`${tech.name}-${index}`}
                        className="flex items-center gap-2 px-4 py-2 bg-surface/50 rounded-xl border border-border whitespace-nowrap flex-shrink-0 hover:border-border-light transition-colors duration-200"
                    >
                        <span className="text-base">{tech.icon}</span>
                        <span className="text-sm font-medium text-text-secondary font-mono">
                            {tech.name}
                        </span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
