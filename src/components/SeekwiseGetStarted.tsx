import React from "react";

const SeekwiseGetStarted = () => {
  return (
    <section className="w-full py-16 sm:py-20 bg-white" id="get-started">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 sm:mb-8">
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-pulse-400 via-pulse-500 to-pulse-600">
            Get Started Now for Free
          </span>
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10 max-w-2xl mx-auto">
          Start transforming your operations with AI-powered automation today. No credit card required.
        </p>
        <a
          href="https://app.seekwise.io"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 bg-pulse-500 hover:bg-pulse-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        >
          Get Started for Free
        </a>
      </div>
    </section>
  );
};

export default SeekwiseGetStarted;