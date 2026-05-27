import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import Portfolio from './Portfolio';
import ChatWidget from './ChatWidget';
import { Loader2, AlertCircle, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

function PublicPortfolio() {
  const { slug } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPublicPortfolio = async () => {
      try {
        const { data, error } = await supabase
          .from('portfolios')
          .select('*')
          .eq('slug', slug)
          .eq('is_published', true)
          .single();

        if (error || !data) {
          setError(true);
          return;
        }

        setProfile({
          name: data.title,
          title: data.title,
          bio: data.bio || '',
          avatar: data.avatar_url || '',
          social: data.social_links || { github: '', linkedin: '', email: '' },
          skills: data.skills || [],
          experience: data.experience || [],
          projects: data.projects || [],
          theme: data.theme || 'glassmorphism',
          aiConfig: data.ai_config || { name: 'Trợ lý ảo', avatar: '🤖', personality: 'friendly', systemPrompt: '', customQnas: [] }
        });
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPublicPortfolio();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-3 bg-[#080b11]">
        <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        <p className="text-sm text-slate-400">Đang nạp Portfolio trực tuyến...</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 text-center px-4 bg-[#080b11]">
        <div className="p-4 rounded-full bg-red-950/20 border border-red-900/30 text-red-400">
          <AlertCircle className="w-12 h-12" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-white">404 - Không tìm thấy trang</h2>
          <p className="text-sm text-slate-400 max-w-md">
            Đường dẫn portfolio này không tồn tại hoặc chủ sở hữu chưa cấu hình công khai trực tuyến.
          </p>
        </div>
        <Link to="/" className="btn-gradient py-2 px-4 text-xs flex items-center gap-1.5 mt-2">
          <Home className="w-4 h-4" />
          <span>Về Trang chủ FolioAI</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-16 bg-[#080b11]">
      {/* Visual background gradient accents */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none radial-background z-[-1]" 
           style={{
             background: `radial-gradient(circle at 10% 10%, rgba(6, 182, 212, 0.1) 0%, transparent 40%),
                          radial-gradient(circle at 90% 90%, rgba(139, 92, 246, 0.1) 0%, transparent 40%)`
           }} 
      />
      
      {/* Portfolio Body */}
      <div className="container pt-12 animate-fade-in">
        <Portfolio profile={profile} />
      </div>

      {/* Floating Interactive Chat Representative */}
      <ChatWidget profile={profile} />
    </div>
  );
}

export default PublicPortfolio;
