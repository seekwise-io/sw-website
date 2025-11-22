
import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import LottieAnimation from "./LottieAnimation";
import { useForm, ValidationError } from "@formspree/react";

const samplePrompts = [
  { text: "Hi, how can I help you?", type: 'ai' as const },
  { text: "How do I update my account information?", type: 'user' as const },
  { text: "What are the latest sales trends?", type: 'user' as const },
  { text: "Can you analyze the Q4 financial data?", type: 'user' as const },
  { text: "Show me the revenue breakdown by region", type: 'user' as const },
  { text: "Generate a report for last month", type: 'user' as const },
];

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lottieData, setLottieData] = useState<any>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [state, handleSubmit] = useForm("mldadley");
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [animatedPrompts, setAnimatedPrompts] = useState<Array<{ id: number; text: string; type: 'ai' | 'user'; persistent?: boolean }>>([]);

  useEffect(() => {
    // Check if mobile on mount and when window resizes
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    fetch('/loop-header.lottie')
      .then(response => response.json())
      .then(data => setLottieData(data))
      .catch(error => console.error("Error loading Lottie animation:", error));
  }, []);


  useEffect(() => {
    // Skip parallax on mobile
    if (isMobile) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const elements = document.querySelectorAll('.parallax');
      elements.forEach(el => {
        const element = el as HTMLElement;
        const speed = parseFloat(element.dataset.speed || '0.1');
        const yPos = -scrollY * speed;
        element.style.setProperty('--parallax-y', `${yPos}px`);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  // Initialize first prompt
  useEffect(() => {
    if (animatedPrompts.length === 0) {
      const firstPrompt = samplePrompts[0];
      setAnimatedPrompts([{
        id: Date.now(),
        text: firstPrompt.text,
        type: firstPrompt.type,
        persistent: true // This prompt should never fade out
      }]);
      setCurrentPromptIndex(1);
    }
  }, [animatedPrompts.length]);

  // Animate prompts cycling (skip first prompt - "Hi, how can I help you?")
  useEffect(() => {

    // Start first animated prompt after 1 second
    const initialTimeout = setTimeout(() => {
      setCurrentPromptIndex((prev) => {
        const availablePrompts = samplePrompts.slice(1);
        const nextIndex = (prev - 1) % availablePrompts.length;
        const prompt = availablePrompts[nextIndex];
        
        const newPrompt = {
          id: Date.now(),
          text: prompt.text,
          type: prompt.type
        };
        
        setAnimatedPrompts((prev) => {
          const persistentPrompts = prev.filter(p => p.persistent);
          const regularPrompts = prev.filter(p => !p.persistent);
          const updatedRegular = [...regularPrompts, newPrompt].slice(-3);
          return [...persistentPrompts, ...updatedRegular];
        });
        
        return prev + 1;
      });
    }, 1000); // Start after 1 second

    // Then continue cycling every 1.5 seconds
    const interval = setInterval(() => {
      setCurrentPromptIndex((prev) => {
        // Skip index 0, cycle through prompts 1-5
        const availablePrompts = samplePrompts.slice(1); // Skip first prompt
        const nextIndex = (prev - 1) % availablePrompts.length; // Adjust for skipped index
        const prompt = availablePrompts[nextIndex];
        
        // Add new prompt with unique ID
        const newPrompt = {
          id: Date.now(),
          text: prompt.text,
          type: prompt.type
        };
        
        setAnimatedPrompts((prev) => {
          // Separate persistent prompts from regular ones
          const persistentPrompts = prev.filter(p => p.persistent);
          const regularPrompts = prev.filter(p => !p.persistent);
          
          // Add new prompt and keep only last 3 regular prompts (plus persistent ones)
          const updatedRegular = [...regularPrompts, newPrompt].slice(-3);
          
          return [...persistentPrompts, ...updatedRegular];
        });
        
        return prev + 1; // Increment index
      });
    }, 1500); // New prompt every 1.5 seconds (faster)

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);


  return (
    <section
      className="overflow-hidden relative bg-white"
      id="hero"
      style={{
        padding: isMobile ? '100px 12px 40px' : '120px 20px 60px'
      }}
    >
      {/* Blue gradient blob background with white patches */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 100% 80% at 50% 20%, 
              rgba(255, 255, 255, 0.8) 0%, 
              rgba(255, 255, 255, 0.4) 40%, 
              transparent 70%
            ),
            radial-gradient(ellipse 80% 60% at 30% 40%, 
              rgba(28, 204, 228, 0.12) 0%, 
              rgba(23, 163, 182, 0.1) 30%, 
              transparent 60%
            ),
            radial-gradient(ellipse 60% 50% at 70% 60%, 
              rgba(28, 204, 228, 0.1) 0%, 
              rgba(23, 163, 182, 0.08) 50%, 
              transparent 80%
            ),
            radial-gradient(ellipse 90% 70% at 20% 80%, 
              rgba(255, 255, 255, 0.6) 0%, 
              rgba(255, 255, 255, 0.3) 50%, 
              transparent 100%
            )
          `
        }}
      ></div>
      <div 
        className="absolute -top-[10%] -right-[5%] w-1/2 h-[70%] blur-3xl rounded-full z-0"
        style={{
          background: 'radial-gradient(circle, rgba(28, 204, 228, 0.15) 0%, rgba(23, 163, 182, 0.1) 50%, transparent 100%)'
        }}
      ></div>
      <div 
        className="absolute bottom-0 left-1/4 w-64 h-64 blur-3xl rounded-full z-0"
        style={{
          background: 'radial-gradient(circle, rgba(28, 204, 228, 0.12) 0%, rgba(18, 122, 136, 0.08) 50%, transparent 100%)'
        }}
      ></div>
      <div 
        className="absolute top-1/2 left-0 w-96 h-96 blur-3xl rounded-full z-0"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%)'
        }}
      ></div>

      <div className="container px-4 sm:px-6 lg:px-8 relative z-10" ref={containerRef}>
        <div className="flex flex-col gap-6 lg:gap-12 items-center">
          <div className="w-full lg:w-1/2">
  
            <h1
              className="section-title text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight opacity-0 animate-fade-in"
              style={{ animationDelay: "0.3s" }}
            >
              Work 10x faster than your competitors with intelligence which{' '}
              <span className="bg-gradient-to-tr from-pulse-300 to-pulse-500 bg-clip-text text-transparent">
              works for you 24/7
              </span>
            </h1>

            <p
              style={{ animationDelay: "0.5s" }}
              className="section-subtitle mt-3 sm:mt-6 mb-4 sm:mb-8 leading-relaxed opacity-0 animate-fade-in text-gray-950 font-normal text-base sm:text-lg text-left"
            >
              Emails, documents, models and more automatically drafted for your review
            </p>

            <div
              className="flex flex-col gap-2 opacity-0 animate-fade-in pt-3"
              style={{ animationDelay: "0.7s" }}
            >


              {state.succeeded ? (
                <div className="w-full px-6 py-4 rounded-full bg-green-50 border border-green-200 text-green-700 text-center">
                  Thanks for joining! You'll receive updates about Seekwise soon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <div className="relative flex-grow w-full sm:w-auto">
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="Email address"
                      className="w-full px-6 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pulse-500 text-gray-700 bg-white/90 backdrop-blur-sm"
                      required
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="bg-pulse-500 hover:bg-pulse-600 text-white font-medium py-2 px-10 rounded-full transition-all duration-300 w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {state.submitting ? "Submitting..." : "Subscribe"}
                  </button>
                </form>
              )}
              <p className="text-sm text-gray-400 pl-6">Keep up to date with the latest news and updates</p>
            </div>


          </div>

          <div className="w-full lg:w-1/2 relative mt-6 lg:mt-0">
            {/* Background card with blue palette and blur */}
            <div 
              className="absolute inset-0 rounded-2xl sm:rounded-3xl blur-xl -z-10"
              style={{
                background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(28, 204, 228, 0.4) 0%, rgba(23, 163, 182, 0.3) 50%, rgba(18, 122, 136, 0.2) 100%)'
              }}
            ></div>
            
            {/* Front card with dashboard */}
            <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
              {/* Top Nav Bar with Logo */}
              <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-3">
                  <img src="/seekwise.png" alt="Seekwise" className="h-6 w-auto" />
                </div>
              </div>

              {/* Dashboard Content with Sidebar */}
              <div className="flex h-[500px]">
                {/* Sidebar - Split horizontally - Dark Theme */}
                <div className="w-48 border-r border-gray-700 bg-gray-900 flex flex-col">
                  {/* Top Half - AI Agent Chats */}
                  <div className="flex-1 border-b border-gray-700 overflow-y-auto p-3 thin-scrollbar">
                    <h4 className="text-xs font-semibold text-white uppercase mb-3">Chats</h4>
                    <div className="space-y-2">
                      <div className="bg-pulse-500/20 border border-pulse-500/30 rounded-lg p-2 cursor-pointer">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 rounded-full bg-pulse-500"></div>
                          <span className="text-xs font-medium text-white">Account Setup</span>
                        </div>
                        <p className="text-xs text-gray-400 truncate">How do I update my...</p>
                      </div>
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-2 cursor-pointer hover:bg-gray-800/80">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                          <span className="text-xs font-medium text-gray-200">Sales Query</span>
                        </div>
                        <p className="text-xs text-gray-400 truncate">What are the top...</p>
                      </div>
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-2 cursor-pointer hover:bg-gray-800/80">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                          <span className="text-xs font-medium text-gray-200">Data Analysis</span>
                        </div>
                        <p className="text-xs text-gray-400 truncate">Can you analyze...</p>
                      </div>
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-2 cursor-pointer hover:bg-gray-800/80">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                          <span className="text-xs font-medium text-gray-200">Support</span>
                        </div>
                        <p className="text-xs text-gray-400 truncate">I need help with...</p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Half - File Tree */}
                  <div className="flex-1 overflow-y-auto p-3 thin-scrollbar">
                    <h4 className="text-xs font-semibold text-white uppercase mb-3">Documents</h4>
                    <div className="space-y-1 text-xs text-gray-300">
                      <div className="flex items-center gap-1 py-1">
                        <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                        </svg>
                        <span className="font-medium text-white">Financial Reports</span>
                      </div>
                      <div className="pl-4 space-y-1">
                        <div className="flex items-center gap-1 py-0.5">
                          <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                          </svg>
                          <span>Q4 2024</span>
                        </div>
                        <div className="pl-4 space-y-0.5">
                          <div className="flex items-center gap-1 py-0.5 text-gray-400">
                            <span className="w-3 h-3 flex items-center justify-center">📄</span>
                            <span>Earnings_Report.pdf</span>
                          </div>
                          <div className="flex items-center gap-1 py-0.5 text-gray-400">
                            <span className="w-3 h-3 flex items-center justify-center">📄</span>
                            <span>Balance_Sheet.xlsx</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 py-0.5">
                          <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                          </svg>
                          <span>Q3 2024</span>
                        </div>
                        <div className="pl-4 space-y-0.5">
                          <div className="flex items-center gap-1 py-0.5 text-gray-400">
                            <span className="w-3 h-3 flex items-center justify-center">📄</span>
                            <span>Cash_Flow_Statement.pdf</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 py-1">
                        <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                        </svg>
                        <span className="font-medium text-white">Invoices</span>
                      </div>
                      <div className="pl-4 space-y-0.5">
                        <div className="flex items-center gap-1 py-0.5 text-gray-400">
                          <span className="w-3 h-3 flex items-center justify-center">📄</span>
                          <span>Invoice_2024_12.pdf</span>
                        </div>
                        <div className="flex items-center gap-1 py-0.5 text-gray-400">
                          <span className="w-3 h-3 flex items-center justify-center">📄</span>
                          <span>Invoice_2024_11.pdf</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 py-1">
                        <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                        </svg>
                        <span className="font-medium text-white">Tax Documents</span>
                      </div>
                      <div className="pl-4 space-y-0.5">
                        <div className="flex items-center gap-1 py-0.5 text-gray-400">
                          <span className="w-3 h-3 flex items-center justify-center">📄</span>
                          <span>W2_2024.pdf</span>
                        </div>
                        <div className="flex items-center gap-1 py-0.5 text-gray-400">
                          <span className="w-3 h-3 flex items-center justify-center">📄</span>
                          <span>1099_Form.pdf</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-6 flex flex-col">
                  {/* Prompt Interface */}
                  <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-3 flex-shrink-0">
                      <span className="text-orange-500">✨</span>
                    </div>
                    
                    {/* Chat messages - takes up remaining space */}
                    <div className="flex-1 overflow-y-auto thin-scrollbar space-y-3 mb-4">
                      {animatedPrompts.map((prompt) => (
                        <div
                          key={prompt.id}
                          className={`flex items-start gap-2 ${prompt.persistent ? 'prompt-persistent' : 'prompt-animate'} ${prompt.type === 'user' ? 'justify-end' : ''}`}
                        >
                          {prompt.type === 'ai' && (
                            <div className="w-6 h-6 rounded-full bg-pulse-500 flex-shrink-0 flex items-center justify-center text-white text-xs">
                              ✨
                            </div>
                          )}
                          <div
                            className={`rounded-lg px-3 py-2 text-sm max-w-[80%] ${
                              prompt.type === 'user'
                                ? 'bg-pulse-500 text-white'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {prompt.text}
                          </div>
                          {prompt.type === 'user' && (
                            <div className="w-6 h-6 rounded-full bg-gray-300 flex-shrink-0 flex items-center justify-center text-gray-700 text-xs">
                              🚀
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Input field - fixed at bottom */}
                    <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200 flex-shrink-0">
                      <input
                        type="text"
                        placeholder="Ask me anything..."
                        className="flex-1 bg-transparent border-none outline-none text-sm text-gray-600 placeholder-gray-400"
                      />
                      <button className="text-pulse-500 hover:text-pulse-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:block absolute bottom-0 left-1/4 w-64 h-64 bg-pulse-100/30 rounded-full blur-3xl -z-10 parallax" data-speed="0.05"></div>
    </section>
  );
};

export default Hero;
