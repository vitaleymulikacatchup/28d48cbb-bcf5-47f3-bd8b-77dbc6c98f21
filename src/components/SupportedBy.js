import React from 'react';

const SupportedBy = () => {
  return (
    <section className="pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Supported By Text */}
        <div className="text-center mb-8">
          <p className="text-text-muted text-sm font-medium">
            Supported by
          </p>
        </div>

        {/* Partner Logos */}
        <div className="flex items-center justify-center space-x-8 lg:space-x-16">
          {/* Google for Startups */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">G</span>
                </div>
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">o</span>
                </div>
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">o</span>
                </div>
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">g</span>
                </div>
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">l</span>
                </div>
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">e</span>
                </div>
              </div>
              <span className="text-text-primary font-medium text-sm ml-2">
                for Startups
              </span>
            </div>
          </div>

          {/* Meta */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">∞</span>
              </div>
              <span className="text-text-primary font-bold text-lg">
                Meta
              </span>
              <span className="text-text-muted text-xs">
                Tech Provider
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportedBy;