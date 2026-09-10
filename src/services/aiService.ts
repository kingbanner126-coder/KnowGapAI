import { DifficultyLevel, GapAnalysis, Question, TopicResult, WeakTopicGap } from '../types';
import { FALLBACK_QUESTIONS_BY_SUBJECT } from '../data/fallbackSubjects';

// 1. AI TẠO ĐỀ THI BẰNG BACKEND API (GEMINI AI) CHO MÔN HỌC VÀ MỨC ĐỘ BẤT KỲ
export async function generateQuizWithAI(
  subjectId: string = 'toan',
  subjectName: string = 'Toán học',
  difficulty: DifficultyLevel = 'hard'
): Promise<Question[]> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    const response = await fetch('/api/generate-quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subjectId, subjectName, difficulty }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (data.success && Array.isArray(data.questions) && data.questions.length > 0) {
        return data.questions;
      }
    }
  } catch (err) {
    console.warn(`Backend API tạo đề thi môn ${subjectName} không phản hồi hoặc quá hạn, dùng câu hỏi ngẫu nhiên dự phòng:`, err);
  }

  return getRandomFallbackQuestions(subjectId);
}

// 2. AI PHÂN TÍCH KẾT QUẢ BẰNG BACKEND API (GEMINI AI)
export async function analyzeTestResultsWithAI(
  score: number,
  totalQuestions: number,
  correctCount: number,
  topicResults: TopicResult[],
  wrongQuestions: Question[],
  subjectName: string = 'Toán học'
): Promise<GapAnalysis> {
  try {
    const wrongQuestionsSummary = wrongQuestions.map(q => ({
      topic: q.topic,
      question: q.question,
      difficulty: q.difficulty
    }));

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        score,
        totalQuestions,
        correctCount,
        topicResults,
        wrongQuestionsSummary,
        subjectName
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (data.success && data.data) {
        return data.data;
      }
    }
  } catch (err) {
    console.warn(`Backend API phân tích kết quả môn ${subjectName} không phản hồi, dùng thuật toán dự phòng:`, err);
  }

  return generateRuleBasedGapAnalysis(score, totalQuestions, correctCount, topicResults, wrongQuestions, subjectName);
}

// Ngân hàng câu hỏi xáo trộn dự phòng theo từng môn học
function getRandomFallbackQuestions(subjectId: string): Question[] {
  const bank = FALLBACK_QUESTIONS_BY_SUBJECT[subjectId] || FALLBACK_QUESTIONS_BY_SUBJECT['toan'] || [];
  return [...bank].sort(() => Math.random() - 0.5);
}

export function generateRuleBasedGapAnalysis(
  score: number,
  totalQuestions: number,
  correctCount: number,
  topicResults: TopicResult[],
  wrongQuestions: Question[],
  subjectName: string = 'Toán học'
): GapAnalysis {
  const sortedTopics = [...topicResults].sort((a, b) => a.percentage - b.percentage);
  const weakestList = sortedTopics.filter(t => t.percentage < 70);

  const weakTopicGaps: WeakTopicGap[] = weakestList.slice(0, 2).map((t) => ({
    topic: t.topic,
    percentage: t.percentage,
    status: t.status,
    severity: t.percentage < 40 ? 'Rất cao' : 'Trung bình',
    reasoning: `Đạt ${t.percentage}% ở chủ đề ${t.topic} thuộc môn ${subjectName}. Cần ôn tập lại các dạng vận dụng cao.`,
    foundationalGaps: [`Công thức và phương pháp giải nâng cao chuyên đề ${t.topic}`],
    reviewRecommendations: [`Làm lại các câu sai và luyện 15 bài trắc nghiệm nâng cao chuyên đề ${t.topic}`]
  }));

  const mainWeakTopic = weakTopicGaps.length > 0 ? weakTopicGaps[0].topic : (topicResults[0]?.topic || 'Kiến thức cốt lõi');

  return {
    overallAssessment: `Bạn đạt ${score}/10 điểm môn ${subjectName} (${correctCount}/${totalQuestions} câu đúng). Hãy ưu tiên củng cố chuyên đề ${mainWeakTopic}.`,
    isAiGenerated: false,
    weakestTopics: weakTopicGaps,
    keyRecommendations: [
      `Ưu tiên ôn lại chuyên đề ${mainWeakTopic} của môn ${subjectName}.`,
      `Rèn luyện kỹ năng phân tích đề thi trắc nghiệm vận dụng cao điểm 8.5+.`
    ],
    roadmap: [
      { day: 1, title: `Lý thuyết & Dạng bài: ${mainWeakTopic}`, durationMinutes: 35, description: `Hệ thống hóa toàn bộ kiến thức trọng tâm của ${mainWeakTopic}`, topic: mainWeakTopic, completed: false },
      { day: 2, title: `Luyện bài tập vận dụng: ${mainWeakTopic}`, durationMinutes: 40, description: 'Giải các bài toán phân loại điểm 8+', topic: mainWeakTopic, completed: false },
      { day: 3, title: `Chữa chi tiết các câu sai môn ${subjectName}`, durationMinutes: 30, description: 'Xem lại giải thích và phân tích nguyên nhân nhầm lẫn', topic: 'Khắc phục lỗ hổng', completed: false },
      { day: 4, title: `Luyện đề thi thử tổng hợp môn ${subjectName}`, durationMinutes: 45, description: 'Làm đề 10 câu khó dưới áp lực thời gian', topic: 'Luyện đề', completed: false },
      { day: 5, title: `Thi đánh giá lại toàn diện môn ${subjectName}`, durationMinutes: 30, description: 'Kiểm tra đo lường sự tiến bộ sau lộ trình 5 ngày', topic: 'Đánh giá tiến bộ', completed: false }
    ]
  };
}