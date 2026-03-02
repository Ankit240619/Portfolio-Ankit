"use client";

import { motion } from "framer-motion";

const nodes = [
    { id: "source", x: 50, y: 100, label: "S3", type: "source" },
    { id: "kafka", x: 180, y: 55, label: "Kafka", type: "process" },
    { id: "spark", x: 310, y: 100, label: "Spark", type: "process" },
    { id: "airflow", x: 180, y: 155, label: "Airflow", type: "orchestrator" },
    { id: "snowflake", x: 440, y: 55, label: "Snowflake", type: "sink" },
    { id: "dashboard", x: 440, y: 155, label: "Dashboard", type: "sink" },
];

const edges = [
    { from: "source", to: "kafka" },
    { from: "source", to: "airflow" },
    { from: "kafka", to: "spark" },
    { from: "airflow", to: "spark" },
    { from: "spark", to: "snowflake" },
    { from: "spark", to: "dashboard" },
];

function getNode(id: string) {
    return nodes.find((n) => n.id === id)!;
}

const nodeColors: Record<string, { bg: string; border: string; text: string }> = {
    source: { bg: "#3B82F620", border: "#3B82F6", text: "#3B82F6" },
    process: { bg: "#8B5CF620", border: "#8B5CF6", text: "#8B5CF6" },
    orchestrator: { bg: "#14B8A620", border: "#14B8A6", text: "#14B8A6" },
    sink: { bg: "#06B6D420", border: "#06B6D4", text: "#06B6D4" },
};

export function PipelineDiagram() {
    return (
        <div className="relative w-full max-w-[500px] mx-auto">
            <svg viewBox="0 0 500 210" className="w-full h-auto">
                {/* Edges */}
                {edges.map((edge, i) => {
                    const from = getNode(edge.from);
                    const to = getNode(edge.to);
                    return (
                        <g key={`edge-${i}`}>
                            <line
                                x1={from.x}
                                y1={from.y}
                                x2={to.x}
                                y2={to.y}
                                stroke="#1E293B"
                                strokeWidth="1.5"
                            />
                            {/* Animated data particle */}
                            <motion.circle
                                r="3"
                                fill="#8B5CF6"
                                initial={{ opacity: 0 }}
                                animate={{
                                    cx: [from.x, to.x],
                                    cy: [from.y, to.y],
                                    opacity: [0, 1, 1, 0],
                                }}
                                transition={{
                                    duration: 2,
                                    delay: i * 0.6,
                                    repeat: Infinity,
                                    repeatDelay: edges.length * 0.6 - 2 + 1,
                                    ease: "easeInOut",
                                }}
                            />
                        </g>
                    );
                })}

                {/* Nodes */}
                {nodes.map((node, i) => {
                    const color = nodeColors[node.type];
                    return (
                        <motion.g
                            key={node.id}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.15, duration: 0.5 }}
                        >
                            <circle
                                cx={node.x}
                                cy={node.y}
                                r="22"
                                fill={color.bg}
                                stroke={color.border}
                                strokeWidth="1.5"
                            />
                            <text
                                x={node.x}
                                y={node.y + 1}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fill={color.text}
                                fontSize="9"
                                fontFamily="monospace"
                                fontWeight="600"
                            >
                                {node.label}
                            </text>
                        </motion.g>
                    );
                })}
            </svg>
        </div>
    );
}
