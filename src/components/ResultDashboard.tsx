import React, { useState } from 'react';
import { TestResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BrainCircuit, AlertTriangle, RotateCcw, CheckCircle2, Clock, Calendar } from 'lucide-react';

interface ResultDashboardProps {
  result: TestResult;
  onRetakeTest: () => void;
}

export const ResultDashboard: React.FC<ResultDashboardProps> = ({ result, onRetakeTest }) => {
  const [roadmap, setRoadmap] = useState(result.gaps.roadmap || []);

  const toggleTask = (index: number) => {
    setRoadmap(prev => prev.map((item, i) => i === index ? { ...item, completed: !item.completed } : item));
  };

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
        <div>
          <h3 className="text-lg font-black text-slate-900">
            Lộ trình học cá nhân hóa 5 ngày
          </h3>
          <p className="text-xs text-slate-500">
            Được AI tính toán dựa trên các lỗ hổng kiến thức của bạn
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {roadmap.map((day, idx) => (
            <div
              key={idx}
              onClick={() => toggleTask(idx)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                day.completed ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200 hover:border-indigo-300'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700">
                    Ngày {day.day}
                  </span>
                  <input type="checkbox" checked={day.completed} onChange={() => {}} className="rounded text-indigo-600" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 leading-snug">{day.title}</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">{day.description}</p>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {day.durationMinutes}p</span>
                <span>{day.topic}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};