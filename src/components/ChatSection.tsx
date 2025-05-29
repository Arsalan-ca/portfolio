
import { useState } from 'react';
import { Send, Monitor } from 'lucide-react';

const ChatSection = () => {
  const [messages, setMessages] = useState([
    { type: 'system', content: 'Welcome! Ask me about my skills, experience, or projects.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { type: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response based on keywords
    setTimeout(() => {
      const response = generateResponse(input);
      setMessages(prev => [...prev, { type: 'bot', content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  const generateResponse = (question: string) => {
    const q = question.toLowerCase();
    
    if (q.includes('skill') || q.includes('technology') || q.includes('tech')) {
      return "I'm proficient in JavaScript, TypeScript, React, Node.js, Python, and modern web technologies. I also work with databases like PostgreSQL and MongoDB.";
    }
    if (q.includes('experience') || q.includes('work')) {
      return "I have 5+ years of experience as a full-stack developer, working on everything from startups to enterprise applications.";
    }
    if (q.includes('project')) {
      return "I've built various projects including e-commerce platforms, SaaS applications, and mobile apps. Check out my Projects section below!";
    }
    if (q.includes('contact') || q.includes('hire')) {
      return "I'm always open to new opportunities! You can reach me through the social links or download my resume.";
    }
    return "That's a great question! Feel free to ask about my skills, experience, projects, or how we can work together.";
  };

  return (
    <section id="chat" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="text-gradient">Full-Stack</span>
          <br />
          Developer
        </h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Building modern web applications with cutting-edge technologies.
          Ask me anything about my work!
        </p>

        {/* Computer Monitor */}
        <div className="relative max-w-4xl mx-auto">
          {/* Monitor Stand */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-8 bg-gray-700 rounded-t-lg"></div>
          </div>
          <div className="flex justify-center mb-8">
            <div className="w-32 h-4 bg-gray-600 rounded-full"></div>
          </div>

          {/* Monitor Screen */}
          <div className="monitor-bezel rounded-3xl p-6 mx-auto max-w-3xl">
            <div className="bg-black rounded-2xl p-6 h-96 flex flex-col">
              {/* Chat Header */}
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-700">
                <Monitor size={20} className="text-green-400" />
                <span className="text-green-400 font-mono">developer@portfolio:~$</span>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                {messages.map((message, index) => (
                  <div key={index} className={`${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                    <div className={`inline-block max-w-xs lg:max-w-md px-3 py-2 rounded-lg font-mono text-sm ${
                      message.type === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : message.type === 'system'
                        ? 'bg-gray-700 text-green-400'
                        : 'bg-gray-800 text-gray-300'
                    }`}>
                      {message.content}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="text-left">
                    <div className="inline-block bg-gray-800 text-gray-300 px-3 py-2 rounded-lg font-mono text-sm">
                      <span className="animate-pulse">Typing...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about my skills, experience, or projects..."
                  className="flex-1 bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-blue-500"
                />
                <button
                  onClick={handleSend}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition-colors"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatSection;
