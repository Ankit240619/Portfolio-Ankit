"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatCardProps {
    value: number;
    suffix: string;
    label: string;
    description: string;
    gradient: string;
    delay?: number;
}

function StatCard({ value, suffix, label, description, gradient, delay = 0 }: StatCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;
        const duration = 2000;
        const steps = 60;
        const increment = value / steps;
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);
        return () => clearInterval(timer);
    }, [isInView, value]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay }}
            className="relative group"
        >
            <div className="bg-surface rounded-2xl border border-border p-6 h-full hover:border-border-light transition-all duration-300 overflow-hidden">
                {/* Background gradient accent */}
                <div className={`absolute top-0 right-0 w-24 h-24 ${gradient} rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity`} />

                <div className="relative z-10">
                    <div className="flex items-baseline gap-1 mb-1">
                        <span className="text-3xl md:text-4xl font-bold text-text-primary tabular-nums">
                            {count}
                        </span>
                        <span className="text-lg font-semibold text-text-muted">{suffix}</span>
                    </div>
                    <p className="text-sm font-semibold text-text-primary mb-1">{label}</p>
                    <p className="text-xs text-text-muted leading-relaxed">{description}</p>
                </div>
            </div>
        </motion.div>
    );
}

const stats = [
    {
        value: 5,
        suffix: "×",
        label: "Throughput Improvement",
        description: "PySpark pipeline optimization on AWS EMR for TB-scale datasets",
        gradient: "bg-accent-blue",
    },
    {
        value: 40,
        suffix: "%",
        label: "Fewer Investigation Cycles",
        description: "Agentic workflows for automated anomaly validation",
        gradient: "bg-accent-purple",
    },
    {
        value: 75,
        suffix: "%",
        label: "Less Manual Data Prep",
        description: "Automated ingestion pipelines at KPMG India",
        gradient: "bg-accent-teal",
    },
    {
        value: 99,
        suffix: ".9%",
        label: "Data Accuracy",
        description: "Audit-ready outputs via dimensional modeling and validation rules",
        gradient: "bg-accent-blue",
    },
    {
        value: 30,
        suffix: "%",
        label: "Storage Cost Reduction",
        description: "AWS S3 + Snowflake migration with lifecycle policies",
        gradient: "bg-accent-purple",
    },
    {
        value: 4,
        suffix: "×",
        label: "Faster Reporting",
        description: "Kafka + Spark streaming cut turnaround from 24h to 6h",
        gradient: "bg-accent-teal",
    },
];

export function BentoStats() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {stats.map((stat, index) => (
                <StatCard key={stat.label} {...stat} delay={index * 0.1} />
            ))}
        </div>
    );
}
