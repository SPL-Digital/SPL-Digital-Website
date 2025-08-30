import React from 'react';
import { ArrowRight, Zap, Brain, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-white">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Geometric Shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-900/10 to-teal-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-br from-teal-500/10 to-blue-900/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-blue-900/5 to-teal-500/5 rounded-full blur-lg animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Network Connection Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1000 1000">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#1e3a8a', stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 0.3 }} />
            </linearGradient>
          </defs>
          <path d="M100,200 Q300,100 500,200 T900,200" fill="none" stroke="url(#lineGradient)" strokeWidth="2" className="animate-pulse" />
          <path d="M200,800 Q400,700 600,800 T1000,800" fill="none" stroke="url(#lineGradient)" strokeWidth="2" className="animate-pulse" style={{ animationDelay: '1s' }} />
        </svg>

        {/* Floating Icons */}
        <div className="absolute top-1/4 right-1/4 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3s' }}>
          <Brain size={32} className="text-blue-900/20" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '3s' }}>
          <Sparkles size={28} className="text-teal-500/20" />
        </div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="mb-8 inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-50 to-teal-50 rounded-full text-blue-900 text-sm font-medium border border-blue-100">
          <Zap size={16} className="mr-2 text-teal-500" />
          AI Transformation Experts
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
          <span className="text-blue-900">Transform Your</span><br />
          <span className="text-gray-900">Business with </span>
          <span className="bg-gradient-to-r from-blue-900 via-teal-600 to-blue-900 bg-clip-text text-transparent animate-pulse">
            AI
          </span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
          From strategy to deployment, we guide you through the AI revolution with our proven framework that delivers measurable results
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="https://cal.com/spldigital/audit"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white text-lg font-semibold rounded-xl hover:from-blue-800 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            Book Your Free Audit
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          
          <button className="inline-flex items-center px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-xl hover:border-blue-900 hover:text-blue-900 transition-all duration-300">
            Learn More
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 text-center">
          <div className="p-6">
            <div className="text-3xl font-bold text-blue-900 mb-2">98%</div>
            <div className="text-gray-600">Client Satisfaction</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-blue-900 mb-2">250+</div>
            <div className="text-gray-600">AI Solutions Deployed</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-blue-900 mb-2">45%</div>
            <div className="text-gray-600">Average Efficiency Gain</div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;