
import { Briefcase, Calendar } from 'lucide-react';

const ExperienceSection = () => {
  const experiences = [
    {
      position: "Senior Full-Stack Developer",
      company: "TechCorp Solutions",
      period: "2022 - Present",
      responsibilities: [
        "Led development of a microservices architecture serving 100K+ daily active users",
        "Mentored junior developers and established coding standards for the team",
        "Implemented CI/CD pipelines reducing deployment time by 70%",
        "Architected and built real-time features using WebSocket technology"
      ]
    },
    {
      position: "Full-Stack Developer",
      company: "Innovation Labs",
      period: "2020 - 2022",
      responsibilities: [
        "Developed and maintained 5+ client-facing web applications",
        "Collaborated with design team to implement pixel-perfect UI components",
        "Optimized database queries improving application performance by 40%",
        "Integrated third-party APIs including payment processors and analytics tools"
      ]
    },
    {
      position: "Frontend Developer",
      company: "StartupXYZ",
      period: "2019 - 2020",
      responsibilities: [
        "Built responsive web applications using React and modern CSS",
        "Worked directly with stakeholders to gather requirements and deliver solutions",
        "Implemented automated testing reducing bug reports by 60%",
        "Participated in agile development process and daily standups"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-gray-800/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            My professional journey building impactful solutions and growing as a developer.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-cyan-500"></div>

          {experiences.map((exp, index) => (
            <div key={index} className="relative mb-12 md:mb-16">
              {/* Timeline Dot */}
              <div className="absolute left-2 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900 z-10"></div>

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gradient mb-1">{exp.position}</h3>
                    <div className="flex items-center gap-2 text-gray-400 mb-2">
                      <Briefcase size={16} />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <Calendar size={16} />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2">
                    {exp.responsibilities.map((responsibility, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm leading-relaxed">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
