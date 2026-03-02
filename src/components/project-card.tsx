import Link from "next/link";
import { Project } from "@/data/projects";

interface ProjectCardProps {
    project: Project;
    index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <Link href={`/projects/${project.slug}`}>
            <div className="group relative bg-surface rounded-2xl border border-border p-6 h-full transition-all duration-300 hover:border-border-light hover:shadow-lg hover:shadow-accent-purple/5 hover:-translate-y-1">
                {/* Gradient glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-subtle opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                    {/* Category badge */}
                    <span className="inline-block text-xs font-medium text-accent-teal bg-accent-teal/10 px-3 py-1 rounded-full mb-4">
                        {project.category}
                    </span>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-accent-blue transition-colors duration-200">
                        {project.title}
                    </h3>

                    {/* Tagline */}
                    <p className="text-text-secondary text-sm leading-relaxed mb-4">
                        {project.tagline}
                    </p>

                    {/* Tech stack pills */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.techStack.slice(0, 4).map((tech) => (
                            <span
                                key={tech}
                                className="text-xs text-text-muted bg-surface-light px-2.5 py-1 rounded-lg font-mono"
                            >
                                {tech}
                            </span>
                        ))}
                        {project.techStack.length > 4 && (
                            <span className="text-xs text-text-muted bg-surface-light px-2.5 py-1 rounded-lg font-mono">
                                +{project.techStack.length - 4}
                            </span>
                        )}
                    </div>

                    {/* Arrow indicator */}
                    <div className="flex items-center text-text-muted group-hover:text-accent-blue transition-colors duration-200">
                        <span className="text-sm font-medium">View Details</span>
                        <svg
                            className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-200"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </Link>
    );
}
