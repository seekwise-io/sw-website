
import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface StepCardProps {
  number: string;
  title: string;
  description: string;
  isActive: boolean;
  onClick: () => void;
}

const StepCard = ({ number, title, description, isActive, onClick }: StepCardProps) => {
  return (
    <div 
      className={cn(
        "rounded-xl p-6 cursor-pointer transition-all duration-500 border",
        isActive 
          ? "bg-white shadow-elegant border-pulse-200" 
          : "bg-white/50 hover:bg-white/80 border-transparent"
      )}
      onClick={onClick}
    >
      <div className="flex items-start">
        <div className={cn(
          "flex items-center justify-center rounded-full w-10 h-10 mr-4 flex-shrink-0 transition-colors duration-300",
          isActive ? "bg-pulse-500 text-white" : "bg-gray-100 text-gray-500"
        )}>
          {number}
        </div>
        <div>
          <h3 className={cn(
            "text-lg font-semibold mb-2 transition-colors duration-300",
            isActive ? "text-pulse-600" : "text-gray-800"
          )}>
            {title}
          </h3>
          <p className="text-gray-600 text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};

const HowItWorks = () => {
  const [activeStep, setActiveStep] = React.useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const industriesData = [
    {
      number: "01",
      title: "Core Solutions",
      description: "Automate administrative tasks, streamline workflows, and improve operational efficiency across departments.",
      useCases: [
        "Automated email drafting",
        "Document retrieval and understanding",
        "Automated document drafting (text, spreadsheets, presentations)",
      ]
    },
    {
      number: "02",
      title: "Finance",
      description: "Streamline financial operations with AI-powered analysis, reporting, and compliance automation.",
      useCases: [
        "Automated financial research and analysis",
        "Automated financial models and projections",
        "Automated financial report generation and analysis"
      ]
    },
    {
      number: "03",
      title: "Marketing",
      description: "Enhance marketing strategies with intelligent content creation, content search, and audience insights.",
      useCases: [
        "AI-generated marketing content and copywriting",
        "Campaign performance analysis and optimization",
        "Customer segmentation and targeting insights",
      ]
    }
  ];

  useEffect(() => {
    // Auto-cycle through industries
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % industriesData.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [industriesData.length]);
  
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
    
    const elements = document.querySelectorAll(".fade-in-stagger");
    elements.forEach((el, index) => {
      (el as HTMLElement).style.animationDelay = `${0.1 * (index + 1)}s`;
      observer.observe(el);
    });
    
    return () => {
      elements.forEach((el) => {
        observer.unobserve(el);
      });
    };
  }, []);
  
  return (
    <section className="py-20 bg-white relative" id="how-it-works" ref={sectionRef}>
      {/* Background decorative elements */}
      <div className="absolute -top-20 right-0 w-72 h-72 bg-pulse-50 rounded-full opacity-60 blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-10 w-64 h-64 bg-gray-50 rounded-full opacity-70 blur-3xl -z-10"></div>
      
      <div className="section-container">
        <div className="text-center mb-16 opacity-0 fade-in-stagger">
          <div className="pulse-chip mx-auto mb-4">
            <span>Solutions</span>
          </div>
          <h2 className="section-title mb-4">How Seekwise Works Across Industries</h2>
          <p className="section-subtitle mx-auto">
            Discover how our enterprise LLM service transforms operations in key industries.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left side cards - hidden on small screens */}
          <div className="hidden lg:block space-y-4 order-2 lg:order-1 opacity-0 fade-in-stagger">
            {industriesData.map((industry, index) => (
              <StepCard
                key={industry.number}
                number={industry.number}
                title={industry.title}
                description={industry.description}
                isActive={activeStep === index}
                onClick={() => setActiveStep(index)}
              />
            ))}
          </div>
          
          {/* Right side cards - show all on small screens, transition on large screens */}
          <div className="order-1 lg:order-2 opacity-0 fade-in-stagger">
            {/* Small screens: show all cards stacked */}
            <div className="lg:hidden space-y-6">
              {industriesData.map((industry, index) => (
                <div key={index} className="bg-white rounded-3xl p-8 shadow-elegant">
                  <div className="mb-6">
                    <span className="text-pulse-500 font-semibold text-sm mb-2 block">{industry.number}</span>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{industry.title}</h3>
                    <p className="text-gray-600">{industry.description}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Use Cases:</h4>
                    {industry.useCases.map((useCase, useCaseIndex) => (
                      <div key={useCaseIndex} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-pulse-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-4 h-4 text-pulse-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <p className="text-gray-700 flex-1">{useCase}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Large screens: transition between cards */}
            <div className="hidden lg:block relative rounded-3xl overflow-hidden shadow-elegant min-h-[500px]">
              {industriesData.map((industry, index) => (
                <div
                  key={index}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-1000",
                    activeStep === index ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"
                  )}
                >
                  <div className="bg-white rounded-3xl p-8 h-full flex flex-col">
                    <div className="mb-6">
                      <span className="text-pulse-500 font-semibold text-sm mb-2 block">{industry.number}</span>
                      <h3 className="text-3xl font-bold text-gray-900 mb-2">{industry.title}</h3>
                      <p className="text-gray-600">{industry.description}</p>
                    </div>
                    
                    <div className="space-y-4 flex-1">
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Use Cases:</h4>
                      {industry.useCases.map((useCase, useCaseIndex) => (
                        <div key={useCaseIndex} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-pulse-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <svg className="w-4 h-4 text-pulse-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <p className="text-gray-700 flex-1">{useCase}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
