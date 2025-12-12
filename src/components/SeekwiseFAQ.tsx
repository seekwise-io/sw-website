import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface FAQItem {
    question: string;
    answer: string;
}

const SeekwiseFAQ = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());

    const faqs: FAQItem[] = [
        // {
        //     question: "How do I get started?",
        //     answer: "Select a plan and sign up for an account. The free plan includes all features for you to try out. Simply upload some documents or integrate Google Workspace at the click of a button. Then you can start chatting about your documents or get started drafting/editing documents immediately in the chat interface."
        // },
        {
            question: "What is RAG and how does Seekwise use it?",
            answer: "RAG (Retrieval-Augmented Generation) is a technology that combines the power of large language models with your own documents and data. Seekwise uses RAG to provide accurate, context-aware responses by retrieving relevant information from your documents before generating answers. This ensures the AI has access to your specific knowledge base, making responses more accurate and relevant to your business."
        },
        {
            question: "What file types and integrations are supported?",
            answer: "Seekwise supports a wide range of file types including PDFs, Word documents, Excel spreadsheets, PowerPoint presentations and text files. We are currently integrated with Google Workspace (Google Drive) and can work on your Docs, Sheets and Slides. Our Enterprise plan also supports custom integrations tailored to your specific needs."
        },
        {
            question: "Is my data secure and private?",
            answer: "Yes, security is our top priority. All data is encrypted in transit and at rest. We follow industry-standard security practices and have strict access controls. Your documents and conversations are private to your organization, and we never use your data to train our models."
        },
        {
            question: "Is my data used to train AI models?",
            answer: "No, we do not use you data to train any AI models."
        },
        {
            question: "What LLMs do you use?",
            answer: "We currently integrate with Google's Gemini LLMs."
        },
        {
            question: "How does Seekwise compare to ChatGPT or other AI tools?",
            answer: "While ChatGPT and similar tools are great for general conversations, Seekwise is specifically built for enterprise use. We offer features like enterprise RAG systems, 24/7 background agents, parallel conversations, scheduled tasks, and shared document workspaces that aren't available in consumer AI tools. We're designed to be a complete AI operations platform, not just a chat interface."
        },
        // {
        //     question: "What's included in the free plan?",
        //     answer: "The free plan includes access to all features: LLM chat interface, RAG system, document uploads, web search integration and more. It's perfect for individuals and small teams who want to try Seekwise and see how it can help their workflow."
        // },
        // {
        //     question: "What are the different limits in the plans?",
        //     answer: "Each plan has three main limits: processing pages, file storage, and deep conversations. Processing pages refers to the number of document pages that can be processed per month when files are uploaded or updated. File storage is the total number of files you can upload and store in your account. Deep conversations are multi-turn interactions that include asking questions about your documents, generating reports, and general chat conversations."
        // },
        // {
        //     question: "How quickly can I get started?",
        //     answer: "You can get started in minutes! Simply sign up for a free account, upload your documents, and start asking questions. There's no complex setup or configuration required. Our AI will automatically index your documents and be ready to help. For Enterprise customers, we offer custom onboarding and training to ensure a smooth integration."
        // },
        {
            question: "Do I need technical knowledge to use Seekwise?",
            answer: "Not at all! Seekwise is designed to be intuitive and user-friendly. You can interact with it using natural language - just ask questions or give instructions as you would to a colleague. No coding or technical expertise is required."
        },
        // {
        //     question: "Can I cancel or change my plan anytime?",
        //     answer: "Yes, you have complete flexibility. You can upgrade, downgrade, or cancel your subscription at any time. Changes take effect at the end of your current billing period. There are no long-term contracts or cancellation fees."
        // }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("animate-fade-in");
                        // Mark card as visible once animation completes
                        const cardIndex = parseInt(entry.target.getAttribute('data-card-index') || '-1');
                        if (cardIndex >= 0) {
                            setTimeout(() => {
                                setVisibleCards(prev => new Set([...prev, cardIndex]));
                            }, 600); // After animation completes
                        }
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

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-12 sm:py-16 md:py-20 bg-white relative" id="faq" ref={sectionRef}>
            <div className="section-container">
                <div className="text-center mb-10 sm:mb-16 opacity-0 fade-in-stagger">
                    <div className="pulse-chip mx-auto mb-3 sm:mb-4">
                        <span>FAQ</span>
                    </div>
                    <h2 className="section-title mb-3 sm:mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="section-subtitle mx-auto">
                        Everything you need to know about Seekwise
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            data-card-index={index}
                            className={cn(
                                "bg-white border border-gray-200 rounded-xl transition-shadow duration-300 fade-in-stagger",
                                visibleCards.has(index) ? "opacity-100" : "opacity-0",
                                openIndex === index ? "shadow-lg border-pulse-300" : "hover:shadow-md"
                            )}
                            style={{ animationDelay: `${0.05 * index}s` }}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full px-6 py-4 sm:px-8 sm:py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                                aria-expanded={openIndex === index}
                            >
                                <span className="font-semibold text-gray-900 text-base sm:text-lg pr-4">
                                    {faq.question}
                                </span>
                                <svg
                                    className={cn(
                                        "w-5 h-5 text-pulse-500 flex-shrink-0 transition-transform duration-300",
                                        openIndex === index ? "transform rotate-180" : ""
                                    )}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>
                            <div
                                className={cn(
                                    "overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
                                    openIndex === index ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                                )}
                            >
                                <div className="px-6 pb-4 sm:px-8 sm:pb-5 text-gray-600 leading-relaxed">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12 opacity-0 fade-in-stagger">
                    <p className="text-gray-600 mb-4">
                        Still have questions? We're here to help.
                    </p>
                    <a
                        href="mailto:hello@seekwise.io"
                        className="text-pulse-500 hover:text-pulse-600 font-semibold transition-colors"
                    >
                        Contact Support →
                    </a>
                </div>
            </div>
        </section>
    );
};

export default SeekwiseFAQ;

