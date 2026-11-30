import React from 'react';
import { BrainCircuit } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'home' | 'subjects' | 'quiz' | 'result' | 'history') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-sm text-white tracking-tight">
              KnowGap AI
            </span>
            <span className="text-slate-500 text-[11px] ml-2">
              • Hệ thống chẩn đoán lỗ hổng kiến thức học tập
            </span>
          </div>

          {/* Quick Nav */}
          <div className="flex items-center gap-6 text-[11px] font-semibold">
            <button onClick={() => setActiveTab('home')} className="hover:text-white transition-colors cursor-pointer">
              Trang chủ
            </button>
            <button onClick={() => setActiveTab('subjects')} className="hover:text-white transition-colors cursor-pointer">
              Chọn môn học
            </button>
            <button onClick={() => setActiveTab('history')} className="hover:text-white transition-colors cursor-pointer">
              Lịch sử làm bài
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-6 pt-4 border-t border-slate-800/60 text-center text-[11px] text-slate-500">
          © {new Date().getFullYear()} KnowGap AI. Tất cả quyền được bảo lưu.
        </div>
      </div>
    </footer>
  );
};