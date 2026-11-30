import React, { useState, useEffect } from 'react';
import { RoadmapDay, TestResult } from '../types';
import { fetchDayStudyGuide } from '../services/aiService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import {
  BrainCircuit,
  RotateCcw,
  Clock,
  BookOpen,
  ListChecks,
  Lightbulb,
  ChevronRight,
  Sparkles,
  Loader2
} from 'lucide-react';

interface ResultDashboardProps {
  result: TestResult;
  onRetakeTest: () => void;
}

export const ResultDashboard: React.FC<ResultDashboardProps> = ({ result, onRetakeTest }) => {
  const [roadmap, setRoadmap] = useState<RoadmapDay[]>(result.gaps.roadmap || []);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);
  const [loadingDayIndex, setLoadingDayIndex] = useState<number | null>(null);

  useEffect(() => {
    setRoadmap(result.gaps.roadmap || []);
    setSelectedDayIndex(null);
    setLoadingDayIndex(null);
  }, [result.id]);

  const handleSelectDay = async (index: number) => {
    if (selectedDayIndex === index) {
      setSelectedDayIndex(null);
      return;
    }

    setSelectedDayIndex(index);
    const targetDay = roadmap[index];
    if (!targetDay) return;

    if (!targetDay.theory || !targetDay.studyGuide || targetDay.studyGuide.length === 0) {
      setLoadingDayIndex(index);
      const guide = await fetchDayStudyGuide(result.subject, targetDay);
      setRoadmap(prev =>
        prev.map((item, i) =>
          i === index
            ? {
                ...item,
                theory: guide.theory,
                studyGuide: guide.studyGuide,
                tips: guide.tips
              }
            : item
        )
      );
      setLoadingDayIndex(null);
    }
  };

  const activeDay = selectedDayIndex !== null ? roadmap[selectedDayIndex] : null;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16 pt-4">
      
      {/* Top Banner */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase border border-indigo-500/30">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Phân tích kết quả bởi Gemini AI</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            BÁO CÁO NĂNG LỰC: {result.subject.toUpperCase()}
          </h1>
          <p className="text-xs text-slate-400 flex flex-wrap items-center gap-2">
            <span>Ngày kiểm tra: {result.dateStr}</span>
            <span>•</span>
            <span className="px-2 py-0.5 rounded-md bg-indigo-500/30 text-indigo-200 font-semibold text-[11px]">
              {result.difficulty === 'easy' ? 'Độ khó: Cơ bản 🌱' : result.difficulty === 'medium' ? 'Độ khó: Vận dụng ⚡' : 'Độ khó: Khó 🔥'}
            </span>
            <span>•</span>
            <span>Tổng số câu: {result.totalQuestions}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onRetakeTest}
            className="px-4 py-2.5 rounded-xl font-bold text-xs bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-indigo-600/30"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Thi lại</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Điểm số */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase">Điểm số tổng quan</p>
            <h2 className="text-4xl font-black text-slate-900 pt-1">{result.score} <span className="text-lg font-normal text-slate-400">/ 10</span></h2>
            <p className="text-xs font-bold text-indigo-600 pt-2">Đúng {result.correctCount}/{result.totalQuestions} câu</p>
          </div>
          <div className="w-20 h-20 rounded-full bg-indigo-50 border-4 border-indigo-600 flex items-center justify-center font-black text-xl text-indigo-700">
            {Math.round((result.score / 10) * 100)}%
          </div>
        </div>

        {/* Đánh giá AI */}
        <div className="md:col-span-2 bg-indigo-950 text-white p-6 rounded-3xl border border-indigo-900/60 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs uppercase">
            <BrainCircuit className="w-4 h-4 text-indigo-400" />
            <span>Nhận xét chuyên sâu từ AI</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-medium">
            {result.gaps.overallAssessment}
          </p>
        </div>

      </div>

      {/* Biểu đồ chủ đề */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <h3 className="text-base font-extrabold text-slate-900">
          Tỷ lệ làm đúng theo từng chuyên đề
        </h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={result.topicResults} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="topic" tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748b' }} unit="%" />
              <Tooltip formatter={(value: any) => [`${value}%`, 'Tỷ lệ đúng']} />
              <Bar dataKey="percentage" radius={[8, 8, 0, 0]}>
                {result.topicResults.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Lộ trình 5 ngày */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-black text-slate-900">
              Lộ trình học cá nhân hóa 5 ngày
            </h3>
            <p className="text-xs text-slate-500">
              Nhấn vào từng ngày bên dưới để xem lý thuyết trọng tâm và hướng dẫn học chi tiết
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-[11px] font-bold self-start sm:self-auto">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Chọn 1 ngày để học ngay</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {roadmap.map((day, idx) => {
            const isSelected = selectedDayIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectDay(idx)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-indigo-50/80 border-indigo-500 ring-2 ring-indigo-500/20 shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:bg-white hover:border-indigo-300 hover:shadow-sm'
                }`}
              >
                <div className="space-y-2 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-700'
                    }`}>
                      Ngày {day.day}
                    </span>
                    <span className={`text-[10px] font-bold flex items-center gap-0.5 ${
                      isSelected ? 'text-indigo-700' : 'text-slate-400 group-hover:text-indigo-600'
                    }`}>
                      <span>{isSelected ? 'Đang xem' : 'Học ngay'}</span>
                      <ChevronRight className={`w-3 h-3 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug">{day.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{day.description}</p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-400 font-semibold w-full">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {day.durationMinutes}p</span>
                  <span className="truncate max-w-[110px]" title={day.topic}>{day.topic}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Chi tiết Lý thuyết & Hướng dẫn học khi nhấn vào ngày */}
        {activeDay ? (
          <div className="mt-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-indigo-50/70 via-white to-slate-50 border border-indigo-200 shadow-sm space-y-5 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-indigo-100">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white text-[11px] font-black uppercase">
                    Ngày {activeDay.day}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-indigo-100 text-indigo-800 text-[11px] font-bold">
                    Chủ đề: {activeDay.topic}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-indigo-500" />
                    Thời lượng: {activeDay.durationMinutes} phút
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-black text-slate-900 pt-1">
                  {activeDay.title}
                </h4>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-white px-3 py-1.5 rounded-xl border border-indigo-100 shadow-2xs shrink-0 self-start sm:self-center">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Tài liệu ôn tập cá nhân hóa</span>
              </div>
            </div>

            {loadingDayIndex === selectedDayIndex ? (
              <div className="py-8 flex flex-col items-center justify-center text-center gap-2 text-slate-500">
                <Loader2 className="w-6 h-6 text-indigo-600 animate-spin" />
                <p className="text-xs font-semibold">Đang tổng hợp lý thuyết & hướng dẫn học cho Ngày {activeDay.day}...</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Lý thuyết trọng tâm */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2.5">
                    <div className="flex items-center gap-2 text-indigo-700 font-extrabold text-xs uppercase tracking-wider">
                      <BookOpen className="w-4 h-4 text-indigo-600" />
                      <span>Lý thuyết trọng tâm & Công thức</span>
                    </div>
                    <div className="text-xs sm:text-[13px] text-slate-700 leading-relaxed whitespace-pre-line font-medium">
                      {activeDay.theory}
                    </div>
                  </div>

                  {/* Hướng dẫn học từng bước */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
                    <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-xs uppercase tracking-wider">
                      <ListChecks className="w-4 h-4 text-emerald-600" />
                      <span>Hướng dẫn học từng bước</span>
                    </div>
                    <ol className="space-y-2.5">
                      {(activeDay.studyGuide || []).map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                          <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                            {sIdx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Lưu ý & Lỗi sai cần tránh */}
                {activeDay.tips && (
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/90 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-xs font-extrabold text-amber-900 uppercase tracking-wide">
                        Lưu ý quan trọng & Bẫy cần tránh
                      </div>
                      <p className="text-xs sm:text-[13px] text-amber-900/90 leading-relaxed font-medium">
                        {activeDay.tips}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center text-xs text-slate-500 font-medium">
            Nhấn vào một thẻ ngày bất kỳ ở trên để mở <strong className="text-indigo-600">Lý thuyết trọng tâm</strong> và <strong className="text-indigo-600">Hướng dẫn học chi tiết</strong> cho buổi ôn tập đó.
          </div>
        )}
      </div>

    </div>
  );
};