
const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="relative">
            <div className="relative z-10 bg-gradient-primary p-1 rounded-2xl">
              <img
                src={'/assets/photo.jpg'}
                alt="Profile"
                className="w-full h-auto rounded-2xl"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-primary blur-xl opacity-30 rounded-2xl"></div>
          </div>

          {/* About Content */}
          <div className="space-y-6">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-gradient">The Journey</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                My journey into tech began with a curiosity for how things work and a desire to design and develop 
                websites for clients as a freelancer, which gave me a strong foundation in front-end design and user experience. 
                That creative beginning soon evolved into a deeper technical passion, leading me to explore full-stack development, 
                machine learning, and AI integration. From transforming paper-heavy processes into smart digital workflows at Procor 
                to building AI-led interview platforms at Brave Career, each step has taught me how to blend functionality with innovation. 
                I've always been drawn to work that challenges me and makes a real-world impact.
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-gradient">What Drives Me</h3>
              <p className="text-gray-300 leading-relaxed">
                What drives me is the thrill of solving meaningful problems through code and continuously
                pushing the boundaries of what’s possible. I’m passionate about turning complex challenges
                into elegant solutions — whether it’s automating workflows, enhancing user interfaces,
                or applying AI to improve everyday tools. I thrive in fast-paced, collaborative environments
                where I can learn from others, contribute original ideas, and iterate quickly.
                I'm particularly inspired by the intersection of human-centered design and emerging
                technologies, and I love working on projects that combine technical depth with user value.
                For me, it's not just about writing code — it's about building things that matter.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL'].map((skill) => (
                <div key={skill} className="bg-gray-800/30 rounded-lg p-3 text-center border border-gray-700 hover:border-blue-500 transition-colors">
                  <span className="text-sm font-medium text-gray-300">{skill}</span>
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
