
import React from "react";

const SeekwiseFooter = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = window.innerWidth < 768 ? 100 : 80;
      window.scrollTo({
        top: element.offsetTop - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="w-full bg-gray-900 sm:py-16">
      <div className="section-container">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a 
                    href="#why-humanoid" 
                    onClick={(e) => scrollToSection(e, 'why-humanoid')}
                    className="text-gray-300 hover:text-pulse-400 transition-colors"
                  >
                    Why Seekwise
                  </a>
                </li>
                <li>
                  <a 
                    href="#how-it-works" 
                    onClick={(e) => scrollToSection(e, 'how-it-works')}
                    className="text-gray-300 hover:text-pulse-400 transition-colors"
                  >
                    Industry Solutions
                  </a>
                </li>
                <li>
                  <a 
                    href="#features" 
                    onClick={(e) => scrollToSection(e, 'benefits')}
                    className="text-gray-300 hover:text-pulse-400 transition-colors"
                  >
                    Benefits
                  </a>
                </li>
                <li>
                  <a 
                    href="#comparison" 
                    onClick={(e) => scrollToSection(e, 'comparison')}
                    className="text-gray-300 hover:text-pulse-400 transition-colors"
                  >
                    Comparison
                  </a>
                </li>
                <li>
                  <a 
                    href="#pricing" 
                    onClick={(e) => scrollToSection(e, 'pricing')}
                    className="text-gray-300 hover:text-pulse-400 transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a 
                    href="#faq" 
                    onClick={(e) => scrollToSection(e, 'faq')}
                    className="text-gray-300 hover:text-pulse-400 transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div>
              <h3 className="text-white font-semibold mb-4">Contact Us</h3>
              <div className="space-y-4">
                <a 
                  href="mailto:hello@seekwise.io" 
                  className="text-gray-300 hover:text-pulse-400 transition-colors block"
                >
                  hello@seekwise.io
                </a>
                <div className="flex items-center gap-4">
                  <a 
                    href="https://www.linkedin.com/company/seekwise-io" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-pulse-400 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8 mt-8">
            <p className="text-center text-gray-400 text-sm">
              © {new Date().getFullYear()} Seekwise. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default SeekwiseFooter;
