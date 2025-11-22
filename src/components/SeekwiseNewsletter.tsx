import React from "react";
import { useForm, ValidationError } from "@formspree/react";

const SeekwiseNewsletter = () => {
  const [state, handleSubmit] = useForm("mldadley");

  return <section id="newsletter" className="bg-gray-900 py-0">
      <div className="section-container opacity-0 animate-on-scroll">
        <div className="max-w-6xl mx-auto">
          
          <h2 className="text-5xl font-display font-bold mb-4 text-left text-white">Subscribe to the newsletter</h2>
          <p className="text-xl text-gray-300 mb-10 text-left">
            Be first to hear about breakthroughs, partnerships, and new features!
          </p>
          
          {state.succeeded ? (
            <div className="w-full px-6 py-4 rounded-full bg-green-50 border border-green-200 text-green-700 text-center">
              Thanks for joining! You'll receive updates about Seekwise soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-start md:items-center">
              <div className="relative flex-grow w-full">
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Email address"
                  className="w-full px-6 py-4 rounded-full border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pulse-500 focus:border-pulse-500"
                  required
                />
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                  className="text-red-400 text-sm mt-1"
                />
              </div>
              <button
                type="submit"
                disabled={state.submitting}
                className="bg-pulse-500 hover:bg-pulse-600 text-white font-medium py-4 px-10 rounded-full transition-all duration-300 md:ml-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {state.submitting ? "Submitting..." : "Submit"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>;
};
export default SeekwiseNewsletter;