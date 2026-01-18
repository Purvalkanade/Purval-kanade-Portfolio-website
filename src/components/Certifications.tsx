import { Award, CheckCircle } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: 'Python Development Certification',
      issuer: 'Professional Certification Body',
      description: 'Comprehensive Python programming certification covering core concepts, data structures, and application development.',
    },
    {
      title: 'Complete Web Development Certification',
      issuer: 'Web Development Institute',
      description: 'Full-stack web development certification including HTML, CSS, JavaScript, React, Node.js, and database management.',
    },
    {
      title: 'Tata Gen-AI Internship Certification',
      issuer: 'Tata Technologies',
      description: 'Specialized certification in AI code evaluation, quality assessment, and modern development practices.',
    },
  ];

  return (
    <section
      id="certifications"
      className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Certifications & Achievements
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Continuous learning and professional development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg group-hover:scale-110 transition-transform">
                  <Award className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-primary-600 dark:text-primary-400 font-semibold mb-3">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {cert.description}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400">
                <CheckCircle className="w-4 h-4" />
                <span className="font-medium">Verified Certification</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Award className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Commitment to Excellence
              </h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
              I believe in continuous learning and staying updated with the latest technologies and best practices in software development. These certifications represent my dedication to professional growth and technical excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
