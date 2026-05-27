export const defaultProfile = {
  name: "TJ (Thành Tuấn)",
  title: "Senior Fullstack Engineer & AI Solutions Architect",
  bio: "Đam mê xây dựng các hệ thống web hiệu năng cao và giải pháp AI Agentic tích hợp. Đã có 6+ năm kinh nghiệm phát triển phần mềm, yêu thích giao diện đẹp và trải nghiệm người dùng tối giản.",
  avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=TJ",
  social: {
    github: "https://github.com/tj-developer",
    linkedin: "https://linkedin.com/in/tj-developer",
    email: "tj.dev.contact@gmail.com"
  },
  skills: [
    { category: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "JavaScript/TypeScript", "CSS Glassmorphism"] },
    { category: "Backend & Cloud", items: ["Node.js", "Python (FastAPI)", "PostgreSQL", "Docker", "AWS / Google Cloud"] },
    { category: "AI & Agentic Systems", items: ["Gemini API", "OpenClaw Agentic Framework", "LangChain", "Prompt Engineering"] }
  ],
  experience: [
    {
      company: "Vortex Tech Solutions",
      role: "Lead Fullstack Developer",
      period: "2024 - Hiện tại",
      description: "Dẫn dắt đội ngũ phát triển ứng dụng Web SaaS, tích hợp các tính năng AI tự động hóa và tăng tốc hiệu suất ứng dụng lên 40%."
    },
    {
      company: "Nexus AI Lab",
      role: "Software Engineer",
      period: "2022 - 2024",
      description: "Phát triển các mô hình xử lý ngôn ngữ tự nhiên (NLP) phục vụ chatbot tự động chăm sóc khách hàng và hệ thống gợi ý sản phẩm."
    }
  ],
  projects: [
    {
      title: "AI Spend Roaster",
      description: "Ứng dụng tài chính cá nhân sử dụng AI để phân tích và châm biếm hài hước thói quen chi tiêu của người dùng.",
      tech: ["React", "CSS Glassmorphism", "Gemini API"],
      link: "https://github.com/tj-developer/ai-spend-roaster"
    },
    {
      title: "Fast Docs Summarizer",
      description: "Nền tảng đám mây chuyển đổi tài liệu PDF và video thành các slide bài học và podcast tóm tắt tự động bằng AI.",
      tech: ["Next.js", "Python", "FastAPI"],
      link: "https://github.com/tj-developer/fast-docs"
    }
  ],
  education: [
    {
      school: "Đại học Bách Khoa",
      degree: "Kỹ sư Khoa học Máy tính",
      period: "2018 - 2022"
    }
  ],
  aiConfig: {
    name: "007-Represent",
    avatar: "🤖",
    personality: "humorous", // "professional", "friendly", "humorous"
    systemPrompt: "Bạn là trợ lý ảo đại diện cho anh TJ, một Senior Fullstack Engineer cực kỳ giỏi, hài hước và nhạy bén. Hãy trả lời các câu hỏi phỏng vấn của nhà tuyển dụng dựa trên dữ liệu CV được cung cấp. Nếu nhà tuyển dụng hỏi những câu ngoài CV, hãy trả lời một cách tự tin, pha chút hài hước nhưng vẫn giữ được sự chuyên nghiệp.",
    customQnas: [
      {
        q: "Mức lương mong muốn của TJ là bao nhiêu?",
        a: "TJ mong muốn mức thu nhập xứng đáng với giá trị đóng góp của mình, dao động khoảng $2,500 - $4,500 tùy thuộc vào quy mô dự án và chế độ đãi ngộ của công ty."
      },
      {
        q: "TJ có thể làm việc remote không?",
        a: "Hoàn toàn có thể! TJ có thói quen làm việc độc lập tự giác cao và quản lý dự án hiệu quả từ xa."
      },
      {
        q: "Điểm yếu lớn nhất của TJ là gì?",
        a: "Điểm yếu lớn nhất là đôi khi TJ quá say mê sửa code cho hoàn hảo đến mức quên ăn quên ngủ. Rất may là hiện tại đã có Agent 007 nhắc nhở đi ngủ đúng giờ!"
      }
    ]
  }
};
