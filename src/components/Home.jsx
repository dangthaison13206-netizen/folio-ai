import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Crown, Zap, ShieldCheck, Globe, Star, Shield } from 'lucide-react';

function Home() {
  return (
    <div className="space-y-24 py-12">
      
      {/* 1. HERO SECTION */}
      <section className="text-center max-w-3xl mx-auto space-y-6 animate-fade-in">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/30 text-cyan-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Nền tảng tạo CV AI thế hệ mới</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Kiến tạo Portfolio & CV <br />
          <span className="text-gradient">Tương tác AI</span> của bạn
        </h1>

        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Nền tảng giúp lập trình viên tạo trang cá nhân Glassmorphism tuyệt đẹp chỉ trong 5 phút, đính kèm Trợ lý ảo đại diện trả lời phỏng vấn nhà tuyển dụng 24/7.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link to="/auth" className="btn-gradient py-3 px-6 text-sm font-semibold tracking-wide">
            Bắt đầu miễn phí
          </Link>
          <a href="/p/tj-developer" className="btn-glass py-3 px-6 text-sm font-semibold hover:border-slate-700">
            Xem bản Demo
          </a>
        </div>
      </section>

      {/* 2. CORE FEATURES SECTION */}
      <section className="space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Tính năng đột phá</h2>
          <p className="text-sm text-slate-400">FolioAI trang bị những công nghệ hiện đại giúp bạn nổi bật trước nhà tuyển dụng</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 space-y-4">
            <div className="p-3 bg-cyan-950/20 text-cyan-400 rounded-xl border border-cyan-800/20 w-fit">
              <Zap className="w-6 h-6 animate-bounce" />
            </div>
            <h3 className="text-lg font-bold text-white">AI CV Co-pilot</h3>
            <p className="text-sm text-slate-400 leading-relaxed text-justify">
              Đánh bóng mô tả kinh nghiệm, dự án chỉ bằng 1 cú click. AI sẽ tái cấu trúc câu chữ theo quy chuẩn chuyên nghiệp nhất.
            </p>
          </div>

          <div className="glass-panel p-6 space-y-4">
            <div className="p-3 bg-purple-950/20 text-purple-400 rounded-xl border border-purple-800/20 w-fit">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">AI Representative (Chatbot)</h3>
            <p className="text-sm text-slate-400 leading-relaxed text-justify">
              "Bản sao số" tự động đối thoại, trả lời mức lương mong muốn, kỹ năng nổi bật khi bạn đang ngủ hoặc bận việc.
            </p>
          </div>

          <div className="glass-panel p-6 space-y-4">
            <div className="p-3 bg-blue-950/20 text-blue-400 rounded-xl border border-blue-800/20 w-fit">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Xuất bản 1-click & Custom Domain</h3>
            <p className="text-sm text-slate-400 leading-relaxed text-justify">
              Sở hữu đường dẫn trực tuyến và dễ dàng cấu hình tên miền riêng chuyên nghiệp để đính kèm vào hồ sơ xin việc của bạn.
            </p>
          </div>
        </div>
      </section>

      {/* 3. PRICING TABLE SECTION */}
      <section className="space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Gói cước linh hoạt</h2>
          <p className="text-sm text-slate-400">Chọn gói cước phù hợp với nhu cầu phát triển thương hiệu cá nhân của bạn</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Free Plan */}
          <div className="glass-panel p-8 space-y-6 relative flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">GÓI CƠ BẢN</span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">$0</span>
                <span className="text-sm text-slate-500">/ mãi mãi</span>
              </div>
              <p className="text-xs text-slate-400">Thích hợp cho cá nhân muốn có một trang CV cơ bản trực tuyến.</p>
              <hr className="border-slate-800" />
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">✓ Tạo tối đa 1 Portfolio</li>
                <li className="flex items-center gap-2">✓ Giao diện Glassmorphism chuẩn</li>
                <li className="flex items-center gap-2">✓ AI Chatbot chế độ giả lập (Offline)</li>
                <li className="flex items-center gap-2 text-slate-500">✗ Custom Domain</li>
                <li className="flex items-center gap-2 text-slate-500">✗ Đàm thoại AI trực tuyến Live</li>
              </ul>
            </div>
            <Link to="/auth" className="btn-glass justify-center py-2.5 mt-6 w-full text-xs">
              Sử dụng miễn phí
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="glass-panel p-8 space-y-6 border-cyan-500/40 relative flex flex-col justify-between shadow-lg shadow-cyan-950/10">
            <div className="absolute top-4 right-4 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold px-2 py-0.5 rounded border border-cyan-500/20 flex items-center gap-1">
              <Crown className="w-3 h-3" /> PHỔ BIẾN NHẤT
            </div>
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-cyan-400 tracking-wider uppercase">GÓI CHUYÊN NGHIỆP</span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">$9</span>
                <span className="text-sm text-slate-500">/ tháng</span>
              </div>
              <p className="text-xs text-slate-400">Toàn bộ sức mạnh AI để giúp bạn nổi bật nhất trước nhà tuyển dụng.</p>
              <hr className="border-slate-800" />
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2 text-cyan-400">✓ Không giới hạn số lượng CV</li>
                <li className="flex items-center gap-2">✓ Mở khóa toàn bộ kho giao diện</li>
                <li className="flex items-center gap-2">✓ Tích hợp chat Gemini API trực tuyến</li>
                <li className="flex items-center gap-2">✓ Hỗ trợ Custom Domain cá nhân</li>
                <li className="flex items-center gap-2">✓ Không giới hạn AI Polish nội dung</li>
              </ul>
            </div>
            <Link to="/auth" className="btn-gradient justify-center py-2.5 mt-6 w-full text-xs">
              Nâng cấp gói Pro ngay
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FOOTER */}
      <footer className="text-center text-xs text-slate-600 pt-8 border-t border-slate-900">
        <p>© 2026 FolioAI SaaS. Phát triển bởi Agent 007 cho anh TJ.</p>
      </footer>

    </div>
  );
}

export default Home;
