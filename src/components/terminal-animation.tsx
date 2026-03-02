"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const commandSets = [
    {
        prompt: "$ spark-submit",
        command: "spark-submit --master yarn --deploy-mode cluster pipeline.py",
        output: ["[INFO] SparkContext initialized", "[INFO] Processing 2.4TB dataset...", "[SUCCESS] Job completed — 5× throughput improvement"],
        color: "text-accent-blue",
    },
    {
        prompt: "$ kubectl",
        command: "kubectl get pods -n data-platform",
        output: ["NAME                      READY   STATUS", "kafka-broker-0            1/1     Running", "spark-worker-0            1/1     Running", "airflow-scheduler-0       1/1     Running"],
        color: "text-accent-teal",
    },
    {
        prompt: "$ airflow",
        command: "airflow dags trigger etl_pipeline --conf '{\"date\": \"2026-03-01\"}'",
        output: ["[INFO] DAG etl_pipeline triggered", "[INFO] Task extract → transform → load", "[SUCCESS] Pipeline completed in 2h (was 6h)"],
        color: "text-accent-purple",
    },
    {
        prompt: "$ snowsql",
        command: "SELECT COUNT(*) FROM analytics.fact_claims WHERE dt='2026-03-01'",
        output: ["+-----------+", "| 12,847,293|", "+-----------+", "[INFO] Query completed — 0.8s"],
        color: "text-accent-blue",
    },
];

export function TerminalAnimation() {
    const [activeSet, setActiveSet] = useState(0);
    const [displayedCommand, setDisplayedCommand] = useState("");
    const [showOutput, setShowOutput] = useState(false);
    const [visibleLines, setVisibleLines] = useState(0);

    useEffect(() => {
        const current = commandSets[activeSet];
        let charIndex = 0;
        setDisplayedCommand("");
        setShowOutput(false);
        setVisibleLines(0);

        // Type command
        const typeInterval = setInterval(() => {
            if (charIndex < current.command.length) {
                setDisplayedCommand(current.command.slice(0, charIndex + 1));
                charIndex++;
            } else {
                clearInterval(typeInterval);
                // Show output after typing
                setTimeout(() => {
                    setShowOutput(true);
                    let lineIdx = 0;
                    const lineInterval = setInterval(() => {
                        if (lineIdx < current.output.length) {
                            setVisibleLines(lineIdx + 1);
                            lineIdx++;
                        } else {
                            clearInterval(lineInterval);
                            // Pause then move to next
                            setTimeout(() => {
                                setActiveSet((prev) => (prev + 1) % commandSets.length);
                            }, 2500);
                        }
                    }, 300);
                }, 400);
            }
        }, 35);

        return () => clearInterval(typeInterval);
    }, [activeSet]);

    const current = commandSets[activeSet];

    return (
        <div className="bg-[#0a0e17] rounded-2xl border border-border overflow-hidden shadow-2xl shadow-black/40">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-surface/50 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-2 text-xs text-text-muted font-mono">
                    ankit@data-platform ~
                </span>
            </div>

            {/* Terminal body */}
            <div className="p-5 font-mono text-sm leading-relaxed min-h-[200px]">
                <div className="flex items-start gap-2">
                    <span className="text-accent-teal flex-shrink-0">❯</span>
                    <span className="text-text-primary">
                        {displayedCommand}
                        {!showOutput && (
                            <motion.span
                                animate={{ opacity: [1, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity }}
                                className="inline-block w-2 h-4 bg-accent-blue ml-0.5 align-middle"
                            />
                        )}
                    </span>
                </div>

                <AnimatePresence>
                    {showOutput && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-3 space-y-1"
                        >
                            {current.output.slice(0, visibleLines).map((line, i) => (
                                <motion.div
                                    key={`${activeSet}-${i}`}
                                    initial={{ opacity: 0, x: -5 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className={`${line.includes("SUCCESS")
                                            ? "text-emerald-400"
                                            : line.includes("INFO")
                                                ? "text-text-muted"
                                                : "text-text-secondary"
                                        }`}
                                >
                                    {line}
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
