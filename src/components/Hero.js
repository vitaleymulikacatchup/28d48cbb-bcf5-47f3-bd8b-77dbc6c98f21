import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Creating AI worker:', inputValue);
  };

  return (
    <main className="flex-1 flex items-center justify-center px-6 py-12 lg:py-20">
      <div className="max-w-7xl mx-auto text-center">
        {/* Main Heading */}
        <div className="mb-8">
          <h1 className="hero-title">
            <span className="text-text-primary block">Build Your Dream</span>
            <span className="text-blue-primary block">Team With AI</span>
          </h1>
          <p className="hero-subtitle mx-auto">
            Link AI lets you CREATE and DEPLOY your AI worker in one click
          </p>
        </div>

        {/* Input Form */}
        <div className="mb-16 max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="relative">
            <div className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Create and deploy them on it"
                className="input-field w-full pr-16 text-lg"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-blue-primary text-white p-3 rounded-xl hover:bg-blue-600 transition-colors duration-200 shadow-md"
                aria-label="Submit"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </form>
        </div>

        {/* Decorative Elements */}
        <div className="relative">
          {/* Background circles/shapes for visual interest */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-white/15 rounded-full blur-lg"></div>
            <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-white/20 rounded-full blur-md"></div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;