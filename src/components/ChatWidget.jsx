import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Settings, Sparkles, Key } from 'lucide-react';

function ChatWidget({ profile }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('folio_ai_gemini_key') || '');
  
  const chatEndRef = useRef(null);

  // Initialize welcome message
  useEffect(() => {
    setMessages([
      {
        sender: 'agent',
        text: `Xin chào! Tôi là ${profile.aiConfig.name || 'AI-Representative'}, trợ lý ảo đại diện cho anh ${profile.name}. Tôi có thể cung cấp thông tin về kỹ năng, kinh nghiệm, dự án hoặc trả lời các câu hỏi phỏng vấn của bạn về anh ấy!`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [profile.name, profile.aiConfig.name]);

  // Scroll to bottom when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSaveKey = (e) => {
    e.preventDefault();
    localStorage.setItem('folio_ai_gemini_key', apiKey);
    setShowSettings(false);
    alert("Đã lưu API Key thành công! Chatbot sẽ sử dụng mô hình Gemini Live.");
  };

  const handleRemoveKey = () => {
    setApiKey('');
    localStorage.removeItem('folio_ai_gemini_key');
    setShowSettings(false);
    alert("Đã xóa API Key. Chatbot quay lại chế độ Offline giả lập.");
  };

  // Pre-generate response string for offline mode
  const getOfflineResponse = (query) => {
    const q = query.toLowerCase().trim();

    // 1. Search Custom Q&A first
    const matchedQna = profile.aiConfig.customQnas.find(item => 
      q.includes(item.q.toLowerCase()) || item.q.toLowerCase().includes(q)
    );
    if (matchedQna) return matchedQna.a;

    // 2. Keyword matching fallback
    if (q.includes('kinh nghiệm') || q.includes('làm việc') || q.includes('công ty') || q.includes('experience')) {
      const expStr = profile.experience.map(e => `- **${e.role}** tại *${e.company}* (${e.period}): ${e.description}`).join('\n\n');
      return `Dưới đây là tóm tắt kinh nghiệm làm việc của anh ${profile.name}:\n\n${expStr}`;
    }

    if (q.includes('kỹ năng') || q.includes('skill') || q.includes('công nghệ') || q.includes('giỏi')) {
      const skillStr = profile.skills.map(s => `- **${s.category}**: ${s.items.join(', ')}`).join('\n');
      return `Anh ${profile.name} sở hữu những kỹ năng chuyên môn nổi bật:\n\n${skillStr}`;
    }

    if (q.includes('dự án') || q.includes('sản phẩm') || q.includes('project')) {
      const projStr = profile.projects.map(p => `- **${p.title}**: ${p.description}\n  *Công nghệ:* ${p.tech.join(', ')}`).join('\n\n');
      return `Một số dự án tiêu biểu anh ${profile.name} từng phát triển:\n\n${projStr}`;
    }

    if (q.includes('học vấn') || q.includes('trường') || q.includes('tốt nghiệp') || q.includes('education')) {
      const eduStr = profile.education.map(ed => `- **${ed.degree}** tại *${ed.school}* (${ed.period})`).join('\n');
      return `Học vấn của anh ${profile.name}:\n\n${eduStr}`;
    }

    if (q.includes('lương') || q.includes('thu nhập') || q.includes('salary') || q.includes('mong muốn')) {
      return `Anh ${profile.name} luôn mong muốn nhận được đãi ngộ xứng đáng với đóng góp chuyên môn của mình. Anh có thể trực tiếp liên hệ trao đổi thêm qua email nhé: **${profile.social.email}**.`;
    }

    if (q.includes('chào') || q.includes('hello') || q.includes('hi') || q.includes('xin chào')) {
      return `Xin chào! Rất vui được kết nối với bạn. Tôi là trợ lý ảo của anh ${profile.name}. Bạn có câu hỏi nào về hồ sơ năng lực của anh ấy không?`;
    }

    // 3. Fallback based on personality
    const personality = profile.aiConfig.personality || 'friendly';
    if (personality === 'humorous') {
      return `Ui da, câu hỏi "${query}" này nằm ngoài vùng dữ liệu CV của tôi mất rồi! Nhưng tôi đoán chắc anh ${profile.name} cũng siêu cấp vũ trụ ở khoản này đó. Hãy thử hỏi tôi về các kỹ năng, kinh nghiệm hoặc dự án của anh ấy xem sao nhé! 😉`;
    } else if (personality === 'professional') {
      return `Xin lỗi quý nhà tuyển dụng, thông tin chi tiết về câu hỏi "${query}" hiện tại chưa được cập nhật trong hồ sơ năng lực. Rất mong quý khách đặt câu hỏi liên quan đến kỹ năng lập trình, lịch sử làm việc hoặc các dự án công nghệ của ứng viên. Xin cảm ơn.`;
    } else {
      return `Rất tiếc là tôi chưa có thông tin chi tiết về câu hỏi "${query}" trong CV này. Bạn có muốn hỏi về kinh nghiệm làm việc, kỹ năng chuyên môn hoặc học vấn của anh ${profile.name} không ạ? Tôi rất sẵn lòng trả lời!`;
    }
  };

  // Send message handler
  const handleSend = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // Add user message to history
    const userMsg = {
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Call API or simulate Offline
    try {
      if (apiKey) {
        // Online Mode: Connect to Gemini API Live
        const contextPrompt = `
System Instruction: ${profile.aiConfig.systemPrompt}
Dưới đây là thông tin CV chính thức của ứng viên ${profile.name}:
- Chức danh: ${profile.title}
- Giới thiệu bản thân: ${profile.bio}
- Liên hệ: Email ${profile.social.email}, GitHub ${profile.social.github}, LinkedIn ${profile.social.linkedin}
- Kỹ năng: ${JSON.stringify(profile.skills)}
- Kinh nghiệm làm việc: ${JSON.stringify(profile.experience)}
- Dự án tiêu biểu: ${JSON.stringify(profile.projects)}
- Học vấn: ${JSON.stringify(profile.education)}
- Câu hỏi thường gặp đã định hình: ${JSON.stringify(profile.aiConfig.customQnas)}

Hãy trả lời câu hỏi sau của nhà tuyển dụng/người dùng một cách ngắn gọn, mượt mà và thể hiện cá tính "${profile.aiConfig.personality}". Trả lời trực tiếp, xưng hô lịch sự và chuyên nghiệp.

Câu hỏi của người dùng: ${text}
`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: contextPrompt }] }]
            })
          }
        );

        if (!response.ok) throw new Error("API call failed");

        const data = await response.json();
        const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Không nhận được phản hồi từ AI. Vui lòng kiểm tra lại API Key.";
        
        setMessages(prev => [...prev, {
          sender: 'agent',
          text: aiText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);

      } else {
        // Offline Mode: Simulate with NLP rule-based matching
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate thinking latency
        const replyText = getOfflineResponse(text);
        setMessages(prev => [...prev, {
          sender: 'agent',
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        sender: 'agent',
        text: "Có lỗi xảy ra khi kết nối mạng. Đang tự động chuyển sang phản hồi offline:\n\n" + getOfflineResponse(text),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const presetQuestions = [
    "Kinh nghiệm làm việc thế nào?",
    "Các dự án nổi bật?",
    "Kỹ năng chính là gì?",
    "Mức lương mong muốn?"
  ];

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 p-4 rounded-full btn-gradient z-[999] shadow-2xl flex items-center justify-center animate-bounce"
        style={{ animationDuration: '3s' }}
        title="Trò chuyện với AI"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="chat-window glass-panel overflow-hidden">
          
          {/* Header */}
          <div className="p-4 bg-slate-900/80 border-b border-slate-800 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-cyan-500/20 text-base">
                {profile.aiConfig.avatar || "🤖"}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white flex items-center gap-1.5">
                  {profile.aiConfig.name || 'AI-Agent'}
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                </h4>
                <p className="text-[10px] text-slate-400 flex items-center gap-1">
                  <span className={`inline-block w-1.5 h-1.5 rounded-full ${apiKey ? 'bg-emerald-500' : 'bg-orange-400'}`} />
                  {apiKey ? 'Live (Gemini API)' : 'Offline (Giả lập)'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button 
                onClick={() => setShowSettings(!showSettings)}
                className={`p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors ${showSettings ? 'text-cyan-400' : ''}`}
                title="Cài đặt API"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Settings Section (Key Config Toggle) */}
          {showSettings && (
            <form onSubmit={handleSaveKey} className="p-4 bg-slate-900 border-b border-slate-800 space-y-3 animate-fade-in">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                <Key className="w-3.5 h-3.5 text-cyan-400" />
                <span>Cấu hình Gemini API Key</span>
              </div>
              <p className="text-[10px] text-slate-400">
                Nhập Gemini API Key để kích hoạt AI đàm thoại tự do thời gian thực. Key được lưu an toàn tại bộ nhớ trình duyệt của bạn.
              </p>
              <div className="flex gap-2">
                <input
                  type="password"
                  placeholder="AIzaSy..."
                  className="glass-input text-xs flex-1"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
                <button type="submit" className="btn-gradient text-xs py-1.5 px-3">
                  Lưu
                </button>
              </div>
              {localStorage.getItem('folio_ai_gemini_key') && (
                <button 
                  type="button" 
                  onClick={handleRemoveKey}
                  className="text-[10px] text-red-400 hover:underline block pt-1"
                >
                  Xóa API Key đã lưu
                </button>
              )}
            </form>
          )}

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/20">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1`}
              >
                <div className={msg.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-agent'}>
                  <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                </div>
                <span className="text-[9px] text-slate-500 px-1">{msg.time}</span>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex flex-col items-start space-y-1">
                <div className="chat-bubble-agent flex items-center gap-1.5 py-3.5">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Reply Suggestions */}
          <div className="px-4 py-2 bg-slate-950/40 border-t border-slate-900 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            {presetQuestions.map((q, idx) => (
              <button 
                key={idx}
                onClick={() => handleSend(q)}
                disabled={isLoading}
                className="text-[10px] px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-slate-900/80 border-t border-slate-800 flex gap-2 items-center">
            <input
              type="text"
              placeholder="Hỏi trợ lý ảo..."
              className="glass-input flex-1 py-2 px-3 text-xs"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              disabled={isLoading}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className="p-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 hover:opacity-90 disabled:opacity-50 text-white transition-opacity flex items-center justify-center"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      )}
    </>
  );
}

export default ChatWidget;
