import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate, Link } from 'react-router-dom';
import { defaultProfile } from '../data/defaultProfile';
import { 
  Plus, Edit, Trash2, ExternalLink, ShieldCheck, 
  Crown, LogOut, Loader2, Globe, Sparkles 
} from 'lucide-react';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      // 1. Get current session
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/auth');
        return;
      }
      setUser(session.user);

      try {
        // 2. Fetch User Profile
        let { data: profileData, error: profileErr } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();

        if (profileErr) throw profileErr;
        setProfile(profileData);

        // 3. Fetch User Portfolios
        let { data: portData, error: portErr } = await supabase
          .from('portfolios')
          .select('*')
          .eq('user_id', session.user.id)
          .order('created_at', { ascending: false });

        if (portErr) throw portErr;
        setPortfolios(portData || []);

      } catch (err) {
        console.error("Lỗi lấy dữ liệu từ Supabase:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  // Log Out Handler
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };

  // Mock Stripe Upgrade Handler
  const handleUpgrade = async () => {
    if (!user) return;
    setActionLoading(true);
    try {
      // Simulate Stripe checkout loading and updating DB status
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const { error } = await supabase
        .from('profiles')
        .update({ subscription_status: 'pro' })
        .eq('id', user.id);

      if (error) throw error;
      
      setProfile(prev => ({ ...prev, subscription_status: 'pro' }));
      alert("🎉 Chúc mừng! Anh đã nâng cấp tài khoản Pro thành công (Stripe Simulated Payment)! Khóa tất cả giao diện cao cấp và chatbot Gemini.");
    } catch (err) {
      alert("Lỗi nâng cấp gói cước: " + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // Create new portfolio handler
  const handleCreatePortfolio = async () => {
    if (!user || !profile) return;

    // Check Gói cước giới hạn
    if (profile.subscription_status === 'free' && portfolios.length >= 1) {
      alert("Gói Miễn phí chỉ giới hạn tối đa 1 CV. Hãy nâng cấp tài khoản lên Pro để tạo không giới hạn!");
      return;
    }

    const namePrompt = prompt("Nhập tên cho Portfolio mới (Ví dụ: CV Lập Trình Viên Backend):");
    if (!namePrompt) return;

    const slugPrompt = prompt("Nhập đường dẫn URL tùy chọn (Ví dụ: tj-backend):");
    if (!slugPrompt) return;

    const sanitizedSlug = slugPrompt.toLowerCase().replace(/[^a-z0-9-_]/g, '');

    setActionLoading(true);
    try {
      const newPortfolio = {
        user_id: user.id,
        slug: sanitizedSlug,
        title: namePrompt,
        bio: defaultProfile.bio,
        avatar_url: defaultProfile.avatar,
        social_links: defaultProfile.social,
        skills: defaultProfile.skills,
        experience: defaultProfile.experience,
        projects: defaultProfile.projects,
        ai_config: defaultProfile.aiConfig,
        theme: 'glassmorphism',
        is_published: true
      };

      const { data, error } = await supabase
        .from('portfolios')
        .insert([newPortfolio])
        .select();

      if (error) throw error;

      if (data && data[0]) {
        navigate(`/builder/${data[0].id}`);
      }
    } catch (err) {
      alert("Lỗi khi tạo portfolio mới: " + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // Delete portfolio handler
  const handleDeletePortfolio = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa Portfolio này vĩnh viễn?")) return;
    
    setActionLoading(true);
    try {
      const { error } = await supabase
        .from('portfolios')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setPortfolios(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      alert("Lỗi khi xóa: " + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        <p className="text-sm text-slate-400">Đang tải dữ liệu tài khoản...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Account Info Header Card */}
      <div className="glass-panel p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-lg font-bold text-white uppercase">
            {profile?.full_name?.charAt(0) || user?.email?.charAt(0)}
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Chào, {profile?.full_name || "Thành viên FolioAI"}
              {profile?.subscription_status === 'pro' && (
                <span className="text-xs bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/30 flex items-center gap-1">
                  <Crown className="w-3 h-3" /> PRO
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {profile?.subscription_status !== 'pro' && (
            <button
              onClick={handleUpgrade}
              disabled={actionLoading}
              className="btn-gradient py-2 px-4 text-xs font-semibold flex items-center gap-1.5 w-full md:w-auto justify-center"
            >
              <Crown className="w-4 h-4" />
              <span>Nâng cấp PRO ($9/tháng)</span>
            </button>
          )}
          <button
            onClick={handleLogout}
            className="btn-glass py-2 px-3 text-xs flex items-center gap-1.5 w-full md:w-auto justify-center border-red-950/20 text-red-400 hover:bg-red-950/10"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>

      {/* Main Portfolios Grid */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-white">Trang Portfolio & CV của bạn</h3>
            <p className="text-xs text-slate-400">Quản lý và cập nhật thông tin trang trực tuyến của bạn</p>
          </div>

          <button
            onClick={handleCreatePortfolio}
            disabled={actionLoading}
            className="btn-glass border-cyan-500/20 text-cyan-400 hover:bg-cyan-950/10 py-2.5 px-4 text-sm flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Tạo CV mới</span>
          </button>
        </div>

        {portfolios.length === 0 ? (
          <div className="glass-panel p-12 text-center flex flex-col items-center justify-center gap-4 border-dashed">
            <Globe className="w-12 h-12 text-slate-500 animate-pulse" />
            <div>
              <h4 className="font-semibold text-white">Bạn chưa có Portfolio trực tuyến nào</h4>
              <p className="text-xs text-slate-400 mt-1">Hãy bấm nút "Tạo CV mới" bên trên để bắt đầu xây dựng thương hiệu cá nhân của mình.</p>
            </div>
            <button
              onClick={handleCreatePortfolio}
              className="btn-gradient py-2 px-4 text-xs mt-2"
            >
              Tạo ngay bản đầu tiên
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolios.map((port) => (
              <div key={port.id} className="glass-card flex flex-col justify-between gap-6 relative">
                
                {/* Header info */}
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-white text-base">{port.title}</h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-semibold border ${
                      port.is_published 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}>
                      {port.is_published ? "Đang trực tuyến" : "Nháp"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5" />
                    <span>/p/{port.slug}</span>
                  </p>
                </div>

                {/* Footer Buttons */}
                <div className="flex gap-2 pt-4 border-t border-slate-800/40">
                  <Link 
                    to={`/builder/${port.id}`}
                    className="btn-glass flex-1 py-2 px-3 text-xs justify-center gap-1.5 hover:border-cyan-500/30 hover:text-cyan-400"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Chỉnh sửa CV</span>
                  </Link>

                  <a 
                    href={`/p/${port.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass py-2 px-2.5 text-xs hover:border-purple-500/30 hover:text-purple-400"
                    title="Xem trực tiếp"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => handleDeletePortfolio(port.id)}
                    disabled={actionLoading}
                    className="btn-glass py-2 px-2.5 text-xs border-red-950/20 text-red-400 hover:bg-red-950/10"
                    title="Xóa vĩnh viễn"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default Dashboard;
