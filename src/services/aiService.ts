import { DifficultyLevel, GapAnalysis, Question, RoadmapDay, TopicResult, WeakTopicGap } from '../types';
import { FALLBACK_QUESTIONS_BY_SUBJECT } from '../data/fallbackSubjects';
import { findTopicKnowledge, getSubjectTopicsList, TOPIC_KNOWLEDGE_BASE } from '../data/topicKnowledgeBase';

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

// 3. SINH LÝ THUYẾT & HƯỚNG DẪN HỌC CHI TIẾT CHO TỪNG NGÀY TRONG LỘ TRÌNH
export async function fetchDayStudyGuide(
  subjectName: string,
  dayItem: RoadmapDay
): Promise<{ theory: string; studyGuide: string[]; tips: string }> {
  if (dayItem.theory && Array.isArray(dayItem.studyGuide) && dayItem.studyGuide.length > 0) {
    return {
      theory: dayItem.theory,
      studyGuide: dayItem.studyGuide,
      tips: dayItem.tips || 'Ghi chép lại các lỗi sai phổ biến và tự kiểm tra lại sau khi làm bài.'
    };
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    const response = await fetch('/api/roadmap-guide', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subjectName,
        day: dayItem.day,
        title: dayItem.title,
        topic: dayItem.topic,
        description: dayItem.description
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const json = await response.json();
      if (json.success && json.data) {
        return json.data;
      }
    }
  } catch (err) {
    console.warn('Không thể tải hướng dẫn học từ AI, dùng tài liệu chuẩn:', err);
  }

  return buildFallbackStudyGuide(subjectName, dayItem);
}

function buildSubjectCheatSheet(subjectName: string, topicSlice: string[]): string {
  const parts: string[] = [];
  for (const t of topicSlice) {
    const k = TOPIC_KNOWLEDGE_BASE[t];
    if (k) {
      const firstSection = k.theory.split('\n\n')[0];
      parts.push(`▸ Chuyên đề ${t}:\n${firstSection}`);
    }
  }
  if (parts.length === 0) {
    return `Tổng hợp các công thức và quy tắc trọng tâm môn ${subjectName}.`;
  }
  return parts.join('\n\n');
}

