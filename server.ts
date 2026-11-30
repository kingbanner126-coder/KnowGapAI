import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json());

  const getGeminiKey = () => (process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || "").trim();

  app.get("/api/health", (req, res) => {
    const key = getGeminiKey();
    res.json({
      status: "ok",
      hasGeminiKey: Boolean(key !== ""),
    });
  });

  // 1. API Tạo câu hỏi bằng Gemini AI (Hỗ trợ cả 6 môn học THPT)
  const SUBJECT_CONFIGS: Record<string, { role: string; topics: string[]; sampleGaps: string }> = {
    'toan': {
      role: 'Chuyên gia Ra đề thi Tuyển sinh và Học sinh Giỏi môn Toán THPT Quốc gia',
      topics: ['Đại số', 'Hàm số', 'Đạo hàm', 'Nguyên hàm', 'Xác suất'],
      sampleGaps: 'đạo hàm hàm hợp f(u(x)), phương trình chứa tham số m, cực trị hàm trị tuyệt đối, tích phân hàm ẩn hoặc phương pháp vi phân, xác suất phân loại nâng cao'
    },
    'vat-ly': {
      role: 'Chuyên gia Ra đề thi Tuyển sinh và Học sinh Giỏi môn Vật Lý THPT Quốc gia',
      topics: ['Dao động cơ', 'Sóng cơ', 'Điện xoay chiều', 'Sóng ánh sáng', 'Vật lý hạt nhân'],
      sampleGaps: 'đồ thị dao động điều hòa phức hợp, giao thoa sóng lệch pha, mạch RLC cộng hưởng công suất cực đại, giao thoa ánh sáng trắng đa sắc, năng lượng phản ứng hạt nhân và độ hụt khối'
    },
    'hoa-hoc': {
      role: 'Chuyên gia Ra đề thi Tuyển sinh và Học sinh Giỏi môn Hóa Học THPT Quốc gia',
      topics: ['Este - Lipit', 'Cacbohiđrat', 'Amin & Peptit', 'Polime', 'Kim loại & Điện ly'],
      sampleGaps: 'thủy phân este đa chức tạp chức phức tạp, phản ứng tráng bạc cacbohiđrat hiệu suất, bài toán đốt cháy và thủy phân oligopeptit, đồng trùng ngưng trùng hợp polime, điện phân dung dịch có màng ngăn và đồ thị kim loại'
    },
    'tin-hoc': {
      role: 'Chuyên gia Ra đề thi Olympic và Học sinh Giỏi môn Tin Học & Khoa học Máy tính',
      topics: ['Thuật toán', 'Cấu trúc dữ liệu', 'Lập trình OOP', 'Mạng máy tính', 'Cơ sở dữ liệu'],
      sampleGaps: 'độ phức tạp thời gian thuật toán quy hoạch động, cây cân bằng AVL/Red-Black và Segment Tree, tính đa hình dynamic polymorphism trong OOP, định tuyến mạng máy tính và subnetting, chuẩn hóa cơ sở dữ liệu BCNF/3NF và giao dịch ACID'
    },
    'ngu-van': {
      role: 'Chuyên gia Khảo thí và Giáo viên Giỏi môn Ngữ Văn THPT Quốc gia',
      topics: ['Đọc hiểu văn bản', 'Biện pháp tu từ', 'Văn học hiện đại', 'Nghị luận xã hội', 'Tiếng Việt & Ngữ pháp'],
      sampleGaps: 'thao tác lập luận bác bỏ và phong cách ngôn ngữ chính luận, nghệ thuật ẩn dụ chuyển đổi cảm giác, tư tưởng tác phẩm văn học hiện đại trọng tâm, tư duy phản biện xã hội đa chiều, cấu trúc ngữ nghĩa câu ghép tiếng Việt'
    },
    'tieng-anh': {
      role: 'Chuyên gia Khảo thí Tiếng Anh THPT Quốc gia và Khung Năng lực Ngoại ngữ Quốc tế',
      topics: ['Grammar & Tenses', 'Phrasal Verbs & Idioms', 'Reading Comprehension', 'Error Identification', 'Advanced Vocabulary'],
      sampleGaps: 'inversion structures, conditional sentences, advanced phrasal verbs, subtle grammatical error detection, reading inference and tone analysis, high-level vocabulary in academic context'
    }
  };

  app.post("/api/generate-quiz", async (req, res) => {
    const apiKey = getGeminiKey();
    const { subjectId = 'toan', subjectName = 'Toán học', difficulty = 'hard' } = req.body || {};

    if (!apiKey) {
      console.warn("⚠️ Không tìm thấy GEMINI_API_KEY, chuyển sang bộ đề dự phòng.");
      return res.json({ success: false, message: "Thiếu GEMINI_API_KEY", isFallback: true });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const conf = SUBJECT_CONFIGS[subjectId] || SUBJECT_CONFIGS['toan'];

      let diffLabel = 'Khó (Vận dụng cao)';
      let diffInstruction = '';
      if (difficulty === 'easy') {
        diffLabel = 'Cơ bản (Nhận biết - Thông hiểu)';
        diffInstruction = `1. MỨC ĐỘ CƠ BẢN: Tập trung kiểm tra chắc chắn các công thức cốt lõi, định lý, khái niệm nền tảng và dạng bài cơ bản chuẩn SGK (1-2 bước giải).
2. Thuộc tính 'difficulty' của TẤT CẢ 10 câu đều phải ghi là 'Cơ bản'.`;
      } else if (difficulty === 'medium') {
        diffLabel = 'Vận dụng';
        diffInstruction = `1. MỨC ĐỘ VẬN DỤNG: Đòi hỏi học sinh kết nối nhiều mảng kiến thức, làm bài toán 2-3 bước suy luận, xử lý dữ liệu và biến đổi logic.
2. Thuộc tính 'difficulty' của TẤT CẢ 10 câu đều phải ghi là 'Vận dụng'.`;
      } else {
        diffLabel = 'Vận dụng cao (Khó 🔥)';
        diffInstruction = `1. MỨC ĐỘ VẬN DỤNG CAO: TOÀN BỘ 10 CÂU ĐỀU LÀ CÂU HỎI KHÓ VÀ HÓC BÚA. Yêu cầu tư duy sâu, phân tích và giải quyết vấn đề phức tạp (${conf.sampleGaps}).
2. Thuộc tính 'difficulty' của TẤT CẢ 10 câu đều phải ghi là 'Khó'.`;
      }

      const prompt = `Bạn là ${conf.role}.
NHIỆM VỤ BẮT BUỘC: Hãy biên soạn NGẪU NHIÊN 10 câu hỏi trắc nghiệm môn ${subjectName} ở mức độ ${diffLabel}.
Bao gồm đúng 5 chủ đề: ${conf.topics.map(t => `'${t}'`).join(', ')} (mỗi chủ đề có đúng 2 câu).

YÊU CẦU NGHIÊM NGẶT:
${diffInstruction}
3. Thuộc tính 'topic' của từng câu bắt buộc phải lấy chính xác từ danh sách 5 chủ đề: ${conf.topics.join(', ')}.
4. Đổi số liệu, ngữ liệu và phương án hoàn toàn ngẫu nhiên.
5. Mỗi câu hỏi gồm 4 phương án A, B, C, D (chỉ 1 đáp án đúng), kèm lời giải 'explanation' chi tiết, chặt chẽ.`;

      let response;
      const candidateModels = ["gemini-3.1-flash-lite", "gemini-3.8-flash", "gemini-3.1-pro-preview"];
      let lastErr = null;
      for (const model of candidateModels) {
        try {
          response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
              temperature: 1.0,
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  questions: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.NUMBER },
                        topic: { type: Type.STRING },
                        difficulty: { type: Type.STRING },
                        question: { type: Type.STRING },
                        options: { type: Type.ARRAY, items: { type: Type.STRING } },
                        correctAnswer: { type: Type.NUMBER },
                        explanation: { type: Type.STRING }
                      },
                      required: ["id", "topic", "difficulty", "question", "options", "correctAnswer", "explanation"]
                    }
                  }
                },
                required: ["questions"]
              }
            }
          });
          if (response && response.text) break;
        } catch (err: any) {
          lastErr = err;
          console.warn(`Model ${model} failed, trying next model...`, err?.message || err);
        }
      }

      if (!response || !response.text) {
        throw lastErr || new Error("Không thể tạo câu hỏi từ các mô hình AI");
      }

      let rawText = (response.text || "").replace(/```json/g, "").replace(/```/g, "").trim();
      const quizData = JSON.parse(rawText);

      return res.json({ success: true, questions: quizData.questions });
    } catch (error: any) {
      console.error("❌ Lỗi Gemini API (Tạo đề):", error?.message || error);
      return res.json({ success: false, error: error?.message, isFallback: true });
    }
  });

  // 2. API Phân tích Lỗ hổng bằng AI
  app.post("/api/analyze", async (req, res) => {
    const { score, totalQuestions, correctCount, topicResults, wrongQuestionsSummary, subjectName = 'Toán học' } = req.body;
    const apiKey = getGeminiKey();

    if (!apiKey) {
      return res.json({ success: false, message: "Chạy ở chế độ dự phòng.", isFallback: true });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });

      const prompt = `Bạn là Chuyên gia AI của "KnowGap AI". Hãy phân tích kết quả bài kiểm tra môn ${subjectName}:
- Môn học: ${subjectName}
- Điểm: ${score}/10 (${correctCount}/${totalQuestions} câu đúng)
- Tỷ lệ theo chủ đề: ${JSON.stringify(topicResults)}
- Các câu sai: ${JSON.stringify(wrongQuestionsSummary)}

Hãy xác định các lỗ hổng kiến thức chính trong môn ${subjectName} và tạo lộ trình ôn tập 5 ngày cá nhân hóa.
QUAN TRỌNG: Với mỗi ngày trong lộ trình (Ngày 1 đến Ngày 5), hãy cung cấp đầy đủ kiến thức thực chất để học sinh học được ngay:
- 'theory': BẮT BUỘC ghi trực tiếp các CÔNG THỨC TOÁN/LÝ/HÓA, ĐỊNH LÝ, QUY TẮC NGỮ PHÁP, ĐOẠN MÃ/THUẬT TOÁN hoặc LÝ THUYẾT CHÍNH XÁC của chủ đề ngày đó (viết cụ thể từng công thức, ký hiệu, điều kiện áp dụng, ví dụ ngắn; TUYỆT ĐỐI KHÔNG viết chung chung kiểu "Hãy ôn lại công thức của chủ đề...").
- 'studyGuide': Danh sách 3-4 bước hướng dẫn cách học, cách giải dạng bài đó từng bước rõ ràng.
- 'tips': Lưu ý quan trọng, bẫy đề thi hoặc lỗi sai phổ biến cần tránh.`;

      let response;
      const candidateModels = ["gemini-3.1-flash-lite", "gemini-3.8-flash", "gemini-3.1-pro-preview"];
      let lastErr = null;

      for (const model of candidateModels) {
        try {
          response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  overallAssessment: { type: Type.STRING },
                  weakestTopics: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        topic: { type: Type.STRING },
                        percentage: { type: Type.NUMBER },
                        status: { type: Type.STRING },
                        severity: { type: Type.STRING },
                        reasoning: { type: Type.STRING },
                        foundationalGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
                        reviewRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
                      },
                      required: ["topic", "percentage", "severity", "reasoning", "foundationalGaps", "reviewRecommendations"],
                    },
                  },
                  keyRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
                  roadmap: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        day: { type: Type.NUMBER },
                        title: { type: Type.STRING },
                        durationMinutes: { type: Type.NUMBER },
                        description: { type: Type.STRING },
                        topic: { type: Type.STRING },
                        theory: { type: Type.STRING },
                        studyGuide: { type: Type.ARRAY, items: { type: Type.STRING } },
                        tips: { type: Type.STRING },
                      },
                      required: ["day", "title", "durationMinutes", "description", "topic", "theory", "studyGuide", "tips"],
                    },
                  },
                },
                required: ["overallAssessment", "weakestTopics", "keyRecommendations", "roadmap"],
              },
            },
          });
          if (response && response.text) break;
        } catch (err: any) {
          lastErr = err;
          console.warn(`Model ${model} in analyze failed:`, err?.message || err);
        }
      }

      if (!response || !response.text) {
        throw lastErr || new Error("Không thể phân tích kết quả từ AI");
      }

      let rawText = (response.text || "").replace(/```json/g, "").replace(/```/g, "").trim();
      const gapData = JSON.parse(rawText);

      return res.json({ success: true, data: { ...gapData, isAiGenerated: true } });
    } catch (error: any) {
      console.error("❌ Lỗi Gemini API (Phân tích):", error?.message || error);
      return res.json({ success: false, error: error?.message, isFallback: true });
    }
  });

  // 3. API Sinh Lý thuyết & Hướng dẫn học chi tiết cho từng ngày trong lộ trình
  app.post("/api/roadmap-guide", async (req, res) => {
    const { subjectName = 'Toán học', day = 1, title = '', topic = '', description = '' } = req.body || {};
    const apiKey = getGeminiKey();

    if (!apiKey) {
      return res.json({ success: false, message: "Thiếu GEMINI_API_KEY", isFallback: true });
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Bạn là giáo viên giỏi môn ${subjectName}.
Hãy soạn phần LÝ THUYẾT TRỌNG TÂM và HƯỚNG DẪN HỌC CHI TIẾT cho buổi ôn tập Ngày ${day}:
- Môn học: ${subjectName}
- Chủ đề: ${topic}
- Tiêu đề buổi học: ${title}
- Mô tả mục tiêu: ${description}

Yêu cầu trả về JSON với 3 trường:
1. 'theory': BẮT BUỘC đưa ra chính xác các CÔNG THỨC, ĐỊNH LÝ, PHƯƠNG TRÌNH, QUY TẮC NGỮ PHÁP hoặc LÝ THUYẾT CỤ THỂ của chủ đề "${topic}" môn ${subjectName} để người học đọc là nắm được kiến thức ngay (gạch đầu dòng rõ ràng, kèm điều kiện áp dụng). TUYỆT ĐỐI KHÔNG viết câu chung chung kiểu "hãy hệ thống lại công thức".
2. 'studyGuide': Mảng gồm 4 bước hướng dẫn giải bài tập và thực hành cụ thể cho chủ đề "${topic}".
3. 'tips': 1-2 lưu ý quan trọng hoặc bẫy thường gặp khi làm bài thi phần này.`;

      let response;
      const candidateModels = ["gemini-3.1-flash-lite", "gemini-3.8-flash", "gemini-3.1-pro-preview"];
      let lastErr = null;

      for (const model of candidateModels) {
        try {
          response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  theory: { type: Type.STRING },
                  studyGuide: { type: Type.ARRAY, items: { type: Type.STRING } },
                  tips: { type: Type.STRING },
                },
                required: ["theory", "studyGuide", "tips"],
              },
            },
          });
          if (response && response.text) break;
        } catch (err: any) {
          lastErr = err;
          console.warn(`Model ${model} in roadmap-guide failed:`, err?.message || err);
        }
      }

      if (!response || !response.text) {
        throw lastErr || new Error("Không thể tạo hướng dẫn học từ AI");
      }

      let rawText = (response.text || "").replace(/```json/g, "").replace(/```/g, "").trim();
      const guideData = JSON.parse(rawText);

      return res.json({ success: true, data: guideData });
    } catch (error: any) {
      console.error("❌ Lỗi Gemini API (Hướng dẫn học):", error?.message || error);
      return res.json({ success: false, error: error?.message, isFallback: true });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, () => {
    console.log(`KnowGap AI Server running on port ${PORT}`);
  });
}

startServer();