import { Briefcase, TrendingUp, CheckCircle } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Freelance Full-Stack Developer',
      company: 'Fiverr',
      period: 'May 2023 – Present',
      achievements: [
        {
          text: 'Built responsive web applications using ReactJS, JavaScript, and Tailwind CSS',
          metric: '25% improvement in UI efficiency and responsiveness',
        },
        {
          text: 'Developed backend logic and RESTful APIs using Node.js',
          metric: '20% increase in request handling efficiency',
        },
        {
          text: 'Used Docker and Git/GitHub for clean workflows',
          metric: '30% reduction in debugging and deployment issues',
        },
      ],
    },
    {
      title: 'Software Engineer Intern',
      company: 'Tata Gen-AI',
      period: 'Aug 2025 – Sept 2025',
      achievements: [
        {
          text: 'Evaluated AI-generated and human-written code using Python and JavaScript',
          metric: '20% improvement in code quality and logical accuracy',
        },
        {
          text: 'Enhanced code readability and maintainability',
          metric: '30% better code standards',
        },
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Building impactful solutions and delivering measurable results
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary-600 to-cyan-600"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="flex-1"></div>

                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 -translate-y-4 items-center justify-center">
                  <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center shadow-lg z-10">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="p-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg md:hidden">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-primary-600 dark:text-primary-400 font-semibold mb-1">
                          {exp.company}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-500 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          {exp.period}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {exp.achievements.map((achievement, achIndex) => (
                        <div
                          key={achIndex}
                          className="border-l-2 border-primary-600 dark:border-primary-400 pl-4"
                        >
                          <div className="flex items-start gap-2 mb-2">
                            <CheckCircle className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" />
                            <p className="text-gray-700 dark:text-gray-300">
                              {achievement.text}
                            </p>
                          </div>
                          <div className="ml-7 inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
                            {achievement.metric}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
