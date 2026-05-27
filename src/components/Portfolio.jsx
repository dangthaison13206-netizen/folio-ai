import React from 'react';
import { Mail, ExternalLink, Calendar, Briefcase, Award, Code2 } from 'lucide-react';

const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

function Portfolio({ profile }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* LEFT COLUMN: Personal Info Summary */}
      <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
        <div className="glass-panel p-6 text-center space-y-6">
          
          {/* Avatar Container with Glow */}
          <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-cyan-500/30 p-1 bg-gradient-to-tr from-cyan-500 to-purple-500 shadow-xl shadow-cyan-950/20">
            <img 
              src={profile.avatar || "https://api.dicebear.com/7.x/bottts/svg?seed=TJ"} 
              alt={profile.name} 
              className="w-full h-full object-cover rounded-full bg-slate-900"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">{profile.name}</h2>
            <p className="text-sm font-semibold text-gradient mt-1">{profile.title}</p>
          </div>

          <p className="text-sm text-slate-400 leading-relaxed text-justify">
            {profile.bio}
          </p>

          <hr className="border-slate-800" />

          {/* Social Links */}
          <div className="flex justify-center gap-3">
            {profile.social.github && (
              <a 
                href={profile.social.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-glass p-3 rounded-full hover:border-cyan-500 hover:text-cyan-400"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            )}
            {profile.social.linkedin && (
              <a 
                href={profile.social.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-glass p-3 rounded-full hover:border-purple-500 hover:text-purple-400"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
            )}
            {profile.social.email && (
              <a 
                href={`mailto:${profile.social.email}`} 
                className="btn-glass p-3 rounded-full hover:border-blue-500 hover:text-blue-400"
              >
                <Mail className="w-5 h-5" />
              </a>
            )}
          </div>

          {/* Prompt Suggestion Box */}
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800 text-left text-xs space-y-2">
            <p className="font-semibold text-cyan-400 flex items-center gap-1">
              <span>💡 Bạn là nhà tuyển dụng?</span>
            </p>
            <p className="text-slate-400 leading-relaxed">
              Hãy dùng **Trợ lý ảo AI** ở góc phải màn hình để hỏi bất kỳ thông tin gì về năng lực hoặc kinh nghiệm của tôi nhé!
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Skills, Experience, Projects */}
      <div className="lg:col-span-8 space-y-8">
        
        {/* SECTION: Professional Skills */}
        <section className="glass-panel p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Award className="w-5 h-5 text-cyan-400" />
            <span>Kỹ năng chuyên môn</span>
          </h3>

          <div className="space-y-4">
            {profile.skills.map((skillGroup, idx) => (
              <div key={idx} className="space-y-2">
                <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {skillGroup.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-slate-900/60 border border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:text-white transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: Work Experience */}
        <section className="glass-panel p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Briefcase className="w-5 h-5 text-purple-400" />
            <span>Kinh nghiệm làm việc</span>
          </h3>

          <div className="relative pl-6 border-l-2 border-slate-800 space-y-8">
            {profile.experience.map((exp, idx) => (
              <div key={idx} className="relative space-y-2">
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-purple-500 shadow-md shadow-purple-950" />
                
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                  <div>
                    <h4 className="text-base font-semibold text-white">{exp.role}</h4>
                    <p className="text-sm text-purple-400 font-medium">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 sm:mt-0 bg-slate-900/40 px-2 py-1 rounded border border-slate-800/60 self-start">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed text-justify">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: Highlight Projects */}
        <section className="glass-panel p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Code2 className="w-5 h-5 text-blue-400" />
            <span>Dự án tiêu biểu</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.projects.map((proj, idx) => (
              <div key={idx} className="glass-card flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                      {proj.title}
                    </h4>
                    {proj.link && (
                      <a 
                        href={proj.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-slate-500 hover:text-cyan-400 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed text-justify line-clamp-3">
                    {proj.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/40">
                  {proj.tech.map((t, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-950/20 text-cyan-400 border border-cyan-950/40"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default Portfolio;
