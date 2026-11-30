import React, { useState } from 'react';
import { AVAILABLE_SUBJECTS, SUBJECT_TOPICS, DIFFICULTY_OPTIONS } from '../data/questionsData';
import { DifficultyLevel, Subject } from '../types';
import { 
  Calculator, 
  Zap, 
  FlaskConical, 
  Code2, 
  BookOpen, 
  Languages, 
  ArrowRight, 
  CheckCircle, 
  Sparkles,
  Flame,
  Sliders,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

interface SubjectSelectorProps {
  onSelectSubject: (subject: { id: string; name: string }, difficulty?: DifficultyLevel) => void;
  currentDifficulty?: DifficultyLevel;
  onDifficultyChange?: (difficulty: DifficultyLevel) => void;
  embedded?: boolean;
}

export const SubjectSelector: React.FC<SubjectSelectorProps> = ({
  onSelectSubject,
  currentDifficulty = 'hard',
  onDifficultyChange,
  embedded = false
}) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>(currentDifficulty);

  React.useEffect(() => {
    setSelectedDifficulty(currentDifficulty);
  }, [currentDifficulty]);

  const handleDifficultyClick = (diff: DifficultyLevel) => {
    setSelectedDifficulty(diff);
    if (onDifficultyChange) {
      onDifficultyChange(diff);
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Calculator': return <Calculator className="w-6 h-6 text-white" />;
      case 'Zap': return <Zap className="w-6 h-6 text-white" />;
      case 'FlaskConical': return <FlaskConical className="w-6 h-6 text-white" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-white" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-white" />;
      case 'Languages': return <Languages className="w-6 h-6 text-white" />;
      default: return <BookOpen className="w-6 h-6 text-white" />;
    }
  };

  const activeDiffOption = DIFFICULTY_OPTIONS.find(d => d.id === selectedDifficulty) || DIFFICULTY_OPTIONS[2];

  return (
    <div className={`space-y-8 ${embedded ? '' : 'pb-12'}`}>
      
      {/* Section Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Hỗ trợ toàn diện 6 Môn học THPT</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
          Chọn môn học & Mức độ khó
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Tự do chọn độ khó mong muốn và môn thi. Gemini AI sẽ tự động sinh ngẫu nhiên bộ đề kiểm tra và chẩn đoán năng lực tương ứng.
        </p>
      </div>

      {/* DIFFICULTY SELECTOR COMPONENT */}
      <div className="max-w-4xl mx-auto bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Chọn mức độ khó của đề thi:
            </span>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Đang chọn: <strong className="text-indigo-600">{activeDiffOption.label}</strong> ({activeDiffOption.scoreRange})
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {DIFFICULTY_OPTIONS.map((opt) => {
            const isSelected = selectedDifficulty === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleDifficultyClick(opt.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? opt.id === 'hard'
                      ? 'bg-rose-50/60 border-rose-400 ring-2 ring-rose-500/20 shadow-sm'
                      : opt.id === 'medium'
                      ? 'bg-indigo-50/60 border-indigo-400 ring-2 ring-indigo-500/20 shadow-sm'
                      : 'bg-emerald-50/60 border-emerald-400 ring-2 ring-emerald-500/20 shadow-sm'
                    : 'bg-slate-50/70 border-slate-200 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      opt.id === 'hard'
                        ? 'bg-rose-100 text-rose-700'
                        : opt.id === 'medium'
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {opt.scoreRange}
                    </span>
                    {isSelected && (
                      <CheckCircle className={`w-4 h-4 ${
                        opt.id === 'hard' ? 'text-rose-600' : opt.id === 'medium' ? 'text-indigo-600' : 'text-emerald-600'
                      }`} />
                    )}
                  </div>
                  <div className="font-extrabold text-sm text-slate-900 pt-1">
                    {opt.label}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {opt.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {AVAILABLE_SUBJECTS.map((subject) => {
          const topics = SUBJECT_TOPICS[subject.id] || ['Chuyên đề 1', 'Chuyên đề 2', 'Chuyên đề 3', 'Chuyên đề 4', 'Chuyên đề 5'];

          return (
            <div
              key={subject.id}
              className="rounded-2xl border transition-all duration-200 flex flex-col justify-between p-6 relative overflow-hidden bg-white border-slate-200 shadow-md hover:shadow-xl hover:-translate-y-1 hover:border-indigo-300"
            >
              {/* Badge for status and difficulty */}
              <div className={`absolute top-4 right-4 px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 border ${
                selectedDifficulty === 'hard'
                  ? 'bg-rose-50 border-rose-200 text-rose-700'
                  : selectedDifficulty === 'medium'
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-700'
              }`}>
                {selectedDifficulty === 'hard' ? <Flame className="w-3.5 h-3.5 text-rose-500" /> : <Sparkles className="w-3.5 h-3.5" />}
                <span>10 câu • {activeDiffOption.badge}</span>
              </div>

              {/* Card Header & Icon */}
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${subject.color} flex items-center justify-center shadow-md`}>
                  {getIcon(subject.icon)}
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    {subject.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed min-h-[36px]">
                    {subject.description}
                  </p>
                </div>
              </div>

              {/* Topics breakdown info inside card */}
              <div className="my-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5 text-xs text-slate-800">
                <div className="font-semibold flex items-center gap-1 text-indigo-700">
                  <CheckCircle className="w-3.5 h-3.5 text-indigo-600" />
                  <span>5 Chuyên đề trọng tâm:</span>
                </div>
                <div className="text-[11px] text-slate-600 font-medium leading-relaxed">
                  {topics.join(' • ')}
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="pt-2 mt-auto">
                <button
                  id={`btn-subject-${subject.id}`}
                  onClick={() => onSelectSubject({ id: subject.id, name: subject.name }, selectedDifficulty)}
                  className="w-full py-2.5 px-4 rounded-xl font-bold text-xs bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Bắt đầu thi môn {subject.name} ({activeDiffOption.badge})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
