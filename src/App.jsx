import React, { useState, useEffect } from 'react';
import { defaultProfile } from './data/defaultProfile';
import Builder from './components/Builder';
import Portfolio from './components/Portfolio';
import ChatWidget from './components/ChatWidget';
import { Edit3, Eye, FileJson, Sparkles } from 'lucide-react';

function App() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('folio_ai_profile');
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  const [isBuilderMode, setIsBuilderMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('folio_ai_profile', JSON.stringify(profile));
  }, [profile]);

  const handleReset = () => {
    if (window.confirm("Bạn có chắc muốn khôi phục dữ liệu về bản mẫu mặc định của TJ không?")) {
      setProfile(defaultProfile);
    }
  };

  return (
    <div className="min-height-screen pb-12">
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 w-full glass-panel px-6 py-4 mb-8 flex justify-between items-center rounded-none border-t-0 border-x-0">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-r from-cyan-500 to-purple-500 p-2 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              Folio<span className="text-gradient">AI</span>
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">CV Tương tác & Trợ lý ảo AI</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleReset}
            className="btn-glass py-2 px-3 text-xs flex items-center gap-1.5"
            title="Khôi phục dữ liệu mẫu"
          >
            <FileJson className="w-4 h-4 text-slate-400" />
            <span className="hidden md:inline">Khôi phục Mẫu</span>
          </button>

          <button
            onClick={() => setIsBuilderMode(!isBuilderMode)}
            className="btn-gradient py-2.5 px-4 text-sm flex items-center gap-2"
          >
            {isBuilderMode ? (
              <>
                <Eye className="w-4 h-4" />
                <span>Xem Portfolio</span>
              </>
            ) : (
              <>
                <Edit3 className="w-4 h-4" />
                <span>Chỉnh sửa CV</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="container animate-fade-in">
        {isBuilderMode ? (
          <Builder profile={profile} setProfile={setProfile} />
        ) : (
          <Portfolio profile={profile} />
        )}
      </main>

      {/* Floating AI Chatbot Widget */}
      <ChatWidget profile={profile} />
    </div>
  );
}

export default App;
