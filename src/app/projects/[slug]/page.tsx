import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimatedSection } from "@/components/animated-section";
import { projects } from "@/data/projects";

interface Props {
    params: { slug: string };
}

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export function generateMetadata({ params }: Props): Metadata {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) return {};

    return {
        title: project.title,
        description: project.tagline,
        openGraph: {
            title: `${project.title} | Ankit Deopurkar`,
            description: project.tagline,
        },
    };
}

export default function ProjectDetailPage({ params }: Props) {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) notFound();

    return (
        <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
                {/* Breadcrumb */}
                <AnimatedSection>
                    <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
                        <Link
                            href="/projects"
                            className="hover:text-text-secondary transition-colors"
                        >
                            Projects
                        </Link>
                        <span>/</span>
                        <span className="text-text-secondary">{project.title}</span>
                    </nav>
                </AnimatedSection>

                {/* Header */}
                <AnimatedSection delay={0.05}>
                    <span className="inline-block text-xs font-medium text-accent-teal bg-accent-teal/10 px-3 py-1 rounded-full mb-4">
                        {project.category}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
                        {project.title}
                    </h1>
                    <p className="text-lg text-text-secondary leading-relaxed mb-6">
                        {project.tagline}
                    </p>
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-accent-blue hover:text-accent-purple transition-colors duration-200"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        View on GitHub
                    </a>
                </AnimatedSection>

                <div className="mt-12 space-y-12">
                    {/* Problem */}
                    <AnimatedSection delay={0.1}>
                        <div className="bg-surface rounded-2xl border border-border p-8">
                            <h2 className="text-sm font-semibold text-accent-blue uppercase tracking-wider mb-4">
                                Problem
                            </h2>
                            <p className="text-text-secondary leading-relaxed">
                                {project.problem}
                            </p>
                        </div>
                    </AnimatedSection>

                    {/* Architecture */}
                    <AnimatedSection delay={0.15}>
                        <div className="bg-surface rounded-2xl border border-border p-8">
                            <h2 className="text-sm font-semibold text-accent-purple uppercase tracking-wider mb-4">
                                Architecture
                            </h2>
                            <p className="text-text-secondary leading-relaxed">
                                {project.architecture}
                            </p>
                        </div>
                    </AnimatedSection>

                    {/* Tech stack */}
                    <AnimatedSection delay={0.2}>
                        <div>
                            <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">
                                Tech Stack
                            </h2>
                            <div className="flex flex-wrap gap-3">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-sm text-text-secondary bg-surface border border-border px-4 py-2 rounded-xl font-mono hover:border-border-light transition-colors duration-200"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Engineering Decisions */}
                    <AnimatedSection delay={0.25}>
                        <div className="bg-surface rounded-2xl border border-border p-8">
                            <h2 className="text-sm font-semibold text-accent-teal uppercase tracking-wider mb-4">
                                Engineering Decisions
                            </h2>
                            <ul className="space-y-3">
                                {project.decisions.map((decision, i) => (
                                    <li
                                        key={i}
                                        className="text-text-secondary leading-relaxed flex items-start"
                                    >
                                        <span className="text-accent-teal mr-3 mt-0.5 flex-shrink-0 font-mono text-xs">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        {decision}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </AnimatedSection>

                    {/* Highlights */}
                    <AnimatedSection delay={0.3}>
                        <div>
                            <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">
                                Key Highlights
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {project.highlights.map((highlight, i) => (
                                    <div
                                        key={i}
                                        className="bg-surface rounded-xl border border-border p-4 flex items-center gap-3"
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-gradient-subtle flex items-center justify-center flex-shrink-0">
                                            <span className="text-accent-blue text-xs font-mono font-bold">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                        </div>
                                        <p className="text-sm text-text-secondary">{highlight}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </AnimatedSection>
                </div>

                {/* Back link */}
                <AnimatedSection delay={0.35}>
                    <div className="mt-16 pt-8 border-t border-border">
                        <Link
                            href="/projects"
                            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors duration-200"
                        >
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
                                    d="M7 16l-4-4m0 0l4-4m-4 4h18"
                                />
                            </svg>
                            Back to all projects
                        </Link>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}
