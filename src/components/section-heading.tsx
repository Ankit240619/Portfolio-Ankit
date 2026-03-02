interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    align?: "left" | "center";
}

export function SectionHeading({
    title,
    subtitle,
    align = "left",
}: SectionHeadingProps) {
    const alignClass = align === "center" ? "text-center" : "text-left";

    return (
        <div className={`mb-12 ${alignClass}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
                {title}
                <span className="gradient-text">.</span>
            </h2>
            {subtitle && (
                <p className="text-text-secondary text-lg max-w-2xl leading-relaxed">
                    {subtitle}
                </p>
            )}
            <div className="mt-4 h-[2px] w-16 bg-gradient-accent rounded-full" />
        </div>
    );
}
