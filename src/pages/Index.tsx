
import Navigation from '../components/Navigation';
import ChatSection from '../components/ChatSection';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import ResumeSection from '../components/ResumeSection';
import ExperienceSection from '../components/ExperienceSection';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <ChatSection />
      <AboutSection />
      <ProjectsSection />
      <ResumeSection />
      <ExperienceSection />
      <Footer />
    </div>
  );
};

export default Index;
