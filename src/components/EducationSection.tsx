
import { GraduationCap, Calendar, BookOpen } from 'lucide-react';

const coursework = [
  'Client-Side Web Programming',
  'Mobile Web Programming',
  'Server-Side Web Programming',
  'Data Structures & Algorithms',
  'Database Theory (SQL)',
  'Cloud Computing (Azure)',
  'Intro to Intelligent Systems (AI)',
  'Software Quality & Testing',
];

const EducationSection = () => {
  return (
    <section id="education" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Education</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-xl mx-auto">
            Academic foundation that shaped my technical and analytical skills.
          </p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-blue-500/60 transition-all duration-300 overflow-hidden">
          {/* Top accent */}
          <div className="h-0.5 bg-gradient-primary" />

          <div className="p-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-600/20 rounded-xl border border-blue-500/30 shrink-0">
                  <GraduationCap size={28} className="text-blue-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Mohawk College</h3>
                  <p className="text-gradient font-semibold mt-0.5">
                    Diploma – Computer Systems: Software Development
                  </p>
                  <div className="flex items-center gap-2 text-gray-400 mt-2">
                    <Calendar size={14} />
                    <span className="text-sm">Sept. 2022 – Dec. 2024</span>
                    <span className="text-gray-600">•</span>
                    <span className="text-sm">Hamilton, ON</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Coursework */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen size={16} className="text-blue-400" />
                <h4 className="text-sm font-semibold uppercase tracking-widest text-blue-400">Relevant Coursework</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1.5 bg-gray-700/60 text-gray-300 border border-gray-600 rounded-lg text-sm hover:border-blue-500/50 hover:text-white transition-colors duration-200"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
