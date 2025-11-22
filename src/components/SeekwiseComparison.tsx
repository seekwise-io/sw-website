import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface ComparisonFeature {
    feature: string;
    seekwise: boolean | string;
    competitor1: boolean | string;
    competitor2: boolean | string;
    competitor3?: boolean | string;
}

const ComparisonTable = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    const features: ComparisonFeature[] = [
        {
            feature: "Latest LLM Technology",
            seekwise: true,
            competitor1: true, // ChatGPT uses GPT-4/GPT-4o
            competitor2: true, // Gemini uses latest Gemini models
            competitor3: true, // Claude uses Claude 3.5/3.7
        },
        {
            feature: "Deep Research and Analysis",
            seekwise: true,
            competitor1: true, // ChatGPT can do research with web browsing
            competitor2: true, // Gemini has strong research capabilities
            competitor3: true, // Claude excels at analysis
        },
        {
            feature: "Web Search & Integrations",
            seekwise: true,
            competitor1: true, // ChatGPT has web browsing and plugins
            competitor2: true, // Gemini has Google Search integration
            competitor3: true, 
        },
        {
            feature: "Chat History",
            seekwise: true,
            competitor1: true, // ChatGPT saves chat history
            competitor2: true, // Gemini saves conversation history
            competitor3: true, // Claude saves chat history
        },
        {
            feature: "Enterprise RAG System",
            seekwise: true,
            competitor1: false, // ChatGPT Enterprise has file uploads but not true RAG
            competitor2: false, // Gemini has document analysis but not enterprise RAG
            competitor3: false, // Claude has file uploads but not enterprise RAG system
        },
        {
            feature: "24/7 Background AI Agents",
            seekwise: true,
            competitor1: false, // ChatGPT is conversational, not background agents
            competitor2: false, // Gemini is conversational, not background agents
            competitor3: false, // Claude is conversational, not background agents
        },
        {
            feature: "Parallel Conversations",
            seekwise: true,
            competitor1: false, // ChatGPT handles one conversation per session
            competitor2: false, // Gemini handles one conversation per session
            competitor3: false, // Claude handles one conversation per session
        },
        {
            feature: "Scheduled Tasks",
            seekwise: true,
            competitor1: false, // ChatGPT doesn't schedule tasks
            competitor2: false, // Gemini doesn't schedule tasks
            competitor3: false, // Claude doesn't schedule tasks
        },
        {
            feature: "Shared Document Workspace",
            seekwise: true,
            competitor1: false, // ChatGPT doesn't have shared workspace
            competitor2: false, // Gemini doesn't have shared workspace
            competitor3: false, // Claude doesn't have shared workspace
        },
    ];

    const renderValue = (value: boolean | string) => {
        if (typeof value === "boolean") {
            return value ? (
                <svg className="w-5 h-5 text-green-600 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            ) : (
                <svg className="w-5 h-5 text-gray-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            );
        }
        return <span className="text-sm text-gray-700">{value}</span>;
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("animate-fade-in");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        // Observe all elements with fade-in-stagger class within this section
        if (sectionRef.current) {
            const elements = sectionRef.current.querySelectorAll(".fade-in-stagger");
            elements.forEach((el) => {
                observer.observe(el);
            });

            return () => {
                elements.forEach((el) => {
                    observer.unobserve(el);
                });
            };
        }
    }, []);

    return (
        <section className="py-12 sm:py-16 md:py-20 bg-white relative" id="comparison" ref={sectionRef}>
            <div className="section-container">
                <div className="text-center mb-10 sm:mb-16 opacity-0 fade-in-stagger">
                    <div className="pulse-chip mx-auto mb-3 sm:mb-4">
                        <span>Comparison</span>
                    </div>
                    <h2 className="section-title mb-3 sm:mb-4">
                        We are the GPT upgrade to truely <br/> drive your business forward
                    </h2>
                    <p className="section-subtitle mx-auto">
                        Compare features and capabilities across leading enterprise AI platforms.
                    </p>
                </div>

                {/* Table with horizontal scroll and sticky columns */}
                <div className="overflow-x-auto opacity-0 fade-in-stagger" style={{ WebkitOverflowScrolling: 'touch' }}>
                    <div className="inline-block min-w-full">
                        <table className="w-full border-collapse" style={{ minWidth: '600px' }}>
                            <thead>
                                <tr className="border-b-2 border-gray-200">
                                    <th className="text-left py-4 px-4 sm:px-6 font-semibold text-gray-900 sticky left-0 z-20 bg-white" style={{ width: '200px', minWidth: '200px' }}>Feature</th>
                                    <th className="text-center py-4 px-4 sm:px-6 font-semibold text-pulse-600 bg-pulse-50 sticky z-20" style={{ left: '200px', width: '120px', minWidth: '120px' }}>Seekwise</th>
                                    <th className="text-center py-4 px-4 sm:px-6 font-semibold text-gray-700" style={{ width: '140px', minWidth: '140px' }}>ChatGPT</th>
                                    <th className="text-center py-4 px-4 sm:px-6 font-semibold text-gray-700" style={{ width: '140px', minWidth: '140px' }}>Google Gemini</th>
                                    <th className="text-center py-4 px-4 sm:px-6 font-semibold text-gray-700" style={{ width: '140px', minWidth: '140px' }}>Claude</th>
                                </tr>
                            </thead>
                            <tbody>
                                {features.map((item, index) => (
                                    <tr
                                        key={index}
                                        className={cn(
                                            "border-b border-gray-100 transition-colors",
                                            "hover:bg-gray-50"
                                        )}
                                    >
                                        <td className="py-4 px-4 sm:px-6 font-medium text-gray-900 sticky left-0 z-10 bg-white" style={{ width: '200px', minWidth: '200px' }}>{item.feature}</td>
                                        <td className="py-4 px-4 sm:px-6 text-center bg-pulse-50 sticky z-10" style={{ left: '200px', width: '120px', minWidth: '120px' }}>{renderValue(item.seekwise)}</td>
                                        <td className="py-4 px-4 sm:px-6 text-center" style={{ width: '140px', minWidth: '140px' }}>{renderValue(item.competitor1)}</td>
                                        <td className="py-4 px-4 sm:px-6 text-center" style={{ width: '140px', minWidth: '140px' }}>{renderValue(item.competitor2)}</td>
                                        <td className="py-4 px-4 sm:px-6 text-center" style={{ width: '140px', minWidth: '140px' }}>{renderValue(item.competitor3 ?? false)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ComparisonTable;

