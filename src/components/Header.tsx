import React, { useState, useRef, useEffect } from 'react';
import { BrainCircuit, LogIn, UserPlus, LogOut, User as UserIcon, ChevronDown, Sparkles } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  activeTab: 'home' | 'subjects' | 'quiz' | 'result' | 'history';
  setActiveTab: (tab: 'home' | 'subjects' | 'quiz' | 'result' | 'history') => void;
  hasResult: boolean;
  currentUser: User | null;
  onOpenAuthModal: (mode: 'login' | 'register') => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  hasResult,
  currentUser,
  onOpenAuthModal,
  onLogout
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Branding */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:bg-indigo-500 transition-all">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-white">
                KnowGap<span className="text-indigo-400">.AI</span>
              </span>
              <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
                Chẩn đoán Lỗ hổng Kiến thức
              </p>
            </div>
          </div>

          {/* Right section: Navigation & Auth */}
          <div className="flex items-center gap-3">
            {/* Navigation Tabs */}
            <nav className="flex items-center gap-1 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/50 text-xs font-bold">
              <button
                onClick={() => setActiveTab('home')}
                className={`px-3 sm:px-4 py-2 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'home' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Trang chủ
              </button>
              <button
                onClick={() => setActiveTab('subjects')}
                className={`px-3 sm:px-4 py-2 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'subjects' || activeTab === 'quiz' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Môn học
              </button>
              {hasResult && (
                <button
                  onClick={() => setActiveTab('result')}
                  className={`px-3 sm:px-4 py-2 rounded-lg transition-all cursor-pointer ${
                    activeTab === 'result' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Báo cáo AI
                </button>
              )}
              <button
                onClick={() => setActiveTab('history')}
                className={`px-3 sm:px-4 py-2 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'history' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Lịch sử
              </button>
            </nav>

            {/* Auth section */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
              {currentUser ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium transition-all cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-lg bg-indigo-950 border border-indigo-500/30 flex items-center justify-center text-sm shadow-xs">
                      {currentUser.avatar || '🎓'}
                    </span>
                    <div className="text-left hidden sm:block">
                      <div className="font-bold text-slate-200 leading-tight flex items-center gap-1.5">
                        <span>{currentUser.name}</span>
                      </div>
                      <span className="text-[10px] text-indigo-400 font-semibold">
                        {currentUser.grade || 'Học viên'}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {/* Profile Dropdown */}
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                      <div className="p-3 border-b border-slate-100 bg-slate-50/80 rounded-xl mb-1">
                        <div className="flex items-center gap-2.5">
                          <span className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-lg">
                            {currentUser.avatar || '🎓'}
                          </span>
                          <div className="overflow-hidden">
                            <div className="font-bold text-xs text-slate-900 truncate">{currentUser.name}</div>
                            <div className="text-[11px] text-slate-500 truncate">{currentUser.email}</div>
                            <div className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold">
                              {currentUser.grade || 'Học viên'}
                            </div>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setActiveTab('history');
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        <span>Lịch sử bài thi của tôi</span>
                      </button>

                      <button
                        onClick={() => {
                          onLogout();
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        <span>Đăng xuất</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenAuthModal('login')}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Đăng nhập</span>
                  </button>
                  <button
                    onClick={() => onOpenAuthModal('register')}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Đăng ký</span>
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};