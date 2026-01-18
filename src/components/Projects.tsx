import { ExternalLink, Zap, Package } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Urban Outfitters – Fashion E-Commerce',
      year: '2025',
      description:
        'Modern fashion e-commerce platform built with ReactJS featuring dynamic product catalogs, shopping cart functionality, and responsive design.',
      achievements: [
        'Improved page load speed by 25%',
        'Reusable UI components reduced code redundancy by 30%',
        'Responsive design optimized for all devices',
      ],
      techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'REST API'],
      link: 'https://urbano-outfitter.vercel.app/',
    },
    {
      title: 'Amazon Clone – E-Commerce Application',
      year: '2024',
      description:
        'Full-featured Amazon-style e-commerce application with product browsing, cart management, and checkout flow.',
      achievements: [
        'Responsive Amazon-style UI',
        'Dynamic product rendering and cart logic',
        'Improved interaction flow by 20%',
      ],
      techStack: ['React.js', 'JavaScript', 'CSS3', 'Firebase'],
      link: '#',
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Showcasing real-world applications with measurable impact
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-48 bg-gradient-to-br from-primary-500 to-cyan-500 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                <Package className="w-24 h-24 text-white/80 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 dark:bg-gray-900/90 rounded-full text-sm font-semibold text-gray-900 dark:text-white">
                  {project.year}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-2 mb-4">
                  {project.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-start gap-2">
                      <Zap className="w-4 h-4 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-1" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {achievement}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-all transform hover:scale-105"
                >
                  <span>View Project</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
