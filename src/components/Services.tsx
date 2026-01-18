import { Laptop, Layout, Server, Gauge, GitBranch } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Laptop className="w-8 h-8" />,
      title: 'Full-Stack Web Development',
      description:
        'End-to-end application development from concept to deployment, building scalable and maintainable solutions.',
      features: ['Custom Web Applications', 'Database Design', 'API Integration', 'Cloud Deployment'],
    },
    {
      icon: <Layout className="w-8 h-8" />,
      title: 'Frontend Development',
      description:
        'Creating beautiful, responsive, and high-performance user interfaces with modern frameworks and best practices.',
      features: ['React.js Development', 'Responsive Design', 'UI/UX Implementation', 'Component Libraries'],
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: 'Backend & API Development',
      description:
        'Building robust, scalable backend systems and RESTful APIs with Node.js and modern technologies.',
      features: ['RESTful APIs', 'Database Management', 'Authentication Systems', 'Server Architecture'],
    },
    {
      icon: <Gauge className="w-8 h-8" />,
      title: 'Performance Optimization',
      description:
        'Improving application speed, efficiency, and user experience through optimization techniques.',
      features: ['Load Time Reduction', 'Code Optimization', 'Caching Strategies', 'Performance Audits'],
    },
    {
      icon: <GitBranch className="w-8 h-8" />,
      title: 'Deployment & Version Control',
      description:
        'Professional deployment workflows and version control management for reliable software delivery.',
      features: ['Git/GitHub', 'Docker Containerization', 'CI/CD Pipelines', 'Vercel Deployment'],
    },
  ];

  return (
    <section
      id="services"
      className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Services I Offer
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Comprehensive development services to bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="p-4 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg inline-flex mb-4 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                  >
                    <div className="w-1.5 h-1.5 bg-primary-600 dark:bg-primary-400 rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-primary-600 to-cyan-600 rounded-xl p-8 text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-3">Ready to Start Your Project?</h3>
            <p className="mb-6 text-white/90 max-w-2xl">
              Let's collaborate to build something amazing together. I'm here to help turn your vision into reality.
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="px-8 py-3 bg-white text-primary-600 hover:bg-gray-100 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
