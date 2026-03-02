import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
    title: {
        default: "Ankit Deopurkar — Data Engineer & AI Systems Architect",
        template: "%s | Ankit Deopurkar",
    },
    description:
        "Data Engineer with 4+ years of experience building real-time and batch pipelines in insurance and risk analytics. Skilled in Python, SQL, Kafka, Spark, Snowflake, and Airflow.",
    keywords: [
        "Data Engineer",
        "Software Engineer",
        "AI Systems",
        "Apache Spark",
        "Kafka",
        "AWS",
        "RAG",
        "LLM",
        "Portfolio",
    ],
    authors: [{ name: "Ankit Deopurkar" }],
    openGraph: {
        title: "Ankit Deopurkar — Data Engineer & AI Systems Architect",
        description:
            "Data Engineer building real-time and batch pipelines in insurance and risk analytics.",
        url: "https://ankitdeopurkar.dev",
        siteName: "Ankit Deopurkar",
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Ankit Deopurkar — Data Engineer & AI Systems Architect",
        description:
            "Data Engineer building real-time and batch pipelines in insurance and risk analytics.",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="bg-background text-text-primary min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1 pt-16">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
