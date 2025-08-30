import React from 'react';
import { Target, Award, Users, Lightbulb } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Strategic Focus',
      description: 'We align AI initiatives with your business objectives for maximum impact'
    },
    {
      icon: Award,
      title: 'Proven Excellence',
      description: 'Track record of successful AI transformations across industries'
    },
    {
      icon: Users,
      title: 'Partnership Approach',
      description: 'We work closely with your team to ensure knowledge transfer'
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'Cutting-edge AI technologies applied to real business challenges'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-blue-900 mb-8">
              Leading the AI Revolution
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              At SPL Digital, we don't just implement AI solutions—we transform how businesses operate. 
              Our team of AI experts combines deep technical knowledge with strategic business insight to 
              deliver solutions that drive real, measurable results.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              From Fortune 500 companies to innovative startups, we've helped organizations across 
              industries harness the power of artificial intelligence to automate processes, enhance 
              decision-making, and unlock new growth opportunities.
            </p>
            
            <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6 rounded-xl border border-blue-100">
              <p className="text-blue-900 font-semibold text-lg italic">
                "Our mission is to democratize AI transformation, making cutting-edge technology 
                accessible and profitable for businesses of all sizes."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div 
                  key={value.title} 
                  className="p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-teal-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-900 to-blue-800 rounded-2xl p-12 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">5+</div>
              <div className="text-blue-200">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">250+</div>
              <div className="text-blue-200">Projects Delivered</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-200">Industries Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-200">Client Retention</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;