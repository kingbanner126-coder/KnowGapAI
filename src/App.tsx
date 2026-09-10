import React, { useState, useEffect } from 'react';
import { DifficultyLevel, TestResult, User } from './types';
import { generateQuizWithAI, analyzeTestResultsWithAI } from './services/aiService';
import { getCurrentUser, logoutUser } from './services/authService';
import { DIFFICULTY_OPTIONS } from './data/questionsData';

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SubjectSelector } from './components/SubjectSelector';
import { QuizRunner } from './components/QuizRunner';
import { ResultDashboard } from './components/ResultDashboard';
import { ProgressHistory } from './components/ProgressHistory';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { BrainCircuit, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'subjects' | 'quiz' | 'result' | 'history'>('home');
  const [history, setHistory] = useState<TestResult[]>([]);
  const [currentResult, setCurrentResult] = useState<TestResult | null>(null);
  const [currentQuestions, setCurrentQuestions] = useState<any[]>([]);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [currentSubject, setCurrentSubject] = useState<{ id: string; name: string }>({ id: 'toan', name: 'Toán học' });
  const [currentDifficulty, setCurrentDifficulty] = useState<DifficultyLevel>('hard');

  // Auth state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    // Load current user
    const user = getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }

    // Load history
    try {
      const saved = localStorage.getItem('knowgap_history_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setHistory(parsed);
          setCurrentResult(parsed[parsed.length - 1]);
        }
      }
    } catch (e) {
      console.warn('Could not parse localStorage history:', e);
    }
  }, []);

  const saveHistory = (newHistory: TestResult[]) => {
    setHistory(newHistory);
    try {
      localStorage.setItem('knowgap_history_v1', JSON.stringify(newHistory));
    } catch (e) {
      console.warn('Could not save history to localStorage:', e);
    }
  };

  const handleOpenAuthModal = (mode: 'login' | 'register') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
  };

  // Hàm khởi tạo đề thi mới bằng AI theo từng môn học và độ khó
  const handleStartQuiz = async (
    subjectParam?: { id: string; name: string },
    difficultyParam?: DifficultyLevel
  ) => {
    const targetSubject = subjectParam || currentSubject;
    const targetDifficulty = difficultyParam || currentDifficulty;

    if (subjectParam) {
      setCurrentSubject(subjectParam);
    }
    if (difficultyParam) {
      setCurrentDifficulty(difficultyParam);
    }

    setIsGeneratingQuiz(true);
    const newQuestions = await generateQuizWithAI(
      targetSubject.id,
      targetSubject.name,
      targetDifficulty
    );
    setCurrentQuestions(newQuestions);
    setIsGeneratingQuiz(false);
    setActiveTab('quiz');
  };

  const handleSubmitQuiz = async (userAnswers: Record<number, number>) => {
    let correctCount = 0;
    const topicStats: Record<string, { total: number; correct: number }> = {};
    const wrongQuestions = [];

    for (const q of currentQuestions) {
      if (!topicStats[q.topic]) {
        topicStats[q.topic] = { total: 0, correct: 0 };
      }
      topicStats[q.topic].total += 1;

      const selectedOpt = userAnswers[q.id];
      if (selectedOpt === q.correctAnswer) {
        correctCount += 1;
        topicStats[q.topic].correct += 1;
      } else {
        wrongQuestions.push(q);
      }
    }

    const totalQuestions = currentQuestions.length || 10;
    const score = Number(((correctCount / totalQuestions) * 10).toFixed(1));

    const topicResults = Object.entries(topicStats).map(([topic, stat]) => {
      const pct = Math.round((stat.correct / stat.total) * 100);
      let status: 'Tốt' | 'Khá' | 'Cần cải thiện' | 'Lỗ hổng kiến thức' = 'Tốt';
      let color = '#10B981';

      if (pct < 40) {
        status = 'Lỗ hổng kiến thức';
        color = '#EF4444';
      } else if (pct < 60) {
        status = 'Cần cải thiện';
        color = '#F97316';
      } else if (pct < 80) {
        status = 'Khá';
        color = '#EAB308';
      }

      return {
        topic,
        total: stat.total,
        correct: stat.correct,
        percentage: pct,
        status,
        color
      };
    });

    const gapAnalysis = await analyzeTestResultsWithAI(
      score,
      totalQuestions,
      correctCount,
      topicResults,
      wrongQuestions,
      currentSubject.name
    );

    const now = new Date();
    const dateStr = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;

    const newResult: TestResult = {
      id: `attempt-${Date.now()}`,
      timestamp: Date.now(),
      dateStr,
      subject: currentSubject.name,
      difficulty: currentDifficulty,
      userId: currentUser?.id,
      score,
      totalQuestions,
      correctCount,
      topicResults,
      gaps: gapAnalysis,
      userAnswers
    };

    const updatedHistory = [...history, newResult];
    saveHistory(updatedHistory);
    setCurrentResult(newResult);
    setActiveTab('result');
  };

  const activeDiffOption = DIFFICULTY_OPTIONS.find(d => d.id === currentDifficulty) || DIFFICULTY_OPTIONS[2];

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 font-sans flex flex-col selection:bg-indigo-200 selection:text-indigo-900">
      
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasResult={Boolean(currentResult)}
        currentUser={currentUser}
        onOpenAuthModal={handleOpenAuthModal}
        onLogout={handleLogout}
      />

      <main className="grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        {/* Màn hình chờ khi AI đang sinh câu hỏi mới */}
        {isGeneratingQuiz ? (
          <div className="min-h-[400px] flex flex-col items-center justify-center p-8 text-center space-y-4 bg-white rounded-3xl border border-indigo-100 shadow-sm my-8">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center animate-bounce shadow-lg shadow-indigo-500/30">
              <BrainCircuit className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900 flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500 animate-spin" />
                Gemini AI đang biên soạn đề thi môn {currentSubject.name}...
              </h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Mức độ yêu cầu: <strong className="text-indigo-600 font-bold">{activeDiffOption.label}</strong> ({activeDiffOption.scoreRange}).
                Đang tạo mới 10 câu trắc nghiệm ngẫu nhiên phủ khắp 5 chuyên đề.
              </p>
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'home' && (
              <HeroSection
                onStartQuiz={() => handleStartQuiz(currentSubject, currentDifficulty)}
                onSelectSubject={() => setActiveTab('subjects')}
                currentUser={currentUser}
                currentDifficulty={currentDifficulty}
                onSelectDifficulty={(diff) => setCurrentDifficulty(diff)}
                onOpenAuthModal={handleOpenAuthModal}
              />
            )}

            {activeTab === 'subjects' && (
              <SubjectSelector
                onSelectSubject={(subject, diff) => handleStartQuiz(subject, diff || currentDifficulty)}
                currentDifficulty={currentDifficulty}
                onDifficultyChange={(diff) => setCurrentDifficulty(diff)}
              />
            )}

            {activeTab === 'quiz' && (
              <QuizRunner
                questions={currentQuestions}
                onSubmitQuiz={handleSubmitQuiz}
                onCancel={() => setActiveTab('subjects')}
                subjectName={currentSubject.name}
                difficulty={currentDifficulty}
              />
            )}

            {activeTab === 'result' && currentResult && (
              <ResultDashboard
                result={currentResult}
                onRetakeTest={() => handleStartQuiz(currentSubject, currentDifficulty)}
              />
            )}

            {activeTab === 'history' && (
              <ProgressHistory
                history={history}
                onSelectResult={(res) => {
                  setCurrentResult(res);
                  setActiveTab('result');
                }}
                onRetakeTest={() => handleStartQuiz(currentSubject, currentDifficulty)}
                onStartSubjectQuiz={(subj) => handleStartQuiz(subj, currentDifficulty)}
              />
            )}
          </>
        )}
      </main>

      <Footer
        setActiveTab={setActiveTab}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
        onAuthSuccess={handleAuthSuccess}
      />

    </div>
  );
}