function buildFallbackStudyGuide(
  subjectName: string,
  dayItem: RoadmapDay
): { theory: string; studyGuide: string[]; tips: string } {
  const matched =
    findTopicKnowledge(subjectName, dayItem.topic) ||
    findTopicKnowledge(subjectName, dayItem.title);

  if (matched) {
    return matched;
  }

  const subjectTopics = getSubjectTopicsList(subjectName);

  if (dayItem.day === 3) {
    const coreTopics = subjectTopics.slice(0, 2);
    return {
      theory: `TỔNG HỢP CÔNG THỨC TRỌNG TÂM DỄ MẤT ĐIỂM (${subjectName.toUpperCase()}):\n\n${buildSubjectCheatSheet(subjectName, coreTopics)}`,
      studyGuide: [
        'Mở lại từng câu làm sai và đối chiếu trực tiếp với công thức chuẩn ở bên trái để tìm đúng bước bị nhầm.',
        'Che lời giải và tự viết lại toàn bộ quá trình biến đổi từ đầu đến đáp số cuối cùng.',
        'Kiểm tra lại điều kiện xác định (mẫu khác 0, biểu thức logarit > 0, đơn vị chuẩn SI, điều kiện phản ứng...).',
        'Làm lại thêm 3-5 bài cùng dạng để đảm bảo không lặp lại lỗi cũ.'
      ],
      tips: '90% lỗi mất điểm đáng tiếc đến từ sai điều kiện xác định, nhầm dấu khi đổi vế/đạo hàm, hoặc quên quy đổi đơn vị.'
    };
  }

  if (dayItem.day === 4) {
    const laterTopics = subjectTopics.slice(2, 5);
    return {
      theory: `KIẾN THỨC CỐT LÕI CÁC CHUYÊN ĐỀ CÒN LẠI (${subjectName.toUpperCase()}):\n\n${buildSubjectCheatSheet(subjectName, laterTopics)}`,
      studyGuide: [
        `Bấm giờ nghiêm túc theo đúng thời lượng (${dayItem.durationMinutes} phút) khi giải đề tổng hợp 5 chuyên đề.`,
        'Giải quyết nhanh các câu nhận biết và thông hiểu trước (tối đa 1-1.5 phút/câu) để giữ điểm nền chắc chắn.',
        'Áp dụng công thức giải nhanh hoặc phương pháp loại trừ cho các câu vận dụng cao.',
        'Chấm điểm ngay sau khi làm xong và ghi lại những công thức bạn còn ngập ngừng khi áp dụng.'
      ],
      tips: 'Đọc thật kỹ từ khóa phủ định ("KHÔNG đúng", "NGOẠI TRỪ", "SAI") và đơn vị kết quả trước khi tô đáp án.'
    };
  }

  if (dayItem.day === 5) {
    return {
      theory: `BẢNG TỔNG ÔN CÔNG THỨC TOÀN MÔN ${subjectName.toUpperCase()}:\n\n${buildSubjectCheatSheet(subjectName, subjectTopics)}`,
      studyGuide: [
        'Đọc lướt lại toàn bộ bảng công thức tóm tắt 5 chuyên đề ở trên trong 10 phút đầu tiên.',
        'Thực hiện một bài kiểm tra mới trên KnowGap AI để đo lại tỷ lệ chính xác theo từng chuyên đề.',
        'Vào mục Lịch sử để so sánh biểu đồ điểm số và tỷ lệ % từng chuyên đề với bài kiểm tra trước.',
        'Nếu chuyên đề nào vẫn dưới 70%, tập trung ôn kỹ lại đúng chuyên đề đó trong 2 ngày tiếp theo.'
      ],
      tips: 'Mục tiêu của Ngày 5 là kiểm chứng rằng bạn đã thuộc công thức và biết cách chọn đúng công thức ngay khi đọc đề.'
    };
  }

  const fallbackTopic = subjectTopics[0];
  if (fallbackTopic && TOPIC_KNOWLEDGE_BASE[fallbackTopic]) {
    return TOPIC_KNOWLEDGE_BASE[fallbackTopic];
  }

  return {
    theory: `Tóm tắt kiến thức trọng tâm môn ${subjectName} - chuyên đề ${dayItem.topic}.`,
    studyGuide: [
      `Đọc kỹ khái niệm, công thức và điều kiện áp dụng của chuyên đề ${dayItem.topic}.`,
      'Giải 5-8 bài tập mẫu từ cơ bản đến nâng cao để thuộc cách vận dụng công thức.',
      'Tự tóm tắt lại các công thức cốt lõi vào ghi chú cá nhân.'
    ],
    tips: 'Luôn kiểm tra kỹ điều kiện áp dụng của công thức trước khi thay số.'
  };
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
    reasoning: `Đạt ${t.percentage}% ở chủ đề ${t.topic} thuộc môn ${subjectName}. Cần ôn tập lại các công thức và dạng bài trọng tâm.`,
    foundationalGaps: [`Công thức và phương pháp giải chuyên đề ${t.topic}`],
    reviewRecommendations: [`Xem lại bảng công thức chuẩn và luyện bài tập chuyên đề ${t.topic}`]
  }));

  const subjectTopics = getSubjectTopicsList(subjectName);
  const topic1 = sortedTopics[0]?.topic || subjectTopics[0] || 'Kiến thức cốt lõi';
  const topic2 = sortedTopics[1]?.topic || subjectTopics[1] || topic1;
  const topic3 = sortedTopics[2]?.topic || subjectTopics[2] || topic1;

  const baseDays: RoadmapDay[] = [
    { day: 1, title: `Lý thuyết & Công thức: ${topic1}`, durationMinutes: 35, description: `Nắm chắc công thức cốt lõi và dạng bài chuyên đề ${topic1}`, topic: topic1 },
    { day: 2, title: `Củng cố & Vận dụng: ${topic2}`, durationMinutes: 40, description: `Ôn tập lý thuyết và giải bài tập phân loại ${topic2}`, topic: topic2 },
    { day: 3, title: `Ôn chuyên đề ${topic3} & Sửa câu sai`, durationMinutes: 35, description: `Hệ thống lý thuyết ${topic3} và phân tích lỗi sai`, topic: topic3 },
    { day: 4, title: `Luyện đề tổng hợp môn ${subjectName}`, durationMinutes: 45, description: 'Rèn kỹ năng làm đề 5 chuyên đề dưới áp lực thời gian', topic: 'Luyện đề' },
    { day: 5, title: `Tổng ôn công thức & Thi lại ${subjectName}`, durationMinutes: 30, description: 'Hệ thống hóa toàn bộ công thức và kiểm tra lại tiến bộ', topic: 'Đánh giá tiến bộ' }
  ];

  const roadmap: RoadmapDay[] = baseDays.map((dayItem) => ({
    ...dayItem,
    ...buildFallbackStudyGuide(subjectName, dayItem)
  }));

  return {
    overallAssessment: `Bạn đạt ${score}/10 điểm môn ${subjectName} (${correctCount}/${totalQuestions} câu đúng). Hãy ưu tiên củng cố chuyên đề ${topic1}.`,
    isAiGenerated: false,
    weakestTopics: weakTopicGaps,
    keyRecommendations: [
      `Ưu tiên ôn kỹ công thức và dạng bài chuyên đề ${topic1} của môn ${subjectName}.`,
      `Rèn luyện kỹ năng giải nhanh và kiểm tra điều kiện xác định khi làm bài.`
    ],
    roadmap
  };
}