
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-gray-900 border-t border-gray-800">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gradient mb-4">Let's Work Together</h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities and interesting projects. 
            Feel free to reach out if you'd like to collaborate!
          </p>
        </div>

        <div className="flex justify-center items-center gap-2 text-gray-500">
          <span>Built with</span>
          <Heart size={16} className="text-red-500" />
          <span>using React & Tailwind CSS</span>
        </div>

        <div className="mt-4 text-gray-600 text-sm">
          © 2024 Your Name. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
