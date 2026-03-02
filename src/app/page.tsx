"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animated-section";
import { ConstellationBackground } from "@/components/constellation-bg";
import { TerminalAnimation } from "@/components/terminal-animation";
import { PipelineDiagram } from "@/components/pipeline-diagram";
import { BentoStats } from "@/components/bento-stats";
import { TechMarquee } from "@/components/tech-marquee";

export default function HomePage() {
    return (
        <>
            {/* ─── HERO ─── */}
            <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden">
                <ConstellationBackground />

                {/* Gradient orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-blue/10 rounded-full blur-[120px]" />

                <div className="relative z-10 max-w-5xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Status badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface/50 border border-border mb-8 backdrop-blur-sm">
                            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                            <span className="text-sm text-text-secondary">
                                Open to opportunities
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-text-primary leading-tight mb-6">
                            I build data systems
                            <br />
                            <span className="gradient-text">that scale.</span>
                        </h1>

                        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
                            Data Engineer specializing in real-time pipelines,
                            distributed processing, and AI-powered platforms. I turn
                            complex data challenges into production-grade systems.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                href="/projects"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-accent text-white font-medium rounded-xl hover:shadow-lg hover:shadow-accent-purple/25 transition-all duration-300"
                            >
                                View Projects
                                <span>→</span>
                            </Link>
                            <a
                                href="/resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-surface border border-border rounded-xl text-text-primary hover:border-border-light transition-all duration-300"
                            >
                                Resume
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                            </a>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-surface border border-border rounded-xl text-text-primary hover:border-border-light transition-all duration-300"
                            >
                                Get in Touch
                            </Link>
                        </div>

                        {/* Social links */}
                        <div className="flex justify-center gap-4 mt-8">
                            <a
                                href="https://github.com/Ankit240619"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-text-muted hover:text-text-primary transition-colors duration-200"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                            </a>
                            <a
                                href="https://linkedin.com/in/ankit-deopurkar"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-text-muted hover:text-text-primary transition-colors duration-200"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                        </div>
                    </motion.div>

                    {/* Scroll indicator */}
                    <motion.div
                        className="absolute bottom-8 left-1/2 -translate-x-1/2"
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <svg
                            className="w-5 h-5 text-text-muted"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                        </svg>
                    </motion.div>
                </div>
            </section>

            {/* ─── TECH MARQUEE ─── */}
            <section className="py-4 border-y border-border/50">
                <TechMarquee />
            </section>

            {/* ─── PIPELINE + TERMINAL SPLIT ─── */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <AnimatedSection>
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                                What I Work With
                                <span className="gradient-text">.</span>
                            </h2>
                            <p className="text-text-secondary max-w-xl mx-auto">
                                Building production data infrastructure — from ingestion
                                to observability.
                            </p>
                        </div>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* Pipeline Diagram */}
                        <AnimatedSection delay={0.1}>
                            <div className="bg-surface/50 rounded-2xl border border-border p-6 backdrop-blur-sm">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-2 h-2 rounded-full bg-accent-teal animate-pulse" />
                                    <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                                        Live Pipeline Architecture
                                    </span>
                                </div>
                                <PipelineDiagram />
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {["Streaming", "Batch ETL", "Orchestration", "Warehousing"].map(
                                        (tag) => (
                                            <span
                                                key={tag}
                                                className="text-xs px-2.5 py-1 rounded-md bg-background border border-border text-text-muted font-mono"
                                            >
                                                {tag}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Terminal */}
                        <AnimatedSection delay={0.2}>
                            <TerminalAnimation />
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* ─── IMPACT METRICS ─── */}
            <section className="py-24 px-6 bg-surface/30">
                <div className="max-w-5xl mx-auto">
                    <AnimatedSection>
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                                Impact by Numbers
                                <span className="gradient-text">.</span>
                            </h2>
                            <p className="text-text-secondary max-w-xl mx-auto">
                                Measurable results from production systems I&apos;ve built
                                and optimized.
                            </p>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay={0.1}>
                        <BentoStats />
                    </AnimatedSection>
                </div>
            </section>

            {/* ─── CTA ─── */}
            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <AnimatedSection>
                        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                            Let&apos;s Build Something
                            <span className="gradient-text"> Together.</span>
                        </h2>
                        <p className="text-text-secondary mb-8 max-w-lg mx-auto">
                            Looking for a Data Engineer or SRE who can architect reliable
                            systems at scale? I&apos;d love to connect.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-accent text-white font-medium rounded-xl hover:shadow-lg hover:shadow-accent-purple/25 transition-all duration-300"
                            >
                                Get in Touch
                                <span>→</span>
                            </Link>
                            <Link
                                href="/experience"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-surface border border-border rounded-xl text-text-primary hover:border-border-light transition-all duration-300"
                            >
                                View Experience
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </>
    );
}
