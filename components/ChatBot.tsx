
import React, { useState } from 'react';
import { getBondExplanation } from '../services/geminiService';
import { BondParams } from '../types';
import { translations, Language } from '../translations';

interface ChatBotProps {
  bondData: BondParams;
  lang: Language;
}

const ChatBot: React.FC<ChatBotProps> = ({ bondData, lang }) => {
  const t = translations[lang];
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    const aiResponse = await getBondExplanation(userMessage, bondData, lang);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    setLoading(false);
  };

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-xl shadow-xl flex flex-col h-[500px]">
      <div className="flex items-center space-x-2 mb-4 border-b border-slate-700 pb-3">
        <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
        <h3 className="font-bold text-lg">{t.chatTitle}</h3>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
        {messages.length === 0 && (
          <div className="text-slate-400 text-sm italic p-4 text-center">
            {t.chatInitial}
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-lg text-sm ${
              m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-200'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 p-3 rounded-lg text-sm italic animate-pulse">
              {t.chatThinking}
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.chatPlaceholder}
          className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
        >
          {t.send}
        </button>
      </form>
    </div>
  );
};

export default ChatBot;
