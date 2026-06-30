
import { useState, useRef, useEffect } from 'react';
import { Send, Terminal } from 'lucide-react';

const suggestions = [
  'What are your skills?',
  'Tell me about your experience',
  'What projects have you built?',
  'Are you open to hire?',
];

const ChatSection = () => {
  const [messages, setMessages] = useState([
    { type: 'system', content: 'Hello! I\'m Arsalan\'s portfolio assistant. Ask me about his skills, experience, or projects.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { type: 'user', content: text }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'bot', content: generateResponse(text) }]);
      setIsTyping(false);
    }, 1200);
  };

  const generateResponse = (question: string) => {
    const q = question.toLowerCase();
    if (q.includes('skill') || q.includes('technology') || q.includes('tech')) {
      return "I work across AI/LLM integration (OpenAI API, prompt design), full-stack development (React, Next.js, TypeScript, Python, SQL), databases (PostgreSQL, Supabase, Firebase), cloud (AWS, GCP, Azure, Vercel), and content/marketing (SEO, Meta/Google Ads, Canva, Photoshop).";
    }
    if (q.includes('experience') || q.includes('work')) {
      return "I've worked as a Full-Stack AI Engineer intern at Brave Career (built an AI mock interview platform with OpenAI), a Data Analyst at Procor, an AI Research Assistant at McMaster MARC, and as a freelance web developer delivering 40+ sites. Currently at Moldavite Business Booster.";
    }
    if (q.includes('project')) {
      return "Notable projects include a Fitness Coaching App (Expo + Supabase, in progress), an AI candidate search engine built at a hackathon using OpenAI embeddings, a Travel Wishlist App in React Native, and an AI-powered Discord FAQ bot. Check the Projects section below!";
    }
    if (q.includes('contact') || q.includes('hire') || q.includes('open')) {
      return "Absolutely! I'm open to new opportunities. Reach me at arsalanmod2003@gmail.com or connect on LinkedIn — links are in the nav bar.";
    }
    if (q.includes('education') || q.includes('degree') || q.includes('school')) {
      return "I'm studying Computer Science at McMaster University, with a focus on software engineering and machine learning.";
    }
    return "Great question! Feel free to ask about my skills, experience, projects, or how we can work together.";
  };

  return (
    <section id="chat" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-5xl mx-auto w-full text-center">
        {/* Headline */}
        <div className="mb-4">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-blue-600/20 text-blue-300 border border-blue-500/30 mb-6">
            Available for opportunities
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
          <span className="text-gradient">AI Developer</span>
          <br />
          <span className="text-white">&amp; Technical Communicator</span>
        </h1>
        <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
          Building AI-driven applications and translating complex technical work
          into real-world impact. Ask me anything below.
        </p>

        {/* Terminal Chat */}
        <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden border border-gray-700 shadow-2xl shadow-black/50">
          {/* Terminal title bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <div className="flex items-center gap-2 ml-3">
              <Terminal size={14} className="text-gray-400" />
              <span className="text-gray-400 font-mono text-xs">arsalan@portfolio ~ </span>
            </div>
          </div>

          {/* Messages */}
          <div className="bg-gray-950 h-72 overflow-y-auto p-4 space-y-3 text-left">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                {message.type !== 'user' && (
                  <span className="text-green-400 font-mono text-xs mr-2 mt-1 shrink-0">$</span>
                )}
                <div className={`max-w-xs lg:max-w-md px-3 py-2 rounded-lg font-mono text-sm leading-relaxed ${
                  message.type === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : message.type === 'system'
                    ? 'bg-gray-800 text-green-400'
                    : 'bg-gray-800 text-gray-200 rounded-bl-none'
                }`}>
                  {message.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <span className="text-green-400 font-mono text-xs mr-2 mt-1">$</span>
                <div className="bg-gray-800 text-gray-400 px-3 py-2 rounded-lg font-mono text-sm">
                  <span className="inline-flex gap-1">
                    <span className="animate-bounce [animation-delay:0ms]">.</span>
                    <span className="animate-bounce [animation-delay:150ms]">.</span>
                    <span className="animate-bounce [animation-delay:300ms]">.</span>
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="bg-gray-900 border-t border-gray-700 p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
              placeholder="Ask something..."
              className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white font-mono text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim()}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed px-4 py-2 rounded-lg transition-colors"
            >
              <Send size={16} className="text-white" />
            </button>
          </div>
        </div>

        {/* Suggestion chips */}
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white border border-gray-700 hover:border-blue-500 transition-all duration-200"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChatSection;
