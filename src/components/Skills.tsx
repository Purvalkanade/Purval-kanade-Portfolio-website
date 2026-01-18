import { Code2, Layers, Database, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code2 className="w-6 h-6" />,
      skills: ['JavaScript', 'TypeScript', 'Python', 'C'],
    },
    {
      title: 'Frameworks & Libraries',
      icon: <Layers className="w-6 h-6" />,
      skills: ['React.js', 'Next.js', 'Node.js', 'Tailwind CSS'],
    },
    {
      title: 'Databases',
      icon: <Database className="w-6 h-6" />,
      skills: ['PostgreSQL', 'MongoDB', 'Redis'],
    },
    {
      title: 'Tools & Platforms',
      icon: <Wrench className="w-6 h-6" />,
      skills: ['Docker', 'Git', 'GitHub', 'Vercel'],
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="group flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-300 cursor-pointer"
                  >
                    <div className="w-2 h-2 bg-primary-600 dark:bg-primary-400 rounded-full group-hover:scale-150 transition-transform"></div>
                    <span className="text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 font-medium transition-colors">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white dark:bg-gray-900 rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              2+
            </div>
            <div className="text-gray-600 dark:text-gray-400 font-medium">
              Years Experience
            </div>
          </div>
          <div className="text-center p-8 bg-white dark:bg-gray-900 rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              15+
            </div>
            <div className="text-gray-600 dark:text-gray-400 font-medium">
              Projects Completed
            </div>
          </div>
          <div className="text-center p-8 bg-white dark:bg-gray-900 rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              30%
            </div>
            <div className="text-gray-600 dark:text-gray-400 font-medium">
              Performance Boost
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
