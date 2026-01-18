import { GraduationCap, Code, Lightbulb, TrendingUp } from 'lucide-react';

export default function About() {
  const education = [
    {
      degree: 'B.Tech in Electronics & Telecommunication Engineering',
      institution: 'D.N. Patel College of Engineering',
      year: '2025',
      icon: <GraduationCap className="w-6 h-6" />,
    },
    {
      degree: 'Diploma in Computer Engineering',
      institution: 'G.M.C Polytechnic, Shahada',
      year: '2022',
      icon: <GraduationCap className="w-6 h-6" />,
    },
  ];

  const highlights = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Passionate Developer',
      description: 'Deep love for crafting elegant and efficient web solutions',
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Problem Solver',
      description: 'Analytical mindset focused on solving complex technical challenges',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Continuous Learner',
      description: 'Always exploring new technologies and best practices',
    },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A dedicated full-stack developer passionate about building impactful web applications
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6 animate-slide-in">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              My Journey
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              I'm a passionate Full-Stack Software Developer with a strong foundation in web development
              and a keen eye for creating seamless user experiences. With over 2+ years of hands-on
              Freelancing experience, I've developed a deep understanding of both frontend and backend technologies.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              My journey in software development began with a fascination for how technology can solve
              real-world problems. I thrive on transforming complex requirements into elegant,
              efficient solutions that make a difference.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              I believe in writing clean, maintainable code and staying current with the latest
              industry trends and best practices. My goal is to continuously grow as a developer
              while contributing to meaningful projects that push the boundaries of what's possible
              on the web.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg">
                      {edu.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 mb-1">
                        {edu.institution}
                      </p>
                      <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                        {edu.year}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800/50 rounded-xl text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="inline-flex p-4 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full mb-4">
                {highlight.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {highlight.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
