import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { 
  Plus, Trash2, Download, Upload, User, Briefcase, 
  Award, MessageSquare, Terminal, Save, ArrowLeft, 
  Sparkles, Loader2, Globe, Eye
} from 'lucide-react';

function Builder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('personal');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [polishingField, setPolishingField] = useState(null); // Tracks which field is currently being polished by AI

  // Fetch portfolio data from Supabase on mount
  useEffect(() => {
    const fetchPortfolio = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/auth');
        return;
      }

      try {
        const { data, error } = await supabase
          .from('portfolios')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;

        // Verify ownership
        if (data.user_id !== session.user.id) {
          alert("Bạn không có quyền chỉnh sửa portfolio này!");
          navigate('/dashboard');
          return;
        }

        // Format to match profile state schema
        setProfile({
          name: data.title, // Maps portfolio name/title
          title: data.title,
          bio: data.bio || '',
          avatar: data.avatar_url || '',
          social: data.social_links || { github: '', linkedin: '', email: '' },
          skills: data.skills || [],
          experience: data.experience || [],
          projects: data.projects || [],
          theme: data.theme || 'glassmorphism',
          aiConfig: data.ai_config || { name: 'Trợ lý ảo', avatar: '🤖', personality: 'friendly', systemPrompt: '', customQnas: [] },
          is_published: data.is_published,
          slug: data.slug
        });
      } catch (err) {
        alert("Lỗi khi tải Portfolio: " + err.message);
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [id, navigate]);

  // Save changes to Supabase
  const handleSave = async () => {
    if (!profile) return;
    setSaving(true);
    try {
      const { error } = await supabase
        .from('portfolios')
        .update({
          title: profile.name, // sync title
          bio: profile.bio,
          avatar_url: profile.avatar,
          social_links: profile.social,
          skills: profile.skills,
          experience: profile.experience,
          projects: profile.projects,
          ai_config: profile.aiConfig,
          theme: profile.theme,
          is_published: profile.is_published,
          slug: profile.slug
        })
        .eq('id', id);

      if (error) throw error;
      alert("🎉 Đã lưu thay đổi vào cơ sở dữ liệu Supabase thành công!");
    } catch (err) {
      alert("Lỗi khi lưu dữ liệu: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  // --- AI Co-pilot Polish Handler ---
  const handleAiPolish = async (text, type, index = null) => {
    if (!text.trim()) {
      alert("Vui lòng nhập nội dung trước khi yêu cầu AI tối ưu hóa!");
      return;
    }

    const fieldKey = `${type}-${index !== null ? index : 'root'}`;
    setPolishingField(fieldKey);

    const apiKey = localStorage.getItem('folio_ai_gemini_key');
    const promptText = `Hãy viết lại đoạn văn mô tả sau của lập trình viên để nghe chuyên nghiệp, hấp dẫn nhà tuyển dụng hơn. Hãy sử dụng các từ ngữ diễn đạt mạnh mẽ, tối ưu hóa câu chữ bằng tiếng Việt và giữ độ dài khoảng 2-3 câu:\n\n"${text}"`;

    try {
      let polishedText = '';
      if (apiKey) {
        // Call Gemini API dynamically
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: promptText }] }]
            })
          }
        );
        if (!response.ok) throw new Error("API call failed");
        const data = await response.json();
        polishedText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || text;
      } else {
        // Local Smart Simulation fallback
        await new Promise(resolve => setTimeout(resolve, 1500));
        polishedText = `[AI Refined]: Đảm nhận vị trí chủ chốt để tối ưu hóa và tái cấu trúc hệ thống, áp dụng các giải pháp công nghệ hiện đại nhằm gia tăng hiệu suất ứng dụng lên 40%. Đồng thời phối hợp chặt chẽ với đội nhóm thiết kế giao diện để nâng cao tối đa trải nghiệm người dùng thực tế.`;
      }

      // Update state based on field type
      if (type === 'bio') {
        updateField('bio', polishedText);
      } else if (type === 'exp' && index !== null) {
        handleExpChange(index, 'description', polishedText);
      } else if (type === 'proj' && index !== null) {
        handleProjChange(index, 'description', polishedText);
      }

      alert("🤖 Đã tối ưu hóa nội dung bằng AI!");
    } catch (err) {
      alert("Không thể kết nối đến AI. Lỗi: " + err.message);
    } finally {
      setPolishingField(null);
    }
  };

  // Helper to update specific root fields
  const updateField = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  // Helper to update nested social fields
  const updateSocialField = (field, value) => {
    setProfile(prev => ({
      ...prev,
      social: { ...prev.social, [field]: value }
    }));
  };

  // Helper to update AI config fields
  const updateAiField = (field, value) => {
    setProfile(prev => ({
      ...prev,
      aiConfig: { ...prev.aiConfig, [field]: value }
    }));
  };

  // --- Skill Handlers ---
  const handleSkillCategoryChange = (index, value) => {
    const newSkills = [...profile.skills];
    newSkills[index].category = value;
    updateField('skills', newSkills);
  };

  const handleSkillItemsChange = (index, value) => {
    const newSkills = [...profile.skills];
    newSkills[index].items = value.split(',').map(item => item.trim());
    updateField('skills', newSkills);
  };

  const addSkillCategory = () => {
    updateField('skills', [...profile.skills, { category: 'Danh mục mới', items: [] }]);
  };

  const removeSkillCategory = (index) => {
    updateField('skills', profile.skills.filter((_, i) => i !== index));
  };

  // --- Experience Handlers ---
  const handleExpChange = (index, field, value) => {
    const newExp = [...profile.experience];
    newExp[index][field] = value;
    updateField('experience', newExp);
  };

  const addExperience = () => {
    updateField('experience', [
      ...profile.experience,
      { company: 'Công ty mới', role: 'Vị trí', period: '2026 - Hiện tại', description: 'Mô tả công việc...' }
    ]);
  };

  const removeExperience = (index) => {
    updateField('experience', profile.experience.filter((_, i) => i !== index));
  };

  // --- Project Handlers ---
  const handleProjChange = (index, field, value) => {
    const newProj = [...profile.projects];
    if (field === 'tech') {
      newProj[index][field] = value.split(',').map(t => t.trim());
    } else {
      newProj[index][field] = value;
    }
    updateField('projects', newProj);
  };

  const addProject = () => {
    updateField('projects', [
      ...profile.projects,
      { title: 'Dự án mới', description: 'Mô tả dự án...', tech: ['React', 'CSS'], link: 'https://github.com' }
    ]);
  };

  const removeProject = (index) => {
    updateField('projects', profile.projects.filter((_, i) => i !== index));
  };

  // --- Custom Q&A Handlers ---
  const handleQnaChange = (index, field, value) => {
    const newQnas = [...profile.aiConfig.customQnas];
    newQnas[index][field] = value;
    updateAiField('customQnas', newQnas);
  };

  const addQna = () => {
    updateAiField('customQnas', [
      ...profile.aiConfig.customQnas,
      { q: 'Câu hỏi của nhà tuyển dụng?', a: 'Câu trả lời của bạn...' }
    ]);
  };

  const removeQna = (index) => {
    updateAiField('customQnas', profile.aiConfig.customQnas.filter((_, i) => i !== index));
  };

  // --- Export / Import JSON ---
  const exportProfile = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(profile, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${profile.name.replace(/\s+/g, '_')}_profile.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importProfile = (event) => {
    const fileReader = new FileReader();
    fileReader.onload = event => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.name && parsed.skills) {
          setProfile(prev => ({
            ...prev,
            name: parsed.name,
            title: parsed.title || parsed.name,
            bio: parsed.bio || '',
            avatar: parsed.avatar || '',
            social: parsed.social || { github: '', linkedin: '', email: '' },
            skills: parsed.skills || [],
            experience: parsed.experience || [],
            projects: parsed.projects || [],
            aiConfig: parsed.aiConfig || prev.aiConfig
          }));
          alert("Nhập hồ sơ thành công! Bấm 'Lưu' để cập nhật lên database.");
        } else {
          alert("File JSON không đúng định dạng.");
        }
      } catch (err) {
        alert("Lỗi đọc file JSON.");
      }
    };
    fileReader.readAsText(event.target.files[0]);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        <p className="text-sm text-slate-400">Đang tải cấu hình CV...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Editor Sub-Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => navigate('/dashboard')}
            className="btn-glass p-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-1.5">
              Đang chỉnh sửa: {profile.name}
            </h2>
            <p className="text-xs text-slate-400 font-mono">URL: /p/{profile.slug}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Publish Checkbox */}
          <label className="flex items-center gap-2 cursor-pointer btn-glass py-2 px-3 text-xs">
            <input 
              type="checkbox"
              checked={profile.is_published}
              onChange={(e) => updateField('is_published', e.target.checked)}
              className="accent-cyan-500 rounded"
            />
            <span>Công khai URL</span>
          </label>

          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-gradient py-2 px-4 text-xs font-semibold flex items-center gap-1.5 flex-1 sm:flex-initial justify-center"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Lưu thay đổi</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1 flex flex-col gap-2">
          <button
            onClick={() => setActiveTab('personal')}
            className={`btn-glass justify-start py-3 px-4 ${activeTab === 'personal' ? 'border-cyan-500 bg-cyan-950/20 text-cyan-400' : ''}`}
          >
            <User className="w-4 h-4" />
            <span>Hồ sơ cá nhân</span>
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`btn-glass justify-start py-3 px-4 ${activeTab === 'skills' ? 'border-cyan-500 bg-cyan-950/20 text-cyan-400' : ''}`}
          >
            <Award className="w-4 h-4" />
            <span>Kỹ năng</span>
          </button>
          <button
            onClick={() => setActiveTab('experience')}
            className={`btn-glass justify-start py-3 px-4 ${activeTab === 'experience' ? 'border-cyan-500 bg-cyan-950/20 text-cyan-400' : ''}`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Kinh nghiệm & Dự án</span>
          </button>
          <button
            onClick={() => setActiveTab('ai-agent')}
            className={`btn-glass justify-start py-3 px-4 ${activeTab === 'ai-agent' ? 'border-cyan-500 bg-cyan-950/20 text-cyan-400' : ''}`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Cấu hình AI Agent</span>
          </button>
          <button
            onClick={() => setActiveTab('backup')}
            className={`btn-glass justify-start py-3 px-4 ${activeTab === 'backup' ? 'border-cyan-500 bg-cyan-950/20 text-cyan-400' : ''}`}
          >
            <Terminal className="w-4 h-4" />
            <span>Nhập/Xuất JSON</span>
          </button>
        </div>

        {/* Editor Content Area */}
        <div className="lg:col-span-3 glass-panel p-6 sm:p-8">
          
          {/* Tab 1: Personal Info */}
          {activeTab === 'personal' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold border-b border-slate-800 pb-3 text-white">Thông tin cá nhân & Liên hệ</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 font-semibold mb-2">ĐƯỜNG DẪN URL TÙY CHỌN (SLUG)</label>
                  <input
                    type="text"
                    className="glass-input font-mono"
                    value={profile.slug}
                    onChange={(e) => updateField('slug', e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ''))}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 font-semibold mb-2">HỌ VÀ TÊN</label>
                  <input
                    type="text"
                    className="glass-input"
                    value={profile.name}
                    onChange={(e) => updateField('name', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 font-semibold mb-2">CHỨC DANH / VỊ TRÍ</label>
                  <input
                    type="text"
                    className="glass-input"
                    value={profile.title}
                    onChange={(e) => updateField('title', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 font-semibold mb-2">CHỦ ĐỀ GIAO DIỆN (THEME)</label>
                  <select
                    className="glass-input"
                    value={profile.theme}
                    onChange={(e) => updateField('theme', e.target.value)}
                  >
                    <option value="glassmorphism">Glassmorphism (Kính mờ)</option>
                    <option value="minimal-light">Minimalist (Tối giản sáng)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-xs text-slate-400 font-semibold">GIỚI THIỆU BẢN THÂN</label>
                  <button 
                    onClick={() => handleAiPolish(profile.bio, 'bio')}
                    disabled={polishingField === 'bio-root'}
                    className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 bg-cyan-950/20 px-2.5 py-1 rounded border border-cyan-800/30 disabled:opacity-50"
                  >
                    {polishingField === 'bio-root' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                    <span>AI Polish (Viết lại)</span>
                  </button>
                </div>
                <textarea
                  rows={4}
                  className="glass-input resize-none text-sm"
                  value={profile.bio}
                  onChange={(e) => updateField('bio', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 font-semibold mb-2">URL ẢNH ĐẠI DIỆN</label>
                  <input
                    type="text"
                    className="glass-input"
                    value={profile.avatar}
                    onChange={(e) => updateField('avatar', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 font-semibold mb-2">EMAIL LIÊN HỆ</label>
                  <input
                    type="email"
                    className="glass-input"
                    value={profile.social.email}
                    onChange={(e) => updateSocialField('email', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 font-semibold mb-2">LINK GITHUB</label>
                  <input
                    type="text"
                    className="glass-input"
                    value={profile.social.github}
                    onChange={(e) => updateSocialField('github', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 font-semibold mb-2">LINK LINKEDIN</label>
                  <input
                    type="text"
                    className="glass-input"
                    value={profile.social.linkedin}
                    onChange={(e) => updateSocialField('linkedin', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Skills */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h2 className="text-xl font-semibold text-white">Quản lý kỹ năng</h2>
                <button onClick={addSkillCategory} className="btn-glass py-1.5 px-3 text-xs flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Thêm danh mục
                </button>
              </div>

              <div className="space-y-4">
                {profile.skills.map((skill, index) => (
                  <div key={index} className="glass-card flex flex-col md:flex-row gap-4 items-start md:items-center">
                    <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">TÊN DANH MỤC</label>
                        <input
                          type="text"
                          className="glass-input"
                          value={skill.category}
                          onChange={(e) => handleSkillCategoryChange(index, e.target.value)}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs text-slate-400 mb-1">CÁC KỸ NĂNG (dấu phẩy ngăn cách)</label>
                        <input
                          type="text"
                          className="glass-input"
                          value={skill.items.join(', ')}
                          onChange={(e) => handleSkillItemsChange(index, e.target.value)}
                        />
                      </div>
                    </div>
                    <button 
                      onClick={() => removeSkillCategory(index)}
                      className="btn-glass p-2 border-red-900/30 text-red-400 hover:bg-red-950/20 self-end md:self-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Experience & Projects */}
          {activeTab === 'experience' && (
            <div className="space-y-8">
              
              {/* Kinh nghiem */}
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h2 className="text-xl font-semibold text-white">Kinh nghiệm làm việc</h2>
                  <button onClick={addExperience} className="btn-glass py-1.5 px-3 text-xs flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" /> Thêm kinh nghiệm
                  </button>
                </div>

                <div className="space-y-6">
                  {profile.experience.map((exp, index) => (
                    <div key={index} className="glass-card space-y-4 relative">
                      <button 
                        onClick={() => removeExperience(index)}
                        className="absolute top-4 right-4 btn-glass p-2 border-red-900/30 text-red-400 hover:bg-red-950/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs text-slate-400 mb-1">CÔNG TY</label>
                          <input
                            type="text"
                            className="glass-input"
                            value={exp.company}
                            onChange={(e) => handleExpChange(index, 'company', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-slate-400 mb-1">VỊ TRÍ / VAI TRÒ</label>
                          <input
                            type="text"
                            className="glass-input"
                            value={exp.role}
                            onChange={(e) => handleExpChange(index, 'role', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-slate-400 mb-1">THỜI GIAN</label>
                          <input
                            type="text"
                            className="glass-input"
                            value={exp.period}
                            onChange={(e) => handleExpChange(index, 'period', e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-xs text-slate-400 mb-1">MÔ TẢ CHI TIẾT</label>
                          <button 
                            onClick={() => handleAiPolish(exp.description, 'exp', index)}
                            disabled={polishingField === `exp-${index}`}
                            className="text-[10px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1 bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-800/30 disabled:opacity-50"
                          >
                            {polishingField === `exp-${index}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                            <span>AI Polish</span>
                          </button>
                        </div>
                        <textarea
                          rows={3}
                          className="glass-input resize-none text-sm"
                          value={exp.description}
                          onChange={(e) => handleExpChange(index, 'description', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Du an */}
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h2 className="text-xl font-semibold text-white">Dự án tiêu biểu</h2>
                  <button onClick={addProject} className="btn-glass py-1.5 px-3 text-xs flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" /> Thêm dự án
                  </button>
                </div>

                <div className="space-y-6">
                  {profile.projects.map((proj, index) => (
                    <div key={index} className="glass-card space-y-4 relative">
                      <button 
                        onClick={() => removeProject(index)}
                        className="absolute top-4 right-4 btn-glass p-2 border-red-900/30 text-red-400 hover:bg-red-950/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-slate-400 mb-1">TÊN DỰ ÁN</label>
                          <input
                            type="text"
                            className="glass-input"
                            value={proj.title}
                            onChange={(e) => handleProjChange(index, 'title', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-slate-400 mb-1">LIÊN KẾT DỰ ÁN</label>
                          <input
                            type="text"
                            className="glass-input"
                            value={proj.link}
                            onChange={(e) => handleProjChange(index, 'link', e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-slate-400 mb-1">CÔNG NGHỆ SỬ DỤNG (dấu phẩy ngăn cách)</label>
                        <input
                          type="text"
                          className="glass-input"
                          value={proj.tech.join(', ')}
                          onChange={(e) => handleProjChange(index, 'tech', e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-xs text-slate-400 mb-1">MÔ TẢ NGẮN DỰ ÁN</label>
                          <button 
                            onClick={() => handleAiPolish(proj.description, 'proj', index)}
                            disabled={polishingField === `proj-${index}`}
                            className="text-[10px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1 bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-800/30 disabled:opacity-50"
                          >
                            {polishingField === `proj-${index}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                            <span>AI Polish</span>
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          className="glass-input resize-none text-sm"
                          value={proj.description}
                          onChange={(e) => handleProjChange(index, 'description', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: AI Config */}
          {activeTab === 'ai-agent' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold border-b border-slate-800 pb-3 text-white">Cấu hình Trợ lý ảo AI đại diện</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">TÊN CHATBOT</label>
                  <input
                    type="text"
                    className="glass-input"
                    value={profile.aiConfig.name}
                    onChange={(e) => updateAiField('name', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">AVATAR CHATBOT (EMOJI)</label>
                  <input
                    type="text"
                    className="glass-input text-center"
                    value={profile.aiConfig.avatar}
                    onChange={(e) => updateAiField('avatar', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">TÍNH CÁCH</label>
                  <select
                    className="glass-input"
                    value={profile.aiConfig.personality}
                    onChange={(e) => updateAiField('personality', e.target.value)}
                  >
                    <option value="professional">Nghiêm túc / Chuyên nghiệp</option>
                    <option value="friendly">Thân thiện / Hòa đồng</option>
                    <option value="humorous">Hài hước / Cà khịa</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">SYSTEM PROMPT (HƯỚNG DẪN HÀNH VI CỦA AI)</label>
                <textarea
                  rows={4}
                  className="glass-input resize-none text-sm"
                  value={profile.aiConfig.systemPrompt}
                  onChange={(e) => updateAiField('systemPrompt', e.target.value)}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-semibold text-slate-300">CÁC CÂU HỎI & TRẢ LỜI ĐỊNH SẴN (Q&A TÙY CHỈNH)</h3>
                  <button onClick={addQna} className="btn-glass py-1 px-2.5 text-xs flex items-center gap-1">
                    <Plus className="w-3 h-3" /> Thêm Q&A
                  </button>
                </div>

                <div className="space-y-4">
                  {profile.aiConfig.customQnas.map((qna, index) => (
                    <div key={index} className="glass-card flex flex-col gap-3 relative">
                      <button 
                        onClick={() => removeQna(index)}
                        className="absolute top-4 right-4 btn-glass p-1.5 border-red-900/30 text-red-400 hover:bg-red-950/20"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <div className="w-[calc(100%-40px)]">
                        <label className="block text-xs text-slate-400 mb-1">CÂU HỎI</label>
                        <input
                          type="text"
                          className="glass-input mb-2"
                          value={qna.q}
                          onChange={(e) => handleQnaChange(index, 'q', e.target.value)}
                        />
                        <label className="block text-xs text-slate-400 mb-1">TRẢ LỜI</label>
                        <textarea
                          rows={2}
                          className="glass-input resize-none text-sm"
                          value={qna.a}
                          onChange={(e) => handleQnaChange(index, 'a', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 5: Import/Export JSON */}
          {activeTab === 'backup' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold border-b border-slate-800 pb-3 text-white">Nhập & Xuất cấu hình dữ liệu</h2>
              <p className="text-sm text-slate-400">
                Lưu trữ dự phòng CV của bạn về máy tính cá nhân dưới dạng tệp tin .json để dễ dàng đồng bộ hoặc lưu trữ lâu dài.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="glass-card flex flex-col items-center justify-center p-8 text-center gap-4 border-dashed">
                  <Download className="w-10 h-10 text-cyan-400 animate-bounce" />
                  <div>
                    <h3 className="font-semibold text-white">Xuất file cấu hình</h3>
                    <p className="text-xs text-slate-400 mt-1">Tải xuống tệp .json của bạn</p>
                  </div>
                  <button onClick={exportProfile} className="btn-gradient w-full justify-center mt-2">
                    Tải xuống JSON
                  </button>
                </div>

                <div className="glass-card flex flex-col items-center justify-center p-8 text-center gap-4 border-dashed">
                  <Upload className="w-10 h-10 text-purple-400" />
                  <div>
                    <h3 className="font-semibold text-white">Nhập file cấu hình</h3>
                    <p className="text-xs text-slate-400 mt-1">Tải lên tệp cấu hình để cập nhật thông tin</p>
                  </div>
                  <label className="btn-glass w-full justify-center mt-2 cursor-pointer">
                    <span>Chọn file JSON</span>
                    <input
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={importProfile}
                    />
                  </label>
                </div>
              </div>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}

export default Builder;
