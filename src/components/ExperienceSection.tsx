
import { Briefcase, Calendar } from 'lucide-react';

const ExperienceSection = () => {
  const experiences = [
    {
      position: "Full-Stack Developer",
      company: "Moldavite Business Booster",
      period: "08/2025 - Present",
      responsibilities: [
        "Develop and maintain client websites and web applications using WordPress, Elementor, and modern JavaScript frameworks, managing repositories with GitHub and deploying applications on Vercel.",
        "Work with Supabase and PostgreSQL databases, writing SQL queries and scripts to create, modify, and manage application data.",
        "Generate monthly project and performance reports, documenting progress, analytics insights, and client deliverables.",
        "Manage Google Ads and Facebook Ads campaigns, including audience targeting, keyword strategy, and monitoring engagement and conversion metrics.",
        "Track marketing performance metrics such as traffic growth, engagement, and conversion rates, identifying trends and recommending improvements.",
        "Support SEO optimization by analyzing website keywords, updating metadata, improving site structure, and publishing weekly blog posts to increase organic search visibility.",
        "Provide technical support and customer service, troubleshooting issues and ensuring timely communication and resolution.",
        "Maintain documentation for project updates, campaign performance, and development progress.",

      ]
    },
    {
      position: "Full-stack AI Engineer (Intern)",
      company: "Brave Career",
      period: "01/2025 - 04/2025",
      responsibilities: [
        "Enhanced the user experience by redesigning UI components and improving the interface for better usability, which led to a 7% increase in sign-ups and optimizing existing functionality using TypeScript, Next.js, and Supabase. ",
        "Developed AI-driven mock interview modules, collaborated with product managers and data scientists, built the features end-to-end, ensuring real-time updates and efficient data handling.",
        "Automated data processing by developing a Python (Pandas) script to build an ETL pipeline that efficiently ingests data from Notion to Supabase. ",
      ]
    },
    {
      position: "Data Analyst (co-op)",
      company: "Procor Limited",
      period: "02/2024 – 05/2024",
      responsibilities: [
        "Transformed over 100 manual PDF forms into interactive digital forms using Adobe Acrobat tools and JS Editor, enabling seamless data entry on iPads, reducing paper usage by 90%, and utilizing OOP and JavaScript.",
        "Collaborated with a team to implement dynamic, dependency-driven form fields using Adobe Acrobat and JavaScript, enhancing user experience and ensuring accurate data mapping across workflows.",
        "Analyzed, troubleshooted, tested, and automated electronic documents to store only essential data fields from submitted forms, significantly reducing storage requirements and improving data retrieval accuracy.",
      ]
    },
    {
      position: "ML Research Assistant (Intern)",
      company: "McMaster Automotive Resource Centre",
      period: "05/2023 – 12/2023",
      responsibilities: [
        "Preprocessed and annotated large datasets, including fisheye camera frames and GPS data, for use in LSTM and RNN models to enhance pedestrian safety at intersections.",
        "Brainstormed and deployed mathematical formulas to identify and track surrounding vehicles in a driver's field of view, creating a dataset for autonomous driving systems to improve situational awareness.",
        "Trained deep learning models for speed and trajectory prediction, leveraging Python, MongoDB, and Google My Maps, while self-learning advanced ML techniques to optimize model performance.",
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
