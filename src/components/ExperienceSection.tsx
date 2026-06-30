
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    position: "Full-Stack Developer & Client Communications",
    company: "Moldavite Business Booster",
    period: "Aug. 2025 – Present",
    type: "Part-Time",
    responsibilities: [
      "Serve as the primary point of contact for multiple clients across different industries, translating technical plans and progress into clear, audience-appropriate updates.",
      "Produce visual and written content (Canva, Photoshop, CapCut) for client websites, social media, and ad campaigns, tailoring tone and messaging to each client's industry.",
      "Run Meta and Google Ads campaigns, refining keywords, targeting, and creative based on performance data.",
      "Build and deploy client websites using Next.js, GitHub, and Vercel; write weekly SEO blog content to support organic visibility.",
      "Generate monthly reports translating technical and marketing progress into client-facing summaries.",
    ],
  },
  {
    position: "Full-Stack AI Engineer",
    company: "Brave Career",
    period: "Jan. 2025 – Apr. 2025",
    type: "Intern",
    responsibilities: [
      "Designed and built an AI-powered mock interview platform, including persona-based interviewer characters (technical, HR, marketing) using prompt design with the OpenAI API.",
      "Built the end-to-end flow: resume and job posting ingestion, dynamic question generation, voice-agent transcription, and AI-driven evaluation of candidate answers against defined criteria.",
      "Improved client-facing onboarding flows, increasing user sign-ups by 7%.",
      "Implemented automated testing with Cypress and maintained internal documentation for the AI evaluation workflows.",
    ],
  },
  {
    position: "Data Analyst",
    company: "Procor Limited",
    period: "Feb. 2024 – May 2024",
    type: "Co-op",
    responsibilities: [
      "Developed dynamic form logic using JavaScript and Adobe APIs to automate data validation and field mapping across 100+ client-facing forms.",
      "Worked directly with end-users to gather requirements, troubleshoot issues, and deliver solutions.",
    ],
  },
  {
    position: "AI Research Assistant",
    company: "McMaster Automotive Resource Centre",
    period: "May 2023 – Dec. 2023",
    type: "Intern",
    responsibilities: [
      "Worked with Cubic Transportation Systems (London, UK) on an AI research project analyzing intersection camera data to improve pedestrian safety.",
      "Extracted vehicle position, speed, and path data from traffic camera footage and prepared structured datasets to feed an LLM-based analysis model.",
      "Onboarded onto an existing internal platform, learning the codebase to extract and process relevant data.",
      "Presented progress and findings in bi-weekly briefings to senior Cubic stakeholders, translating technical data work into clear updates for a non-technical enterprise audience.",
    ],
  },
  {
    position: "Web Designer / Developer",
    company: "Freelance",
    period: "May 2022 – Dec. 2024",
    type: "Self-employed",
    responsibilities: [
      "Delivered 40+ website implementations for clients using WordPress, Shopify, and Wix.",
      "Coordinated with clients to gather requirements, set expectations, and provide post-launch training and support.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 px-4 bg-gray-800/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            My professional journey building impactful solutions and growing as a developer.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-cyan-500" />

          {experiences.map((exp, index) => (
            <div key={index} className="relative mb-10 md:mb-14">
              {/* Timeline dot */}
              <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900 z-10" />

              {/* Card */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-blue-500/60 transition-all duration-300">
                  {/* Header */}
                  <div className="mb-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-lg font-bold text-gradient leading-snug">{exp.position}</h3>
                      <span className="shrink-0 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-600/20 text-blue-300 border border-blue-500/20 mt-0.5">
                        {exp.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                      <Briefcase size={14} className="shrink-0" />
                      <span className="text-sm font-medium">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <Calendar size={14} className="shrink-0" />
                      <span className="text-xs">{exp.period}</span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-gray-300">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0" />
                        <span className="text-sm leading-relaxed">{r}</span>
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
