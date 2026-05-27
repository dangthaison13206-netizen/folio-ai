import React, { useState } from 'react';
import { Plus, Trash2, Download, Upload, User, Briefcase, Award, MessageSquare, Terminal } from 'lucide-react';

function Builder({ profile, setProfile }) {
  const [activeTab, setActiveTab] = useState('personal');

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
        if (parsed.name && parsed.skills && parsed.aiConfig) {
          setProfile(parsed);
          alert("Nhập hồ sơ thành công!");
        } else {
          alert("File JSON không đúng định dạng mẫu hồ sơ FolioAI.");
        }
      } catch (err) {
        alert("Lỗi đọc file JSON.");
      }
    };
    fileReader.readAsText(event.target.files[0]);
  };

  return (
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
                <label className="block text-xs text-slate-400 font-semibold mb-2">HỌ VÀ TÊN</label>
                <input
                  type="text"
                  className="glass-input"
                  value={profile.name}
                  onChange={(e) => updateField('name', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 font-semibold mb-2">CHỨC DANH / VỊ TRÍ</label>
                <input
                  type="text"
                  className="glass-input"
                  value={profile.title}
                  onChange={(e) => updateField('title', e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 font-semibold mb-2">GIỚI THIỆU BẢN THÂN</label>
              <textarea
                rows={4}
                className="glass-input resize-none"
                value={profile.bio}
                onChange={(e) => updateField('bio', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 font-semibold mb-2">URL ẢNH ĐẠI DIỆN (AVATAR)</label>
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
                      <label className="block text-xs text-slate-400 mb-1">CÁC KỸ NĂNG (cách nhau bởi dấu phẩy)</label>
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

                    <div>
                      <label className="block text-xs text-slate-400 mb-1">MÔ TẢ CHI TIẾT</label>
                      <textarea
                        rows={3}
                        className="glass-input resize-none"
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
                        <label className="block text-xs text-slate-400 mb-1">LIÊN KẾT (GITHUB / DEMO)</label>
                        <input
                          type="text"
                          className="glass-input"
                          value={proj.link}
                          onChange={(e) => handleProjChange(index, 'link', e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 mb-1">CÔNG NGHỆ SỬ DỤNG (cách nhau bởi dấu phẩy)</label>
                      <input
                        type="text"
                        className="glass-input"
                        value={proj.tech.join(', ')}
                        onChange={(e) => handleProjChange(index, 'tech', e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 mb-1">MÔ TẢ NGẮN DỰ ÁN</label>
                      <textarea
                        rows={2}
                        className="glass-input resize-none"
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
                className="glass-input resize-none"
                value={profile.aiConfig.systemPrompt}
                onChange={(e) => updateAiField('systemPrompt', e.target.value)}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-semibold text-slate-300">CÁC CÂU HỎI & TRẢ LỜI ĐỊNH SẴN (Q&A TÙY CHỈNH)</h3>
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
                        className="glass-input resize-none"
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
              Bạn có thể xuất toàn bộ thông tin CV và cấu hình AI Agent của mình thành một tệp tin JSON để lưu trữ dự phòng, hoặc tải lên lại sau này để tiếp tục chỉnh sửa.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="glass-card flex flex-col items-center justify-center p-8 text-center gap-4 border-dashed">
                <Download className="w-10 h-10 text-cyan-400 animate-bounce" />
                <div>
                  <h3 className="font-semibold text-white">Xuất file cấu hình</h3>
                  <p className="text-xs text-slate-400 mt-1">Tải xuống tệp .json chứa mọi dữ liệu hồ sơ của bạn</p>
                </div>
                <button onClick={exportProfile} className="btn-gradient w-full justify-center mt-2">
                  Tải xuống JSON
                </button>
              </div>

              <div className="glass-card flex flex-col items-center justify-center p-8 text-center gap-4 border-dashed">
                <Upload className="w-10 h-10 text-purple-400" />
                <div>
                  <h3 className="font-semibold text-white">Nhập file cấu hình</h3>
                  <p className="text-xs text-slate-400 mt-1">Tải lên tệp cấu hình JSON đã lưu để cập nhật tức thì</p>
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
  );
}

export default Builder;
