import React, { useState } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

const ContactForm = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-blue-50 to-teal-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-blue-900 mb-8">
              Book Your Free AI Business Audit
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Discover untapped AI opportunities in your business. Our comprehensive audit identifies 
              areas where AI can drive efficiency, reduce costs, and accelerate growth.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mt-1 mr-4 flex-shrink-0">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Process Analysis</h3>
                  <p className="text-gray-600">Comprehensive review of your current workflows and systems</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mt-1 mr-4 flex-shrink-0">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">AI Opportunity Mapping</h3>
                  <p className="text-gray-600">Identify high-impact areas for AI implementation</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mt-1 mr-4 flex-shrink-0">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Custom Roadmap</h3>
                  <p className="text-gray-600">Tailored AI strategy with prioritized implementation plan</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mt-1 mr-4 flex-shrink-0">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">ROI Projections</h3>
                  <p className="text-gray-600">Clear financial impact analysis and timeline estimates</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border">
              <div className="flex items-center mb-2">
                <Calendar size={20} className="text-teal-500 mr-2" />
                <span className="font-semibold text-gray-900">What to Expect</span>
              </div>
              <p className="text-gray-600 text-sm">
                60-minute consultation • No obligation • Actionable insights • Custom recommendations
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-900 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Calendar size={40} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Schedule Your Free Audit
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Choose a convenient time for your 60-minute AI business audit. 
                Our experts will analyze your processes and identify high-impact AI opportunities.
              </p>
            </div>
            
            <a
              href="https://cal.com/spldigital/audit"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white font-semibold rounded-xl hover:from-blue-800 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-lg"
            >
              Book Your Free Audit Now
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
            
            <p className="text-sm text-gray-500 mt-6">
              No commitment required • 100% free consultation • Immediate actionable insights
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;