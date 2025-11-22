import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface PricingTier {
  name: string;
  monthlyPrice: number | null; // null for Free/Custom
  description: string;
  features: string[];
  cta: string;
  ctaLink: string;
  popular?: boolean;
}

const SeekwisePricing = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isAnnual, setIsAnnual] = useState(true);

  const pricingTiers: PricingTier[] = [
    {
      name: "Free",
      monthlyPrice: null,
      description: "1 month trial to get started with the basics",
      features: [
        "100 total pages of documents processed",
        "0.5GB file storage",
        "25 total deep conversations",
      ],
      cta: "Get Started Free",
      ctaLink: "https://app.seekwise.io"
    },
    {
      name: "Productivity",
      monthlyPrice: 40,
      description: "For professionals looking to be more productive",
      features: [
        "2,000 pages/month processed",
        "10GB file storage",
        "500 deep conversations/month",
      ],
      cta: "Sign up",
      ctaLink: "https://app.seekwise.io",
      popular: true
    },
    {
      name: "Supercharged",
      monthlyPrice: 120,
      description: "For power users with heavy document loads",
      features: [
        "10,000 pages/month processed",
        "50GB storage",
        "2,500 deep conversations/month",
      ],
      cta: "Sign up",
      ctaLink: "https://app.seekwise.io"
    },
    {
      name: "Enterprise",
      monthlyPrice: null,
      description: "For organizations with advanced needs",
      features: [
        "Shared organization files",
        "Centralized team billing",
        "Discount for multiple users",
        "Custom integrations",
        "Custom training & onboarding"
      ],
      cta: "hello@seekwise.io",
      ctaLink: "mailto:hello@seekwise.io"
    }
  ];

  const getDisplayPrice = (tier: PricingTier) => {
    if (tier.monthlyPrice === null) {
      return { price: tier.name === "Free" ? "$0" : "Custom", period: tier.name === "Free" ? "per month" : "pricing", isCustom: tier.name !== "Free" };
    }
    
    if (isAnnual) {
      // 2 months free = 10 months of payment, divided by 12 to show monthly equivalent
      const annualTotal = tier.monthlyPrice * 10;
      const monthlyEquivalent = annualTotal / 12;
      const priceStr = monthlyEquivalent.toFixed(2);
      const [integer, decimal] = priceStr.split('.');
      return { price: `$${integer}`, decimal: `.${decimal}`, period: "per month", isCustom: false };
    } else {
      const priceStr = tier.monthlyPrice.toFixed(2);
      const [integer, decimal] = priceStr.split('.');
      return { price: `$${integer}`, decimal: `.${decimal}`, period: "per month", isCustom: false };
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll(".fade-in-stagger");
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add("animate-fade-in");
              }, index * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gray-50 relative" id="pricing" ref={sectionRef}>
      <div className="section-container">
        <div className="text-center mb-10 sm:mb-16 opacity-0 fade-in-stagger">
          <div className="pulse-chip mx-auto mb-3 sm:mb-4">
            <span>Pricing</span>
          </div>
          <h2 className="section-title mb-3 sm:mb-4">
            Transform your company today
          </h2>
          <p className="section-subtitle mx-auto">
            All plans include:
          </p>
          <div className="flex flex-row gap-8 justify-center mt-6">
            <div className="flex flex-col gap-2 text-left">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-pulse-500 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-gray-600 text-sm">State of the Art LLMs</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-pulse-500 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-gray-600 text-sm">Enterprise RAG system</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-pulse-500 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-gray-600 text-sm">Chat History</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-left">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-pulse-500 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-gray-600 text-sm">24/7 Background AI Agents</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-pulse-500 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-gray-600 text-sm">Parallel conversations</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-pulse-500 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-gray-600 text-sm">Scheduled tasks</span>
              </div>
            </div>
          </div>
        </div>

        {/* Billing Toggle */}
        <div className="flex flex-col items-center justify-center mb-12 opacity-0 fade-in-stagger">
          <p className="text-center text-sm text-pulse-600 mb-3">
            Save 17% with Annual plan
          </p>
          <div className="flex items-center gap-4">
            <span 
              className={cn(
                "text-sm font-medium transition-colors duration-300 ease-in-out",
                !isAnnual ? "text-gray-900" : "text-gray-500"
              )}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isAnnual}
              onClick={() => setIsAnnual(!isAnnual)}
              className={cn(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-pulse-500 focus:ring-offset-2 active:scale-95",
                isAnnual ? "bg-pulse-500" : "bg-gray-300"
              )}
            >
              <span
                className={cn(
                  "absolute inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-300 ease-in-out",
                  isAnnual ? "translate-x-6" : "translate-x-1"
                )}
              />
            </button>
            <div className="flex flex-row gap-2">
              <span 
                className={cn(
                  "text-sm font-medium transition-colors duration-300 ease-in-out",
                  isAnnual ? "text-gray-900" : "text-gray-500"
                )}
              >
                Annual
              </span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <div
              key={tier.name}
              className={cn(
                "bg-white rounded-2xl p-6 sm:p-8 shadow-lg border-2 transition-all duration-300 opacity-0 fade-in-stagger flex flex-col",
                tier.popular
                  ? "border-pulse-500 lg:scale-105 lg:-mt-4 relative z-10 hover:scale-110 hover:-translate-y-2"
                  : "border-gray-200 hover:border-pulse-300 hover:shadow-xl hover:scale-105 hover:-translate-y-2"
              )}
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-pulse-500 text-white text-xs font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                <div className="mb-2">
                  <div className="flex items-baseline justify-center">
                    {getDisplayPrice(tier).isCustom ? (
                      <span className="text-4xl sm:text-5xl font-bold text-gray-900 transition-opacity duration-300">{getDisplayPrice(tier).price}</span>
                    ) : (
                      <>
                        <span className="text-4xl sm:text-5xl font-bold text-gray-900 transition-all duration-300 ease-in-out">{getDisplayPrice(tier).price}</span>
                        <span className="text-2xl sm:text-3xl font-bold text-gray-900 transition-all duration-300 ease-in-out">{getDisplayPrice(tier).decimal}</span>
                      </>
                    )}
                    {!getDisplayPrice(tier).isCustom && (
                      <span className="text-gray-500 text-sm ml-2 transition-opacity duration-300">USD</span>
                    )}
                  </div>
                    <div className="text-gray-600 text-sm mt-1">{getDisplayPrice(tier).period}</div>
                </div>
                <p className="text-gray-600 text-sm mt-2">{tier.description}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <span className="w-5 h-5 flex-shrink-0 mt-0.5 flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-pulse-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={tier.ctaLink}
                target={tier.ctaLink.startsWith("http") ? "_blank" : undefined}
                rel={tier.ctaLink.startsWith("http") ? "noopener noreferrer" : undefined}
                className={cn(
                  "block w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2",
                  tier.popular
                    ? "bg-pulse-500 hover:bg-pulse-600 text-white shadow-lg hover:shadow-xl"
                    : "bg-gray-100 hover:bg-pulse-500 hover:text-white text-gray-900"
                )}
              >
                {tier.ctaLink.startsWith("mailto:") && (
                  <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                )}
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SeekwisePricing;

