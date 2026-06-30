
const skillCategories = [
  {
    label: 'AI & Development',
    color: 'blue',
    skills: ['LLM API (OpenAI)', 'Prompt Design', 'React', 'Next.js', 'TypeScript', 'Python', 'SQL'],
  },
  {
    label: 'Databases & Cloud',
    color: 'cyan',
    skills: ['PostgreSQL', 'Supabase', 'Firebase', 'AWS', 'GCP', 'Azure', 'Vercel'],
  },
  {
    label: 'Content & Comms',
    color: 'purple',
    skills: ['SEO Blog Writing', 'Client Documentation', 'Stakeholder Presentations', 'Canva', 'Photoshop', 'CapCut'],
  },
  {
    label: 'Marketing & Tools',
    color: 'green',
    skills: ['Meta Ads', 'Google Ads', 'Git / GitHub', 'Cypress', 'Expo', 'VS Code'],
  },
];

const colorMap: Record<string, string> = {
  blue: 'bg-blue-600/20 text-blue-300 border-blue-500/30',
  cyan: 'bg-cyan-600/20 text-cyan-300 border-cyan-500/30',
  purple: 'bg-purple-600/20 text-purple-300 border-purple-500/30',
  green: 'bg-green-600/20 text-green-300 border-green-500/30',
};

const labelColorMap: Record<string, string> = {
  blue: 'text-blue-400',
  cyan: 'text-cyan-400',
  purple: 'text-purple-400',
  green: 'text-green-400',
};

const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            AI developer and technical communicator — bridging technical depth with clear storytelling.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Profile Image */}
          <div className="relative">
            <div className="relative z-10 bg-gradient-primary p-0.5 rounded-2xl">
              <img
                src="/assets/photo.jpg"
                alt="Mohammad (Arsalan) Moaddeli"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-primary blur-2xl opacity-20 rounded-2xl -z-10" />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-3 text-gradient">The Journey</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                My journey began freelancing — designing and building websites for 40+ clients — which gave me a
                strong foundation in front-end and UX. That evolved into full-stack development, machine
                learning, and AI integration. From transforming paper-heavy workflows at Procor using Adobe APIs
                to building AI-led interview platforms at Brave Career using OpenAI, each step has sharpened
                my ability to blend functionality with innovation.
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-3 text-gradient">What Drives Me</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                The thrill of solving meaningful problems through code — and the equally important challenge of
                communicating that work clearly. I bridge technical and business audiences in fast-moving
                environments, turning complex AI/data work into decisions that create real-world impact.
              </p>
            </div>

            {/* Skill categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillCategories.map((cat) => (
                <div
                  key={cat.label}
                  className="bg-gray-800/40 rounded-xl p-4 border border-gray-700"
                >
                  <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${labelColorMap[cat.color]}`}>
                    {cat.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium border ${colorMap[cat.color]}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
