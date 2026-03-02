"use client";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { TimelineItem } from "@/components/timeline-item";
import { experiences } from "@/data/experience";

export default function ExperiencePage() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-3xl mx-auto">
                <AnimatedSection>
                    <SectionHeading
                        title="Experience"
                        subtitle="Where I've built, optimized, and shipped."
                    />
                </AnimatedSection>

                {/* Education */}
                <AnimatedSection delay={0.1}>
                    <div className="mb-16 bg-surface rounded-2xl border border-border p-6">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-accent-purple/10 flex items-center justify-center flex-shrink-0">
                                <svg
                                    className="w-5 h-5 text-accent-purple"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"
                                    />
                                </svg>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-text-primary">
                                        Master of Science in Information Systems
                                    </h3>
                                    <p className="text-accent-blue font-medium">
                                        Northeastern University
                                    </p>
                                    <p className="text-sm text-text-muted">
                                        Boston, MA · Expected Aug 2026
                                    </p>
                                </div>
                                <div className="pt-3 border-t border-border">
                                    <h3 className="text-lg font-semibold text-text-primary">
                                        Bachelor of Engineering in Electronics Engineering
                                    </h3>
                                    <p className="text-accent-blue font-medium">
                                        University of Mumbai
                                    </p>
                                    <p className="text-sm text-text-muted">
                                        Mumbai, India · Aug 2017 – Jun 2021
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>

                {/* Timeline */}
                <div className="mt-8">
                    {experiences.map((experience, index) => (
                        <AnimatedSection key={experience.company} delay={0.15 + index * 0.1}>
                            <TimelineItem experience={experience} index={index} />
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
