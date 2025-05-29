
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
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&h=600&fit=crop&crop=face"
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
                I'm a passionate full-stack developer with over 5 years of experience crafting 
                digital solutions that make a difference. My journey began with curiosity about 
                how websites work, and it evolved into a deep love for creating scalable, 
                user-centered applications.
              </p>
              <p className="text-gray-300 leading-relaxed">
                I specialize in modern JavaScript ecosystems, with expertise in React, Node.js, 
                and cloud technologies. I believe in writing clean, maintainable code and 
                staying up-to-date with the latest industry trends and best practices.
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-gradient">What Drives Me</h3>
              <p className="text-gray-300 leading-relaxed">
                I'm driven by the challenge of solving complex problems and the satisfaction 
                of seeing ideas come to life through code. Whether it's optimizing performance, 
                improving user experience, or building scalable architectures, I approach each 
                project with enthusiasm and attention to detail.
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
