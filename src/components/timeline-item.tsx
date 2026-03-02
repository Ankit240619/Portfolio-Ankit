"use client";

import { useState } from "react";
import { Experience } from "@/data/experience";

interface TimelineItemProps {
    experience: Experience;
    index: number;
}

export function TimelineItem({ experience, index }: TimelineItemProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="relative pl-8 pb-12 last:pb-0 group">
            {/* Timeline line */}
            <div className="absolute left-[7px] top-3 bottom-0 w-[2px] bg-border group-last:hidden" />

            {/* Timeline dot */}
            <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-surface border-2 border-accent-blue group-hover:border-accent-purple transition-colors duration-300">
                <div className="absolute inset-1 rounded-full bg-accent-blue group-hover:bg-accent-purple transition-colors duration-300" />
            </div>

            {/* Content */}
            <div className="bg-surface rounded-2xl border border-border p-6 hover:border-border-light transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <div>
                        <h3 className="text-lg font-semibold text-text-primary">
                            {experience.role}
                        </h3>
                        <p className="text-accent-blue font-medium">{experience.company}</p>
                    </div>
                    <div className="sm:text-right mt-1 sm:mt-0">
                        <p className="text-sm text-text-muted">{experience.period}</p>
                        <p className="text-sm text-text-muted">{experience.location}</p>
                    </div>
                </div>

                {/* Show first item always, rest on expand */}
                <ul className="space-y-2 mb-3">
                    {(isExpanded
                        ? experience.description
                        : experience.description.slice(0, 2)
                    ).map((item, i) => (
                        <li
                            key={i}
                            className="text-sm text-text-secondary leading-relaxed flex items-start"
                        >
                            <span className="text-accent-teal mr-2 mt-1 flex-shrink-0">
                                ▹
                            </span>
                            {item}
                        </li>
                    ))}
                </ul>

                {experience.description.length > 2 && (
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-xs text-accent-blue hover:text-accent-purple transition-colors duration-200 font-medium"
                    >
                        {isExpanded ? "Show less" : `Show ${experience.description.length - 2} more`}
                    </button>
                )}

                {/* Tech highlights */}
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                    {experience.techHighlights.map((tech) => (
                        <span
                            key={tech}
                            className="text-xs text-text-muted bg-surface-light px-2.5 py-1 rounded-lg font-mono"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
