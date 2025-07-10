
import { ExternalLink, Github } from 'lucide-react';

const ProjectsSection = () => {
  const projects = [
    {
      name: "10X AI Engineer Hackathon 🚀",
      description: "An AI-powered candidate search engine built to help hiring managers, employers, and startup founders discover top talent faster and smarter.",
      technologies: ["React", "Next.js", "Supabase (PostgreSQL)", "Vercel"],
      github: "https://github.com/Arsalan-ca/ai-engineer-hackathon",
      live: "https://ai-engineer-hackathon.vercel.app/",
      testimonial: "This platform increased our hiring by 15% and streamlined our entire business process."
    },
    {
      name: "ArtTherapy Assistant",
      description: "A collaborative project management tool with real-time updates and team collaboration features.",
      technologies: ["TypeScript", "React", "Express", "MongoDB"],
      github: "https://github.com/Arsalan-ca/ArtTherapy-Assistant",
      live: "https://taskmanager-demo.com",
      testimonial: "The intuitive interface and powerful features made our team 40% more productive."
    },
    {
      name: "Travel Wishlist App",
      description: "The Travel Wishlist App is a full-stack application designed to help users manage and organize their travel destinations.",
      technologies: ["React Native", "Express.js", "SQLite", "API: Axios"],
      github: "https://github.com/Arsalan-ca/Travel-Wish-List",
      testimonial: "The insights provided by this dashboard helped us make data-driven decisions that saved our company $100K annually."
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gray-800/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Here are some of the projects I've built that showcase my skills and the impact they've made.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 group"
            >
              {/* Project Header */}
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-2 group-hover:text-gradient transition-all duration-300">
                  {project.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <blockquote className="mb-6 p-4 bg-gray-900/50 rounded-lg border-l-4 border-blue-500">
                <p className="text-gray-300 text-sm italic">"{project.testimonial}"</p>
              </blockquote>

              {/* Links */}
              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex-1 justify-center"
                >
                  <Github size={16} />
                  <span className="text-sm">Code</span>
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex-1 justify-center"
                  >
                    <ExternalLink size={16} />
                    <span className="text-sm">Live</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
