import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Builder from './components/Builder';
import PublicPortfolio from './components/PublicPortfolio';
import { Sparkles } from 'lucide-react';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen pb-12">
        {/* Global Navigation Header (Rendered on all pages except public portfolio view) */}
        <Routes>
          {/* Suppress header on public portfolio view so it looks like a custom personal site */}
          <Route path="/p/:slug" element={null} />
          <Route
            path="*"
            element={
              <header className="sticky top-0 z-50 w-full glass-panel px-6 py-4 mb-8 flex justify-between items-center rounded-none border-t-0 border-x-0">
                <Link to="/" className="flex items-center gap-2 decoration-none text-white">
                  <div className="bg-gradient-to-r from-cyan-500 to-purple-500 p-2 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold tracking-tight flex items-center gap-1.5">
                      Folio<span className="text-gradient">AI</span>
                    </h1>
                    <p className="text-xs text-slate-400 hidden sm:block">Kiến tạo CV AI & SaaS Platform</p>
                  </div>
                </Link>

                <div className="flex items-center gap-4">
                  <Link to="/dashboard" className="text-xs text-slate-300 hover:text-white transition-colors">
                    Bảng điều khiển
                  </Link>
                  <Link
                    to="/auth"
                    className="btn-gradient py-2 px-4 text-xs flex items-center gap-1"
                  >
                    Đăng nhập / Đăng ký
                  </Link>
                </div>
              </header>
            }
          />
        </Routes>

        {/* Route Handlers */}
        <div className="container px-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/builder/:id" element={<Builder />} />
            {/* Public Portfolio path must be outside global container since it manages its own page layout */}
            <Route path="/p/:slug" element={<PublicPortfolio />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
