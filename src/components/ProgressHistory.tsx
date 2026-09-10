import React, { useState } from 'react';
import { TestResult } from '../types';
import { AVAILABLE_SUBJECTS } from '../data/questionsData';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid 
} from 'recharts';
import { 
  TrendingUp, 
  History, 
  Award, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  Eye, 
  RotateCcw,
  BookOpen,
  Calculator,
  Zap,
  FlaskConical,
  Code2,
  Languages,
  Layers,
  Flame,
  ArrowRight
} from 'lucide-react';

interface ProgressHistoryProps {
  history: TestResult[];
  onSelectResult: (result: TestResult) => void;
  onRetakeTest: () => void;
  onStartSubjectQuiz?: (subject: { id: string; name: string }) => void;
}

export const ProgressHistory: React.FC<ProgressHistoryProps> = ({
  history,
  onSelectResult,
  onRetakeTest,
  onStartSubjectQuiz
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  const getSubjectIcon = (iconName: string, className: string = "w-4 h-4") => {
    switch (iconName) {
      case 'Calculator': return <Calculator className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'FlaskConical': return <FlaskConical className={className} />;
      case 'Code2': return <Code2 className={className} />;
      case 'BookOpen': return <BookOpen className={className} />;
      case 'Languages': return <Languages className={className} />;
      default: return <BookOpen className={className} />;
    }
  };

  const getSubjectMeta = (subjectName: string) => {
    return AVAILABLE_SUBJECTS.find(s => s.name.toLowerCase() === subjectName.toLowerCase()) || {
      id: 'toan',
      name: subjectName,
      icon: 'BookOpen',
      color: 'from-blue-600 to-indigo-600'
    };
  };

  if (!history || history.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-12 text-center bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
          <History className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">Chưa có dữ liệu lịch sử kiểm tra</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Hãy hoàn thành bài kiểm tra đầu tiên ở bất kỳ môn học nào để KnowGap AI bắt đầu theo dõi sự tiến bộ và lộ trình lấp lỗ hổng kiến thức của bạn.
        </p>
        <button
          onClick={onRetakeTest}
          className="px-5 py-2.5 rounded-xl font-bold text-xs bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer inline-flex items-center gap-2"
        >
          <span>Làm bài kiểm tra ngay</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // Count tests per subject
  const subjectCounts: Record<string, number> = {};
  AVAILABLE_SUBJECTS.forEach(s => {
    subjectCounts[s.name] = history.filter(item => item.subject?.toLowerCase() === s.name.toLowerCase()).length;
  });

  // Filtered list based on active tab
  const filteredHistory = selectedSubject === 'all'
    ? history
    : history.filter(item => item.subject?.toLowerCase() === selectedSubject.toLowerCase());

  // Grouped history by subject for "all" tab
  const groupedBySubject = AVAILABLE_SUBJECTS.map(subj => ({
    subject: subj,
    items: history.filter(h => h.subject?.toLowerCase() === subj.name.toLowerCase())
  })).filter(group => group.items.length > 0);

  // Stats for the active subject view
  const activeSubjectAttempts = filteredHistory.length;
  const highestScore = activeSubjectAttempts > 0 ? Math.max(...filteredHistory.map(h => h.score)) : 0;
  const latestScore = activeSubjectAttempts > 0 ? filteredHistory[filteredHistory.length - 1].score : 0;
  const avgScore = activeSubjectAttempts > 0
    ? (filteredHistory.reduce((acc, cur) => acc + cur.score, 0) / activeSubjectAttempts).toFixed(1)
    : '0';

  // Format line chart data
  const lineChartData = filteredHistory.map((item, index) => ({
    attempt: `Lần ${index + 1} (${item.dateStr})`,
    score: item.score,
    correctCount: item.correctCount
  }));

  // Topic aggregated averages for active subject view
  const topicStats: Record<string, { totalPct: number; count: number }> = {};
  filteredHistory.forEach(item => {
    item.topicResults?.forEach(tr => {
      if (!topicStats[tr.topic]) {
        topicStats[tr.topic] = { totalPct: 0, count: 0 };
      }
      topicStats[tr.topic].totalPct += tr.percentage;
      topicStats[tr.topic].count += 1;
    });
  });

  const topicAverages = Object.entries(topicStats).map(([topic, stat]) => ({
    topic,
    avg: Math.round(stat.totalPct / stat.count)
  })).sort((a, b) => a.avg - b.avg);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
        <div>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Theo dõi sự tiến bộ theo môn
          </h2>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight pt-1">
            Lịch sử kiểm tra theo từng môn học
          </h1>
        </div>

        <button
          onClick={onRetakeTest}
          className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm flex items-center gap-1.5 transition-all cursor-pointer w-fit"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Kiểm tra lần tiếp theo</span>
        </button>
      </div>

      {/* Subject Filter Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {/* Tab: Tất cả */}
          <button
            onClick={() => setSelectedSubject('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
              selectedSubject === 'all'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Tất cả môn</span>
            <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
              selectedSubject === 'all' ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-600'
            }`}>
              {history.length}
            </span>
          </button>

          {/* Individual Subject Tabs */}
          {AVAILABLE_SUBJECTS.map((subj) => {
            const count = subjectCounts[subj.name] || 0;
            const isSelected = selectedSubject.toLowerCase() === subj.name.toLowerCase();

            return (
              <button
                key={subj.id}
                onClick={() => setSelectedSubject(subj.name)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {getSubjectIcon(subj.icon, "w-3.5 h-3.5")}
                <span>{subj.name}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  isSelected 
                    ? 'bg-indigo-700 text-white' 
                    : count > 0 
                    ? 'bg-indigo-50 text-indigo-700 font-extrabold' 
                    : 'bg-slate-100 text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MODE 1: ALL SUBJECTS VIEW */}
      {selectedSubject === 'all' && (
        <div className="space-y-8">
          
          {/* Quick Subject Overview Cards */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Tổng quan 6 môn học
              </h3>
              <span className="text-xs text-slate-500 font-medium">
                Chọn môn để xem chi tiết
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {AVAILABLE_SUBJECTS.map(subj => {
                const count = subjectCounts[subj.name] || 0;
                const subjHistory = history.filter(h => h.subject?.toLowerCase() === subj.name.toLowerCase());
                const best = count > 0 ? Math.max(...subjHistory.map(h => h.score)) : null;

                return (
                  <button
                    key={subj.id}
                    onClick={() => setSelectedSubject(subj.name)}
                    className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-md transition-all text-left space-y-2 cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${subj.color} text-white flex items-center justify-center shadow-xs`}>
                        {getSubjectIcon(subj.icon, "w-4 h-4 text-white")}
                      </div>
                      <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-md ${
                        count > 0 ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {count} lần
                      </span>
                    </div>

                    <div>
                      <div className="font-bold text-xs text-slate-800 group-hover:text-indigo-600 transition-colors">
                        {subj.name}
                      </div>
                      <div className="text-[11px] text-slate-500 pt-0.5">
                        {best !== null ? `Cao nhất: ${best}/10` : 'Chưa thi'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grouped History By Subject Sections */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Danh sách bài làm phân chia theo từng môn
            </h3>

            {groupedBySubject.map(({ subject: subj, items }) => (
              <div key={subj.id} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${subj.color} text-white flex items-center justify-center shadow-xs`}>
                      {getSubjectIcon(subj.icon, "w-5 h-5 text-white")}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                        Môn {subj.name}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Đã thực hiện {items.length} lần kiểm tra • Điểm cao nhất: {Math.max(...items.map(i => i.score))}/10
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedSubject(subj.name)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors cursor-pointer"
                    >
                      Xem biểu đồ môn
                    </button>
                    {onStartSubjectQuiz && (
                      <button
                        onClick={() => onStartSubjectQuiz({ id: subj.id, name: subj.name })}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Thi lại</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Table of attempts for this subject */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 font-bold bg-slate-50/70">
                        <th className="p-2.5">Lần thi / Ngày</th>
                        <th className="p-2.5">Độ khó</th>
                        <th className="p-2.5">Điểm số</th>
                        <th className="p-2.5">Số câu đúng</th>
                        <th className="p-2.5">Chủ đề yếu nhất</th>
                        <th className="p-2.5 text-right">Chi tiết</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {items.map((item, idx) => {
                        const weakest = item.gaps?.weakestTopics?.[0]?.topic || item.topicResults?.[0]?.topic || 'Kiến thức cốt lõi';
                        const diffBadge = item.difficulty === 'easy' ? '🌱 Cơ bản' : item.difficulty === 'medium' ? '⚡ Vận dụng' : '🔥 Khó';
                        const diffColor = item.difficulty === 'easy' ? 'bg-emerald-50 text-emerald-700' : item.difficulty === 'medium' ? 'bg-indigo-50 text-indigo-700' : 'bg-rose-50 text-rose-700';

                        return (
                          <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-2.5 font-semibold text-slate-900">
                              Lần {idx + 1} <span className="text-slate-400 font-normal">({item.dateStr})</span>
                            </td>
                            <td className="p-2.5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${diffColor}`}>
                                {diffBadge}
                              </span>
                            </td>
                            <td className="p-2.5 font-extrabold text-indigo-600">
                              {item.score}/10
                            </td>
                            <td className="p-2.5 text-slate-700">
                              {item.correctCount}/{item.totalQuestions} câu
                            </td>
                            <td className="p-2.5">
                              <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-bold text-[11px] border border-rose-200">
                                🔴 {weakest}
                              </span>
                            </td>
                            <td className="p-2.5 text-right">
                              <button
                                onClick={() => onSelectResult(item)}
                                className="px-3 py-1 rounded-lg text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Xem báo cáo</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* MODE 2: SINGLE SUBJECT VIEW */}
      {selectedSubject !== 'all' && (
        <div className="space-y-6">
          
          {/* Empty state if subject has 0 tests */}
          {activeSubjectAttempts === 0 ? (
            <div className="p-10 text-center bg-white rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                {getSubjectIcon(getSubjectMeta(selectedSubject).icon, "w-7 h-7 text-indigo-600")}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900">
                  Chưa có bài kiểm tra môn {selectedSubject}
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Bạn chưa thực hiện bài kiểm tra chẩn đoán nào cho môn {selectedSubject}. Hãy làm bài ngay để AI phân tích các lỗ hổng kiến thức và đề xuất lộ trình 5 ngày.
                </p>
              </div>
              <button
                onClick={() => {
                  const meta = getSubjectMeta(selectedSubject);
                  if (onStartSubjectQuiz) {
                    onStartSubjectQuiz({ id: meta.id, name: meta.name });
                  } else {
                    onRetakeTest();
                  }
                }}
                className="px-5 py-2.5 rounded-xl font-bold text-xs bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer inline-flex items-center gap-2 shadow-sm"
              >
                <Flame className="w-4 h-4 text-amber-300" />
                <span>Bắt đầu bài kiểm tra môn {selectedSubject} (10 câu Khó)</span>
              </button>
            </div>
          ) : (
            <>
              {/* Subject Summary Banner */}
              <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${getSubjectMeta(selectedSubject).color} flex items-center justify-center shadow-md`}>
                    {getSubjectIcon(getSubjectMeta(selectedSubject).icon, "w-7 h-7 text-white")}
                  </div>
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[11px] font-bold">
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>Hồ sơ năng lực môn học</span>
                    </div>
                    <h2 className="text-2xl font-black">Môn {selectedSubject}</h2>
                    <p className="text-xs text-slate-400">
                      Tổng số lần kiểm tra: {activeSubjectAttempts} lần
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 w-full md:w-auto">
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/60 text-center">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase">Điểm cao nhất</p>
                    <p className="text-lg font-black text-emerald-400 pt-0.5">{highestScore}/10</p>
                  </div>
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/60 text-center">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase">Điểm mới nhất</p>
                    <p className="text-lg font-black text-indigo-300 pt-0.5">{latestScore}/10</p>
                  </div>
                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/60 text-center">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase">Trung bình</p>
                    <p className="text-lg font-black text-amber-300 pt-0.5">{avgScore}/10</p>
                  </div>
                </div>
              </div>

              {/* Progress Chart & Topic Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Score Trend Line Chart */}
                <div className="lg:col-span-2 p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-indigo-600" />
                      Tăng trưởng điểm số môn {selectedSubject}
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      {activeSubjectAttempts} lần thi
                    </span>
                  </div>

                  <div className="h-60 w-full pt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={lineChartData} margin={{ top: 10, right: 20, left: -20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="attempt" tick={{ fontSize: 11, fill: '#64748b' }} />
                        <YAxis domain={[0, 10]} tick={{ fontSize: 11, fill: '#64748b' }} />
                        <Tooltip 
                          formatter={(val: any) => [`${val}/10 điểm`, 'Điểm bài làm']}
                          contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="score" 
                          stroke="#4f46e5" 
                          strokeWidth={3} 
                          dot={{ r: 6, fill: '#4f46e5', strokeWidth: 2, stroke: '#ffffff' }} 
                          activeDot={{ r: 8 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Topic Breakdown for this Subject */}
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-4">
                  <h3 className="font-extrabold text-base text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-indigo-600" />
                    Chuyên đề môn {selectedSubject}
                  </h3>

                  <div className="space-y-3 text-xs">
                    {topicAverages.length > 0 ? (
                      topicAverages.map(({ topic, avg }) => (
                        <div key={topic} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                          <div className="flex items-center justify-between font-bold text-slate-800">
                            <span>{topic}:</span>
                            <span className={avg < 50 ? 'text-rose-600' : avg < 75 ? 'text-amber-600' : 'text-emerald-600'}>
                              {avg}%
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                avg < 50 ? 'bg-rose-500' : avg < 75 ? 'bg-amber-500' : 'bg-emerald-500'
                              }`} 
                              style={{ width: `${avg}%` }} 
                            />
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-400 text-xs text-center py-4">Chưa có dữ liệu chuyên đề</p>
                    )}
                  </div>
                </div>

              </div>

              {/* Table of attempts for active subject */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                    Lịch sử các lần thi môn {selectedSubject}
                  </h3>
                  {onStartSubjectQuiz && (
                    <button
                      onClick={() => {
                        const meta = getSubjectMeta(selectedSubject);
                        onStartSubjectQuiz({ id: meta.id, name: meta.name });
                      }}
                      className="px-3.5 py-1.5 rounded-xl font-bold text-xs bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Làm bài kiểm tra mới</span>
                    </button>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 font-bold bg-slate-50">
                        <th className="p-3">Lần thi / Ngày</th>
                        <th className="p-3">Độ khó</th>
                        <th className="p-3">Điểm số</th>
                        <th className="p-3">Số câu đúng</th>
                        <th className="p-3">Chủ đề yếu nhất</th>
                        <th className="p-3 text-right">Chi tiết</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredHistory.map((item, idx) => {
                        const weakest = item.gaps?.weakestTopics?.[0]?.topic || item.topicResults?.[0]?.topic || 'Kiến thức cốt lõi';
                        const diffBadge = item.difficulty === 'easy' ? '🌱 Cơ bản' : item.difficulty === 'medium' ? '⚡ Vận dụng' : '🔥 Khó';
                        const diffColor = item.difficulty === 'easy' ? 'bg-emerald-50 text-emerald-700' : item.difficulty === 'medium' ? 'bg-indigo-50 text-indigo-700' : 'bg-rose-50 text-rose-700';

                        return (
                          <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3 font-semibold text-slate-900">
                              Lần {idx + 1} <span className="text-slate-400 font-normal">({item.dateStr})</span>
                            </td>
                            <td className="p-3">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${diffColor}`}>
                                {diffBadge}
                              </span>
                            </td>
                            <td className="p-3 font-extrabold text-indigo-600">
                              {item.score}/10
                            </td>
                            <td className="p-3 text-slate-700">
                              {item.correctCount}/{item.totalQuestions} câu
                            </td>
                            <td className="p-3">
                              <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-bold text-[11px] border border-rose-200">
                                🔴 {weakest}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => onSelectResult(item)}
                                className="px-3 py-1.5 rounded-lg text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Xem chi tiết</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </>
          )}

        </div>
      )}

    </div>
  );
};
