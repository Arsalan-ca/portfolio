
import { ExternalLink, Code2, Wrench } from 'lucide-react';

const projects = [
  {
    name: "Fitness Coaching App",
    emoji: "💪",
    status: "In Progress",
    description: "A freemium mobile app for logging workouts and tracking activity, with a coach-client workflow: coaches create and assign plans, clients submit progress, coaches review and deliver feedback.",
    technologies: ["Expo", "React Native", "Supabase", "PostgreSQL"],
    github: null,
    live: null,
    highlight: "Role-based access (coach, client, solo user) with a full security review on auth and data access rules.",
  },
  {
    name: "10X AI Engineer Hackathon",
    emoji: "🚀",
    status: null,
    description: "AI-powered candidate search engine using OpenAI embeddings and Supabase, enabling natural language queries and structured filters to return the top 5 most relevant candidates instantly.",
    technologies: ["Next.js", "React", "TypeScript", "OpenAI", "Supabase", "Vercel"],
    github: "https://github.com/Arsalan-ca/ai-engineer-hackathon",
    live: "https://ai-engineer-hackathon.vercel.app/",
    highlight: "Deployed on Vercel with CI/CD from GitHub; real-time semantic similarity matching.",
  },
  {
    name: "Travel Wishlist App",
    emoji: "✈️",
    status: null,
    description: "Full-stack travel planning app for CRUD management of destinations, costs, and priorities. Responsive mobile-first UI with RESTful API endpoints for seamless frontend–backend data handling.",
    technologies: ["React Native", "Express.js", "SQLite", "Axios"],
    github: "https://github.com/Arsalan-ca/Travel-Wish-List",
    live: null,
    highlight: "Mobile-first responsive UI with offline-friendly SQLite storage.",
  },
  {
    name: "FAQ Bot Plus",
    emoji: "🤖",
    status: null,
    description: "AI-powered Discord bot using NLP (spaCy), regex, and fuzzy matching for accurate, context-aware Q&A. Integrates Google Search/Maps API for location queries.",
    technologies: ["Python", "spaCy", "NLP", "Discord API", "Google Maps API"],
    github: "https://github.com/Arsalan-ca/faq-bot-plus",
    live: null,
    highlight: "Modular architecture for easy knowledge base customization.",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-4 bg-gray-800/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Projects that showcase my skills and the impact they've made.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-blue-500/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/20 flex flex-col overflow-hidden"
            >
              {/* Top accent bar */}
              <div className="h-0.5 w-0 group-hover:w-full bg-gradient-primary transition-all duration-500 ease-out" />

              <div className="p-6 flex flex-col flex-1">
                {/* Header row */}
                <div className="flex items-start justify-between mb-3">
                  <span className="text-2xl">{project.emoji}</span>
                  <div className="flex items-center gap-2">
                    {project.status && (
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/25">
                        <Wrench size={10} />
                        {project.status}
                      </span>
                    )}
                    <span className="text-xs font-mono text-gray-600 font-bold">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* Title & description */}
                <h3 className="text-lg font-bold mb-2 text-white group-hover:text-gradient transition-all duration-300">
                  {project.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-3">
                  {project.description}
                </p>

                {/* Highlight callout */}
                <p className="text-xs text-blue-300/80 italic mb-4 pl-3 border-l-2 border-blue-500/40">
                  {project.highlight}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-blue-600/15 text-blue-300 border border-blue-500/20 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-2 mt-auto">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex-1 text-sm"
                    >
                      <Code2 size={14} />
                      Code
                    </a>
                  ) : (
                    <span className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-800 text-gray-600 rounded-lg flex-1 text-sm cursor-not-allowed">
                      <Code2 size={14} />
                      Private
                    </span>
                  )}
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors flex-1 text-sm"
                    >
                      <ExternalLink size={14} />
                      Live
                    </a>
                  ) : (
                    <span className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-800 text-gray-600 rounded-lg flex-1 text-sm cursor-not-allowed">
                      <ExternalLink size={14} />
                      No demo
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
