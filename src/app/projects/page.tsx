import type { Metadata } from "next";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Featured projects by Ankit Deopurkar — RAG pipelines, multi-agent AI systems, real-time data platforms, and privacy-first applications.",
};

export default function ProjectsPage() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <AnimatedSection>
                    <SectionHeading
                        title="Projects"
                        subtitle="Systems I've designed, built, and shipped."
                    />
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <AnimatedSection key={project.slug} delay={index * 0.1}>
                            <ProjectCard project={project} index={index} />
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
