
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
            href="/assets/M-Moaddeli-Resume.pdf"
            download
            className="flex items-center gap-3 px-8 py-4 bg-gradient-primary hover:opacity-90 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
          >
            <Download size={20} />
            Download PDF
          </a>
          {/* <button className="flex items-center gap-3 px-8 py-4 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg transition-colors font-semibold">
            <Eye size={20} />
            View Online
          </button> */}
           <a
    href="/assets/M-Moaddeli-Resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-3 px-8 py-4 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg transition-colors font-semibold"
  >
    <Eye size={20} />
    View Online
  </a>
        </div>

        {/* <div className="aspect-[8.5/11] w-full max-w-4xl mx-auto max-h-[50vh]">
          <iframe
            className="w-full h-full border rounded-lg shadow-lg"
            src="/assets/M-Moaddeli-Resume.pdf"
            title="Resume"
            frameBorder="0"
          ></iframe>
        </div> */}
      </div>
    </section>
  );
};

export default ResumeSection;
