
import React, { useEffect, useRef, useState } from "react";

const WhySeekwise = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ticking = useRef(false);
  const lastScrollY = useRef(0);

  // Animation states
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);
  const [clockTime, setClockTime] = useState(0);
  const [integratedFiles, setIntegratedFiles] = useState(0);
  const [fileFillProgress, setFileFillProgress] = useState(0);

  // More responsive timing function with shorter duration
  const cardStyle = {
    height: '60vh',
    maxHeight: '600px',
    borderRadius: '20px',
    transition: 'transform 0.5s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
    willChange: 'transform, opacity'
  };

  useEffect(() => {
    // Create intersection observer to detect when section is in view
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1 } // Start observing when 10% of element is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    // Optimized scroll handler using requestAnimationFrame
    const handleScroll = () => {
      if (!ticking.current) {
        lastScrollY.current = window.scrollY;

        window.requestAnimationFrame(() => {
          if (!sectionRef.current) return;

          const sectionRect = sectionRef.current.getBoundingClientRect();
          const viewportHeight = window.innerHeight;
          const totalScrollDistance = viewportHeight * 2;

          // Calculate the scroll progress
          let progress = 0;
          if (sectionRect.top <= 0) {
            progress = Math.min(1, Math.max(0, Math.abs(sectionRect.top) / totalScrollDistance));
          }

          // Determine which card should be visible based on progress
          if (progress >= 0.75) {
            setActiveCardIndex(3);
          } else if (progress >= 0.5) {
            setActiveCardIndex(2);
          } else if (progress >= 0.25) {
            setActiveCardIndex(1);
          } else {
            setActiveCardIndex(0);
          }

          ticking.current = false;
        });

        ticking.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Animation effects
  useEffect(() => {
    if (!isIntersecting) return;

    // Card 1: Animate task completion (reset after all complete)
    const taskInterval = setInterval(() => {
      setCompletedTasks((prev) => {
        if (prev.length < 5) {
          return [...prev, prev.length];
        }
        // Reset after a short delay
        return [];
      });
    }, 800);

    // Card 2: Animate clock (fast ticking)
    const clockInterval = setInterval(() => {
      setClockTime((prev) => (prev + 1) % 60);
    }, 100);

    // Card 3: Animate file integration
    const fileInterval = setInterval(() => {
      setIntegratedFiles((prev) => {
        if (prev < 8) return prev + 1;
        return 0; // Reset and restart
      });
    }, 600);

    // Card 4: Animate file fill
    const fillInterval = setInterval(() => {
      setFileFillProgress((prev) => {
        if (prev < 100) return prev + 2;
        return 0; // Reset and restart
      });
    }, 50);

    return () => {
      clearInterval(taskInterval);
      clearInterval(clockInterval);
      clearInterval(fileInterval);
      clearInterval(fillInterval);
    };
  }, [isIntersecting]);

  // Card visibility based on active index instead of direct scroll progress
  const isFirstCardVisible = isIntersecting;
  const isSecondCardVisible = activeCardIndex >= 1;
  const isThirdCardVisible = activeCardIndex >= 2;
  const isFourthCardVisible = activeCardIndex >= 3;

  return (
    <div
      ref={sectionRef}
      className="relative"
      style={{ height: '300vh' }}
    >
      <section className="w-full h-screen py-10 md:py-16 sticky top-0 overflow-hidden bg-gray-50" id="why-humanoid">
        <div className="container px-6 lg:px-8 mx-auto h-full flex flex-col">
          <div className="mb-2 md:mb-3">
            <div className="flex items-center gap-4 mb-2 md:mb-2 pt-8 sm:pt-6 md:pt-4">
              <div className="pulse-chip opacity-0 animate-fade-in" style={{
                animationDelay: "0.1s"
              }}>
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">01</span>
                <span>Seekwise</span>
              </div>
            </div>

            <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-1 md:mb-2">
              Why Seekwise
            </h2>
          </div>

          <div ref={cardsContainerRef} className="relative flex-1 perspective-1000">


            {/* First Card */}
            <div
              className={`absolute inset-0 overflow-hidden shadow-xl ${isFirstCardVisible ? 'animate-card-enter' : ''} h-auto md:h-[60vh]`}
              style={{
                ...cardStyle,
                height: undefined,
                maxHeight: 'none',
                zIndex: 10,
                transform: `translateY(${isFirstCardVisible ? '90px' : '200px'}) scale(0.9)`,
                opacity: isFirstCardVisible ? 0.9 : 0
              }}
            >
              <div className="relative min-h-full md:h-full flex flex-col md:flex-row">
                {/* Left side - 60% with text content */}
                <div className="w-full md:w-[60%] bg-white relative">
                  <div className="relative z-10 p-8 md:p-12 h-full flex items-center md:items-center">
                    <div>
                      <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight mb-6 text-black">
                        Combine latest LLMs with your data to get insights that matter
                      </h3>
                      <p className="text-lg text-gray-700 mb-8 max-w-lg">
                        Generic AI tools don't know your business and therefore cannot give meaningful insights. Seekwise combines cutting-edge LLMs with RAG technology to give you answers that actually matter, powered by your own data.
                        <br /><br />
                        <b>Ask anything. Get instant, accurate insights from your documents.</b>
                      </p>
                      <ul className="space-y-4">
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>Integrate → Ask → Act. No searching required.</span>
                        </li>
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>Conversations with your entire knowledge base.</span>
                        </li>
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>Stop searching for that one file.</span>
                        </li>
                      </ul>

                    </div>
                  </div>
                </div>

                {/* Right side - 40% with blue gradient blobs and card overlay */}
                <div className="w-full md:w-[40%] relative overflow-hidden flex items-center justify-center p-8 flex-1 md:flex-none bg-white">
                  {/* Blue gradient blobs background */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <div
                      className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-60 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(28, 204, 228, 0.6) 0%, rgba(113, 197, 232, 0.4) 50%, rgba(255, 255, 255, 0.3) 100%)',
                        transform: 'translate(30%, -20%)'
                      }}
                    ></div>
                    <div
                      className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-50 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(28, 204, 228, 0.5) 0%, rgba(113, 197, 232, 0.3) 50%, rgba(255, 255, 255, 0.2) 100%)',
                        transform: 'translate(-30%, 30%)'
                      }}
                    ></div>
                    <div
                      className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full opacity-40 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(113, 197, 232, 0.4) 0%, rgba(28, 204, 228, 0.3) 50%, rgba(255, 255, 255, 0.2) 100%)',
                        transform: 'translate(-50%, -50%)'
                      }}
                    ></div>
                  </div>

                  {/* White card overlay - File integration animation */}
                  <div className="relative z-20 bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm">
                    <div className="mb-4">
                      <h4 className="text-xl font-bold text-black mb-1">Data Integration</h4>
                      <p className="text-sm text-gray-600">Connecting sources</p>
                    </div>
                    {/* File integration animation */}
                    <div className="space-y-2">
                      {['database.pdf', 'reports.xlsx', 'docs.docx', 'data.csv', 'files.zip', 'archive.tar', 'sheets.xls', 'notes.txt'].slice(0, integratedFiles + 1).map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg transition-all duration-300"
                          style={{
                            opacity: index === integratedFiles ? 1 : 0.7,
                            transform: index === integratedFiles ? 'scale(1.05)' : 'scale(1)'
                          }}
                        >
                          <svg className="w-5 h-5 text-pulse-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="text-xs text-gray-700 flex-1 truncate">{file}</span>
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Second Card */}
            <div
              className={`absolute inset-0 overflow-hidden shadow-xl ${isSecondCardVisible ? 'animate-card-enter' : ''} h-auto md:h-[60vh]`}
              style={{
                ...cardStyle,
                height: undefined,
                maxHeight: 'none',
                zIndex: 20,
                transform: `translateY(${isSecondCardVisible ? activeCardIndex === 1 ? '65px' : '55px' : '200px'}) scale(0.95)`,
                opacity: isSecondCardVisible ? 1 : 0,
                pointerEvents: isSecondCardVisible ? 'auto' : 'none'
              }}
            >
              <div className="relative min-h-full md:h-full flex flex-col md:flex-row">
                {/* Left side - 60% with text content */}
                <div className="w-full md:w-[60%] bg-white relative">
                  <div className="relative z-10 p-8 md:p-12 h-full flex items-center md:items-center">
                    <div>
                      <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight mb-6 text-black">
                        Work drafted directly in your documents for your review
                      </h3>
                      <p className="text-lg text-gray-700 mb-8 max-w-lg">
                        AI agents integrate directly into your documents and prepare drafts, edit documents and complete work ready for your review.
                        Review or refine AI-generated content before finalizing, saving you time while maintaining quality control.
                        <br /><br />
                        <b>No more copying and pasting chat into documents.
                        <br /><br />
                           No more uploading and downloading files into chat.</b>
                      </p>
                      <ul className="space-y-4">
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>Pre-Drafted Content & Documents</span>
                        </li>
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>Review & Refine Drafts</span>
                        </li>
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>Direct document editing and completion</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Right side - 40% with blue gradient blobs and card overlay */}
                <div className="w-full md:w-[40%] relative overflow-hidden flex items-center justify-center p-8 flex-1 md:flex-none bg-white">
                  {/* Blue gradient blobs background */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <div
                      className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-60 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(28, 204, 228, 0.6) 0%, rgba(113, 197, 232, 0.4) 50%, rgba(255, 255, 255, 0.3) 100%)',
                        transform: 'translate(30%, -20%)'
                      }}
                    ></div>
                    <div
                      className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-50 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(28, 204, 228, 0.5) 0%, rgba(113, 197, 232, 0.3) 50%, rgba(255, 255, 255, 0.2) 100%)',
                        transform: 'translate(-30%, 30%)'
                      }}
                    ></div>
                    <div
                      className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full opacity-40 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(113, 197, 232, 0.4) 0%, rgba(28, 204, 228, 0.3) 50%, rgba(255, 255, 255, 0.2) 100%)',
                        transform: 'translate(-50%, -50%)'
                      }}
                    ></div>
                  </div>

                  {/* White card overlay - File icon with connected sources */}
                  <div className="relative z-20 bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm">
                    <div className="mb-4">
                      <h4 className="text-xl font-bold text-black mb-1">Draft Progress</h4>
                      <p className="text-sm text-gray-600">For your review</p>
                    </div>
                    {/* File icon with connected sources */}
                    <div className="relative flex justify-center items-center" style={{ height: '200px' }}>
                      {/* Connection lines - behind file icon with animation (elbow connectors) */}
                      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ pointerEvents: 'none', zIndex: 1 }}>
                        {/* Elbow connector from Email to file center */}
                        <path d="M 20 25 L 35 25 L 35 50 L 50 50" stroke="#1ccce4" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" fill="none" className="animated-dash" />
                        {/* Elbow connector from WhatsApp to file center */}
                        <path d="M 20 50 L 35 50 L 50 50" stroke="#1ccce4" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" fill="none" className="animated-dash" />
                        {/* Elbow connector from Web/Internet to file center */}
                        <path d="M 20 75 L 35 75 L 35 50 L 50 50" stroke="#1ccce4" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" fill="none" className="animated-dash" />
                        {/* Elbow connector from Google Doc to file center */}
                        <path d="M 80 25 L 65 25 L 65 50 L 50 50" stroke="#1ccce4" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" fill="none" className="animated-dash" />
                        {/* Elbow connector from Google Sheet to file center */}
                        <path d="M 80 50 L 65 50 L 50 50" stroke="#1ccce4" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" fill="none" className="animated-dash" />
                        {/* Elbow connector from Database to file center */}
                        <path d="M 80 75 L 65 75 L 65 50 L 50 50" stroke="#1ccce4" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" fill="none" className="animated-dash" />
                      </svg>

                      {/* Left side icons - Email, WhatsApp, Web/Internet */}
                      <div className="absolute left-0 top-0 w-full h-full" style={{ zIndex: 2 }}>
                        {/* Email icon */}
                        <div className="absolute w-10 h-10 rounded-lg bg-pulse-50 flex items-center justify-center border-2 border-pulse-200" style={{ top: '25%', left: '0', transform: 'translateY(-50%)' }}>
                          <svg className="w-6 h-6 text-pulse-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        {/* WhatsApp icon */}
                        <div className="absolute w-10 h-10 rounded-lg bg-pulse-50 flex items-center justify-center border-2 border-pulse-200" style={{ top: '50%', left: '0', transform: 'translateY(-50%)' }}>
                          <svg className="w-6 h-6 text-pulse-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                          </svg>
                        </div>
                        {/* Web/Internet icon */}
                        <div className="absolute w-10 h-10 rounded-lg bg-pulse-50 flex items-center justify-center border-2 border-pulse-200" style={{ top: '75%', left: '0', transform: 'translateY(-50%)' }}>
                          <svg className="w-6 h-6 text-pulse-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                          </svg>
                        </div>
                      </div>

                      {/* Center file icon - in front of lines */}
                      <div className="relative" style={{ zIndex: 10 }}>
                        <svg className="w-24 h-32" viewBox="0 0 24 24" fill="none">
                          {/* File icon - same as third card */}
                          <path
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            stroke="#1ccce4"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="white"
                          />
                        </svg>
                      </div>

                      {/* Right side icons - Google Doc, Google Sheet, Database */}
                      <div className="absolute right-0 top-0 w-full h-full" style={{ zIndex: 2 }}>
                        {/* Google Doc icon */}
                        <div className="absolute w-10 h-10 rounded-lg bg-pulse-50 flex items-center justify-center border-2 border-pulse-200" style={{ top: '25%', right: '0', transform: 'translateY(-50%)' }}>
                          <svg className="w-6 h-6 text-pulse-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2l5 5h-5V4zm1 14H7v-2h7v2zm0-4H7v-2h7v2zm0-4H7V8h5v2h2v2z" />
                          </svg>
                        </div>
                        {/* Google Sheet icon */}
                        <div className="absolute w-10 h-10 rounded-lg bg-pulse-50 flex items-center justify-center border-2 border-pulse-200" style={{ top: '50%', right: '0', transform: 'translateY(-50%)' }}>
                          <svg className="w-6 h-6 text-pulse-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2l5 5h-5V4zM7 10h10v2H7v-2zm0 4h10v2H7v-2zm0 4h7v2H7v-2z" />
                          </svg>
                        </div>
                        {/* Database icon */}
                        <div className="absolute w-10 h-10 rounded-lg bg-pulse-50 flex items-center justify-center border-2 border-pulse-200" style={{ top: '75%', right: '0', transform: 'translateY(-50%)' }}>
                          <svg className="w-6 h-6 text-pulse-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>



            </div>

            {/* Third Card */}
            <div
              className={`absolute inset-0 overflow-hidden shadow-xl ${isThirdCardVisible ? 'animate-card-enter' : ''} h-auto md:h-[60vh]`}
              style={{
                ...cardStyle,
                height: undefined,
                maxHeight: 'none',
                zIndex: 30,
                transform: `translateY(${isThirdCardVisible ? activeCardIndex === 2 ? '35px' : '25px' : '200px'}) scale(0.98)`,
                opacity: isThirdCardVisible ? 1 : 0,
                pointerEvents: isThirdCardVisible ? 'auto' : 'none'
              }}
            >
              <div className="relative min-h-full md:h-full flex flex-col md:flex-row">
                {/* Left side - 60% with text content */}
                <div className="w-full md:w-[60%] bg-white relative">
                  <div className="relative z-10 p-8 md:p-12 h-full flex items-center md:items-center">
                    <div>
                      <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight mb-6 text-black">
                        Run multiple AI chats in parallel for 10x productivity
                      </h3>
                      <p className="text-lg text-gray-700 mb-8 max-w-lg">
                        Boost your productivity by handling multiple tasks and queries at once across different projects and workflows. Manage multiple conversations simultaneously without losing context. 
                        <br /><br />
                        <b>No more waiting for the AI chat to reply.</b>
                      </p>
                      <ul className="space-y-4">
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>Simultaneous Multi-Thread Conversations</span>
                        </li>
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>Independent Context Management</span>
                        </li>
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>10x Faster Workflow Completion</span>
                        </li>
                      </ul>

                    </div>
                  </div>
                </div>

                {/* Right side - 40% with blue gradient blobs and card overlay */}
                <div className="w-full md:w-[40%] relative overflow-hidden flex items-center justify-center p-8 flex-1 md:flex-none bg-white">
                  {/* Blue gradient blobs background */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <div
                      className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-60 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(28, 204, 228, 0.6) 0%, rgba(113, 197, 232, 0.4) 50%, rgba(255, 255, 255, 0.3) 100%)',
                        transform: 'translate(30%, -20%)'
                      }}
                    ></div>
                    <div
                      className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-50 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(28, 204, 228, 0.5) 0%, rgba(113, 197, 232, 0.3) 50%, rgba(255, 255, 255, 0.2) 100%)',
                        transform: 'translate(-30%, 30%)'
                      }}
                    ></div>
                    <div
                      className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full opacity-40 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(113, 197, 232, 0.4) 0%, rgba(28, 204, 228, 0.3) 50%, rgba(255, 255, 255, 0.2) 100%)',
                        transform: 'translate(-50%, -50%)'
                      }}
                    ></div>
                  </div>

                  {/* White card overlay - Task list with animated checkmarks */}
                  <div className="relative z-20 bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm">
                    <div className="mb-4">
                      <h4 className="text-xl font-bold text-black mb-1">Active Tasks</h4>
                      <p className="text-sm text-gray-600">Running in parallel</p>
                    </div>
                    <div className="space-y-3">
                      {['Research market trends', 'Analyze Q4 reports', 'Draft proposal', 'Review contracts', 'Update dashboard'].map((task, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${completedTasks.includes(index)
                              ? 'bg-green-500 border-green-500'
                              : 'border-gray-300'
                            }`}>
                            {completedTasks.includes(index) && (
                              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          <span className={`text-sm flex-1 transition-opacity duration-300 ${completedTasks.includes(index) ? 'text-gray-500 line-through' : 'text-gray-800'
                            }`}>
                            {task}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>



                </div>
              </div>
            </div>



            {/* Fourth Card */}
            <div
              className={`absolute inset-0 overflow-hidden shadow-xl ${isFourthCardVisible ? 'animate-card-enter' : ''} h-auto md:h-[60vh]`}
              style={{
                ...cardStyle,
                height: undefined,
                maxHeight: 'none',
                zIndex: 40,
                transform: `translateY(${isFourthCardVisible ? activeCardIndex === 3 ? '0' : '10px' : '200px'}) scale(1)`,
                opacity: isFourthCardVisible ? 1 : 0,
                pointerEvents: isFourthCardVisible ? 'auto' : 'none'
              }}
            >

              <div className="relative min-h-full md:h-full flex flex-col md:flex-row">

                {/* Left side - 60% with text content */}
                <div className="w-full md:w-[60%] bg-white relative">
                  <div className="relative z-10 p-8 md:p-12 h-full flex items-center md:items-center">
                    <div>
                      <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight mb-6 text-black">
                        Schedule AI chats to run automatically, any time of the day
                      </h3>
                      <p className="text-lg text-gray-700 mb-8 max-w-lg">
                        Set up automated chat sessions that run on your schedule. Have all your reports ready when you are.

                        <br /><br />
                        <b>Want the day's market trends summarised for 9am? You got it.</b>
                      </p>
                      <ul className="space-y-4">
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>Flexible Scheduling System</span>
                        </li>
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>24/7 Automated Execution</span>
                        </li>
                        <li className="flex items-center text-gray-800">
                          <span className="text-green-600 mr-3 text-xl">✓</span>
                          <span>Time-Based Task Automation</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Right side - 40% with blue gradient blobs and card overlay */}
                <div className="w-full md:w-[40%] relative overflow-hidden flex items-center justify-center p-8 flex-1 md:flex-none bg-white">
                  {/* Blue gradient blobs background */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <div
                      className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-60 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(28, 204, 228, 0.6) 0%, rgba(113, 197, 232, 0.4) 50%, rgba(255, 255, 255, 0.3) 100%)',
                        transform: 'translate(30%, -20%)'
                      }}
                    ></div>
                    <div
                      className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-50 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(28, 204, 228, 0.5) 0%, rgba(113, 197, 232, 0.3) 50%, rgba(255, 255, 255, 0.2) 100%)',
                        transform: 'translate(-30%, 30%)'
                      }}
                    ></div>
                    <div
                      className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full opacity-40 blur-3xl"
                      style={{
                        background: 'radial-gradient(circle, rgba(113, 197, 232, 0.4) 0%, rgba(28, 204, 228, 0.3) 50%, rgba(255, 255, 255, 0.2) 100%)',
                        transform: 'translate(-50%, -50%)'
                      }}
                    ></div>
                  </div>

                  {/* White card overlay - Analog clock */}
                  <div className="relative z-20 bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm">
                    <div className="mb-4">
                      <h4 className="text-xl font-bold text-black mb-1">Scheduled Tasks</h4>
                      <p className="text-sm text-gray-600">Running automatically</p>
                    </div>
                    {/* Analog clock */}
                    <div className="flex justify-center">
                      <div className="relative w-32 h-32">
                        <svg className="w-32 h-32" viewBox="0 0 100 100">
                          {/* Clock face */}
                          <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="2" />
                          {/* Hour markers */}
                          {[12, 3, 6, 9].map((hour, i) => {
                            const angle = (hour * 30 - 90) * (Math.PI / 180);
                            const x1 = 50 + 35 * Math.cos(angle);
                            const y1 = 50 + 35 * Math.sin(angle);
                            const x2 = 50 + 40 * Math.cos(angle);
                            const y2 = 50 + 40 * Math.sin(angle);
                            return (
                              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#6b7280" strokeWidth="2" />
                            );
                          })}
                          {/* Second hand (fast ticking) */}
                          <line
                            x1="50"
                            y1="50"
                            x2={50 + 35 * Math.cos((clockTime * 6 - 90) * (Math.PI / 180))}
                            y2={50 + 35 * Math.sin((clockTime * 6 - 90) * (Math.PI / 180))}
                            stroke="#1ccce4"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          {/* Minute hand */}
                          <line
                            x1="50"
                            y1="50"
                            x2={50 + 25 * Math.cos((clockTime * 0.1 - 90) * (Math.PI / 180))}
                            y2={50 + 25 * Math.sin((clockTime * 0.1 - 90) * (Math.PI / 180))}
                            stroke="#71c5e8"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                          {/* Center dot */}
                          <circle cx="50" cy="50" r="3" fill="#1ccce4" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>



            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhySeekwise;
