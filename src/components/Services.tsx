import React from 'react';
import { Search, Code, TrendingUp } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Search,
      title: 'Consult',
      description: 'Audit processes and identify AI opportunities',
      benefits: [
        'Comprehensive AI readiness assessment',
        'Custom roadmap for AI integration',
        'ROI analysis and risk evaluation'
      ],
      gradient: 'from-blue-50 to-blue-100',
      iconColor: 'text-blue-900'
    },
    {
      icon: Code,
      title: 'Develop & Implement',
      description: 'Build and deploy tailored AI solutions',
      benefits: [
        'Custom AI solution development',
        'Seamless integration with existing systems',
        'Comprehensive testing and validation'
      ],
      gradient: 'from-teal-50 to-teal-100',
      iconColor: 'text-teal-600'
    },
    {
      icon: TrendingUp,
      title: 'Grow',
      description: 'Optimize and scale for sustained success',
      benefits: [
        'Performance monitoring and optimization',
        'Scaling strategies for business growth',
        'Ongoing support and maintenance'
      ],
      gradient: 'from-blue-50 to-teal-50',
      iconColor: 'text-blue-900'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-blue-900 mb-6">
            Our Proven Framework
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We transform businesses through a strategic 3-step approach that ensures successful AI adoption and measurable results
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.title}
                className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="flex items-center justify-center w-16 h-16 bg-white rounded-xl shadow-md mr-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent size={32} className={service.iconColor} />
                    </div>
                    <div className="flex items-center text-sm font-semibold text-gray-500">
                      <span className="w-8 h-8 bg-blue-900 text-white rounded-full flex items-center justify-center mr-2">
                        {index + 1}
                      </span>
                      Step {index + 1}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700 text-sm leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-4">
            {[1, 2, 3].map((step, index) => (
              <React.Fragment key={step}>
                <div className="w-12 h-12 bg-blue-900 text-white rounded-full flex items-center justify-center font-bold">
                  {step}
                </div>
                {index < 2 && (
                  <div className="w-8 h-0.5 bg-gradient-to-r from-blue-900 to-teal-500"></div>
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="text-gray-600 mt-4">End-to-end AI transformation in three strategic steps</p>
        </div>
      </div>
    </section>
  );
};

export default Services;