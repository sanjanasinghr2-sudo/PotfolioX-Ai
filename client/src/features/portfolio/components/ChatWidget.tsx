import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { chatbotApi } from '../api/chatbot.api';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatWidgetProps {
  portfolioId: string;
  theme: any;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  references?: string[];
}

export function ChatWidget({ portfolioId, theme }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'bot', text: 'Hi! I am the AI assistant for this portfolio. Ask me anything about my experience, skills, or projects!' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const response = await chatbotApi.ask(portfolioId, userMessage);
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        sender: 'bot', 
        text: response.data?.reply || 'I could not generate a response right now.',
        references: response.data?.references || []
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), sender: 'bot', text: 'I seem to have lost connection. Please try again.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const primaryColor = theme?.primaryColor || '#6366f1';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-80 md:w-96 h-[500px] max-h-[70vh] mb-4 bg-slate-950/95 backdrop-blur-2xl border border-slate-800 text-white shadow-2xl rounded-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 flex items-center justify-between border-b border-white/10 text-white" style={{ backgroundColor: primaryColor }}>
              <div className="flex items-center gap-2 font-bold text-sm">
                <Bot className="size-5" />
                AI Assistant
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-md transition-colors text-white">
                <X className="size-4" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-950">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-800 text-slate-200'}`}>
                      {msg.sender === 'user' ? <User className="size-4" /> : <Bot className="size-4" />}
                    </div>
                    <div 
                      className={`p-3 rounded-2xl text-sm leading-relaxed ${msg.sender === 'user' ? 'text-white font-medium rounded-tr-sm' : 'bg-slate-900 text-slate-100 border border-slate-800 rounded-tl-sm'}`}
                      style={msg.sender === 'user' ? { backgroundColor: primaryColor } : {}}
                    >
                      {msg.text}
                      
                      {/* References */}
                      {msg.references && msg.references.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-slate-800">
                          <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Source References:</p>
                          <div className="flex flex-wrap gap-1">
                            {msg.references.map((ref, i) => (
                              <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                                {ref}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[85%]">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-slate-800 text-slate-200">
                      <Bot className="size-4" />
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900 text-white rounded-tl-sm flex items-center gap-1 border border-slate-800">
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-slate-800 bg-slate-950">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 bg-slate-900 border border-slate-800 text-white placeholder-slate-400 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                />
                <button 
                  type="submit" 
                  disabled={!input.trim() || isTyping}
                  className="p-2 rounded-full text-white transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                  style={{ backgroundColor: primaryColor }}
                >
                  <Send className="size-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform relative group"
          style={{ backgroundColor: primaryColor }}
        >
          <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ backgroundColor: primaryColor }} />
          <MessageSquare className="size-6" />
        </button>
      )}
    </div>
  );
}
