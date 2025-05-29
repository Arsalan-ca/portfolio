
import { Download, Eye } from 'lucide-react';

const ResumeSection = () => {
  return (
    <section id="resume" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="text-gradient">Resume</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Download my complete resume or view it below to learn more about my background and experience.
          </p>
        </div>

        {/* Resume Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-3 px-8 py-4 bg-gradient-primary hover:opacity-90 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
          >
            <Download size={20} />
            Download PDF
          </a>
          <button className="flex items-center gap-3 px-8 py-4 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg transition-colors font-semibold">
            <Eye size={20} />
            View Online
          </button>
        </div>

        {/* Resume Preview */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gray-100 p-4 border-b">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="ml-4 text-gray-600 text-sm">Resume.pdf</span>
            </div>
          </div>
          
          {/* Resume Content Preview */}
          <div className="p-8 text-gray-900 min-h-[600px]">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Your Name</h1>
              <p className="text-lg text-gray-600">Full-Stack Developer</p>
              <div className="flex justify-center gap-4 mt-2 text-sm text-gray-500">
                <span>email@yourname.com</span>
                <span>•</span>
                <span>(555) 123-4567</span>
                <span>•</span>
                <span>github.com/yourusername</span>
              </div>
            </div>

            <div className="grid gap-6">
              {/* Summary */}
              <section>
                <h2 className="text-xl font-bold mb-3 pb-1 border-b-2 border-gray-300">Summary</h2>
                <p className="text-gray-700 leading-relaxed">
                  Passionate full-stack developer with 5+ years of experience building scalable web applications. 
                  Proficient in modern JavaScript frameworks, cloud technologies, and agile development practices.
                </p>
              </section>

              {/* Skills */}
              <section>
                <h2 className="text-xl font-bold mb-3 pb-1 border-b-2 border-gray-300">Technical Skills</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Frontend:</strong> React, TypeScript, Tailwind CSS, Vue.js
                  </div>
                  <div>
                    <strong>Backend:</strong> Node.js, Python, Express, FastAPI
                  </div>
                  <div>
                    <strong>Databases:</strong> PostgreSQL, MongoDB, Redis
                  </div>
                  <div>
                    <strong>Tools:</strong> Git, Docker, AWS, Vercel
                  </div>
                </div>
              </section>

              {/* Education */}
              <section>
                <h2 className="text-xl font-bold mb-3 pb-1 border-b-2 border-gray-300">Education</h2>
                <div>
                  <strong>Bachelor of Science in Computer Science</strong><br />
                  <span className="text-gray-600">University Name • 2018</span>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
