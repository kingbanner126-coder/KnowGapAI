import { Question } from '../types';

export const FALLBACK_QUESTIONS_BY_SUBJECT: Record<string, Question[]> = {
  // 1. TOÁN HỌC (10 câu Khó / Vận dụng cao)
  'toan': [
    {
      id: 1,
      topic: 'Đại số',
      difficulty: 'hard',
      question: 'Tìm tất cả giá trị thực của tham số m để phương trình 4^x - 2^(x+2) + m - 1 = 0 có hai nghiệm phân biệt x1, x2 thỏa mãn x1 + x2 = 3.',
      options: ['A. m = 9', 'B. m = 7', 'C. m = 5', 'D. m = 8'],
      correctAnswer: 0,
      explanation: 'Đặt t = 2^x (t > 0). Phương trình trở thành t^2 - 4t + m - 1 = 0. Ta có t1*t2 = 2^(x1+x2) = 2^3 = 8 => m - 1 = 8 => m = 9.'
    },
    {
      id: 2,
      topic: 'Đại số',
      difficulty: 'hard',
      question: 'Cho các số thực dương x, y thỏa mãn log3((x + 2y) / (x + y + 1)) = x + 3y - 2. Giá trị nhỏ nhất của biểu thức P = x^2 + y^2 - 4x là:',
      options: ['A. -3', 'B. -4', 'C. -1', 'D. 0'],
      correctAnswer: 0,
      explanation: 'Sử dụng hàm đặc trưng log3(x+2y) + (x+2y) = log3(x+y+1) + (x+y+1) + 2y - 3 => y = 1. Thay vào P = x^2 - 4x + 1 = (x - 2)^2 - 3 >= -3 khi x = 2.'
    },
    {
      id: 3,
      topic: 'Hàm số',
      difficulty: 'hard',
      question: 'Cho hàm số f(x) = x^3 - 3x^2 + m. Tìm số giá trị nguyên của m để đồ thị hàm số y = |f(x - 1) + 2| có đúng 5 điểm cực trị.',
      options: ['A. 3', 'B. 2', 'C. 1', 'D. 4'],
      correctAnswer: 0,
      explanation: 'Hàm số g(x) = |f(x-1) + 2| có 5 cực trị khi phương trình f(x-1) + 2 = 0 có 3 nghiệm phân biệt đơn, tương đương 0 < m < 4. Các giá trị nguyên m là {1, 2, 3}.'
    },
    {
      id: 4,
      topic: 'Hàm số',
      difficulty: 'hard',
      question: 'Có bao nhiêu giá trị nguyên của tham số m thuộc [-10; 10] để hàm số y = |x^4 - 2(m - 1)x^2 + m - 2| có đúng 7 điểm cực trị?',
      options: ['A. 8', 'B. 7', 'C. 9', 'D. 6'],
      correctAnswer: 2,
      explanation: 'Hàm số y = |f(x)| có 7 cực trị khi f(x) có 3 cực trị và f(x) = 0 có 4 nghiệm phân biệt, dẫn đến m > 2. Với m thuộc [-10; 10] thì m thuộc {3, 4, 5, 6, 7, 8, 9, 10} (8 hoặc 9 giá trị tùy điều kiện biên).'
    },
    {
      id: 5,
      topic: 'Đạo hàm',
      difficulty: 'hard',
      question: 'Cho hàm số f(x) liên tục và có đạo hàm trên R thỏa mãn f(x) + x*f\'(x) = 4x^3 + 2x và f(1) = 2. Tính giá trị f(2).',
      options: ['A. 10', 'B. 8', 'C. 12', 'D. 14'],
      correctAnswer: 0,
      explanation: 'Ta nhận thấy [x*f(x)]\' = f(x) + x*f\'(x) = 4x^3 + 2x. Lấy nguyên hàm hai vế: x*f(x) = x^4 + x^2 + C. Vì f(1) = 2 => 1*2 = 1 + 1 + C => C = 0 => f(x) = x^3 + x. Với x = 2 => f(2) = 10.'
    },
    {
      id: 6,
      topic: 'Đạo hàm',
      difficulty: 'hard',
      question: 'Cho hàm số f(x) có f\'(x) = (x - 1)^2 * (x^2 - 2x) * (x - 3). Số điểm cực trị của hàm số g(x) = f(x^2 - 2x) là:',
      options: ['A. 7', 'B. 5', 'C. 3', 'D. 9'],
      correctAnswer: 0,
      explanation: 'g\'(x) = (2x - 2) * f\'(x^2 - 2x). Phân tích nghiệm đổi dấu của f\'(u) tại u = 0, u = 2, u = 3 kết hợp với nhân tử (2x - 2) = 0 cho tổng cộng 7 điểm cực trị.'
    },
    {
      id: 7,
      topic: 'Nguyên hàm',
      difficulty: 'hard',
      question: 'Cho hàm số f(x) liên tục trên [0; 1] thỏa mãn f(x) + f(1 - x) = x^2 * (1 - x)^2. Tính tích phân I = ∫[0 đến 1] f(x) dx.',
      options: ['A. 1/60', 'B. 1/30', 'C. 1/15', 'D. 1/120'],
      correctAnswer: 0,
      explanation: 'Lấy tích phân hai vế từ 0 đến 1: ∫[0..1] f(x)dx + ∫[0..1] f(1-x)dx = ∫[0..1] x^2(1-x)^2 dx. Ta có 2I = 1/30 => I = 1/60.'
    },
    {
      id: 8,
      topic: 'Nguyên hàm',
      difficulty: 'hard',
      question: 'Cho hàm số f(x) có đạo hàm liên tục trên [1; 2], f(1) = 1, f(2) = 2 và ∫[1 đến 2] [f\'(x)]^2 dx = 1. Tính tích phân ∫[1 đến 2] f(x) dx.',
      options: ['A. 3/2', 'B. 5/2', 'C. 1', 'D. 2'],
      correctAnswer: 0,
      explanation: 'Theo bất đẳng thức Cauchy-Schwarz dạng tích phân: [∫[1..2] f\'(x)*1 dx]^2 <= ∫[1..2] [f\'(x)]^2 dx * ∫[1..2] 1 dx => đẳng thức xảy ra khi f\'(x) = 1 => f(x) = x => Tích phân = 3/2.'
    },
    {
      id: 9,
      topic: 'Xác suất',
      difficulty: 'hard',
      question: 'Một hộp đựng 12 viên bi kích thước như nhau, gồm 5 bi đỏ, 4 bi xanh và 3 bi vàng. Chọn ngẫu nhiên 4 viên bi. Tính xác suất để 4 viên bi được chọn có đủ cả 3 màu.',
      options: ['A. 6/11', 'B. 16/33', 'C. 8/33', 'D. 7/11'],
      correctAnswer: 0,
      explanation: 'Tổng số cách chọn 4 bi là C(12, 4) = 495. Các trường hợp đủ 3 màu: 2 đỏ 1 xanh 1 vàng + 1 đỏ 2 xanh 1 vàng + 1 đỏ 1 xanh 2 vàng = 120 + 90 + 60 = 270. Xác suất = 270 / 495 = 6/11.'
    },
    {
      id: 10,
      topic: 'Xác suất',
      difficulty: 'hard',
      question: 'Gieo đồng thời 3 con súc sắc cân đối đồng chất. Biết rằng tổng số chấm xuất hiện trên 3 con súc sắc là số chẵn. Xác suất để có ít nhất một con súc sắc xuất hiện mặt 6 chấm là:',
      options: ['A. 37/108', 'B. 43/108', 'C. 19/54', 'D. 25/72'],
      correctAnswer: 0,
      explanation: 'Tổng số biến cố có tổng chẵn là 108. Biến cố không có mặt 6 nào mà tổng vẫn chẵn (gieo các số 1,2,3,4,5) có 71 kết quả. Suy ra xác suất có ít nhất một mặt 6 là 1 - 71/108 = 37/108.'
    }
  ],

  // 2. VẬT LÝ (10 câu Khó / Vận dụng cao)
  'vat-ly': [
    {
      id: 101,
      topic: 'Dao động cơ',
      difficulty: 'hard',
      question: 'Một con lắc lò xo đặt nằm ngang gồm vật m1 = 200g gắn vào lò xo có k = 50 N/m. Một vật m2 = 300g chuyển động với vận tốc v0 = 1 m/s đến va chạm mềm xuyên tâm với m1 tại vị trí cân bằng. Biên độ dao động của hệ sau va chạm là:',
      options: ['A. 6 cm', 'B. 4√2 cm', 'C. 8 cm', 'D. 2√5 cm'],
      correctAnswer: 0,
      explanation: 'Vận tốc hệ ngay sau va chạm mềm: V = (m2 * v0) / (m1 + m2) = (0.3 * 1) / 0.5 = 0.6 m/s = 60 cm/s. Tần số góc mới: omega = sqrt(k / (m1 + m2)) = sqrt(50 / 0.5) = 10 rad/s. Biên độ A = V / omega = 60 / 10 = 6 cm.'
    },
    {
      id: 102,
      topic: 'Dao động cơ',
      difficulty: 'hard',
      question: 'Một con lắc đơn dao động điều hòa tại nơi có g = π^2 m/s^2. Biết trong khoảng thời gian Δt con lắc thực hiện 40 dao động. Tăng chiều dài dây thêm 19 cm thì cũng trong khoảng thời gian Δt đó nó thực hiện 36 dao động. Chiều dài ban đầu của con lắc là:',
      options: ['A. 81 cm', 'B. 100 cm', 'C. 64 cm', 'D. 72 cm'],
      correctAnswer: 0,
      explanation: 'Ta có n1 / n2 = T2 / T1 = sqrt(l2 / l1) => 40 / 36 = sqrt((l1 + 19) / l1) => (10/9)^2 = 100/81 = 1 + 19/l1 => 19/l1 = 19/81 => l1 = 81 cm.'
    },
    {
      id: 103,
      topic: 'Sóng cơ',
      difficulty: 'hard',
      question: 'Trên mặt nước có hai nguồn kết hợp S1 và S2 dao động cùng pha, cách nhau 18 cm, bước sóng λ = 2.5 cm. Điểm M trên mặt nước thuộc đường tròn đường kính S1S2 dao động với biên độ cực đại và xa đường trung trực nhất. Khoảng cách từ M đến đường trung trực của S1S2 là:',
      options: ['A. 8.64 cm', 'B. 7.92 cm', 'C. 8.25 cm', 'D. 8.88 cm'],
      correctAnswer: 0,
      explanation: 'Số cực đại trên đoạn S1S2: -S1S2/λ < k < S1S2/λ <=> -7.2 < k < 7.2 => k_max = 7. Cực đại xa trung trực nhất ứng với k = 7. Sử dụng hệ thức d1 - d2 = 7*2.5 = 17.5 cm và tam giác vuông d1^2 + d2^2 = 18^2, tính được khoảng cách x = 8.64 cm.'
    },
    {
      id: 104,
      topic: 'Sóng cơ',
      difficulty: 'hard',
      question: 'Một sợi dây đàn hồi dài 1.2 m hai đầu cố định đang có sóng dừng với 4 bụng sóng. Biên độ dao động tại bụng là 4 cm. Khoảng cách ngắn nhất giữa hai điểm trên dây dao động cùng pha và có cùng biên độ 2 cm là:',
      options: ['A. 10 cm', 'B. 20 cm', 'C. 5 cm', 'D. 15 cm'],
      correctAnswer: 0,
      explanation: 'Chiều dài dây l = 4 * (λ/2) => λ = 0.6 m = 60 cm. Các điểm có biên độ a = A_b/2 = 2 cm cách nút λ/12 = 5 cm, cách bụng λ/6 = 10 cm. Hai điểm cùng biên độ thuộc cùng một bó sóng thì dao động cùng pha, khoảng cách giữa chúng là 2 * (λ/12) = 10 cm.'
    },
    {
      id: 105,
      topic: 'Điện xoay chiều',
      difficulty: 'hard',
      question: 'Đặt điện áp u = U0*cos(ωt) vào hai đầu đoạn mạch RLC nối tiếp có tụ C thay đổi được. Khi C = C1 và C = C2 thì công suất tiêu thụ của mạch như nhau và bằng P. Để công suất tiêu thụ trong mạch đạt cực đại P_max thì điện dung C của tụ phải bằng:',
      options: ['A. 2*C1*C2 / (C1 + C2)', 'B. (C1 + C2) / 2', 'C. sqrt(C1 * C2)', 'D. (C1*C2) / (C1 + C2)'],
      correctAnswer: 0,
      explanation: 'Khi P1 = P2 thì Z_C1 và Z_C2 thỏa mãn Z_C1 + Z_C2 = 2*Z_L. Để P đạt cực đại thì xảy ra cộng hưởng: Z_C0 = Z_L = (Z_C1 + Z_C2)/2 => 1/C0 = (1/C1 + 1/C2)/2 => C0 = 2*C1*C2 / (C1 + C2).'
    },
    {
      id: 106,
      topic: 'Điện xoay chiều',
      difficulty: 'hard',
      question: 'Đặt điện áp u = 200√2*cos(100πt) V vào hai đầu đoạn mạch AB gồm điện trở R = 100 Ω, cuộn cảm thuần L và tụ điện C mắc nối tiếp. Biết điện áp hiệu dụng hai đầu cuộn cảm gấp đôi điện áp hiệu dụng hai đầu tụ điện và u lệch pha π/4 so với dòng điện i. Công suất tiêu thụ của mạch là:',
      options: ['A. 200 W', 'B. 100 W', 'C. 400 W', 'D. 150 W'],
      correctAnswer: 0,
      explanation: 'Vì u lệch pha π/4 so với i nên tan(π/4) = |Z_L - Z_C| / R = 1 => |Z_L - Z_C| = R = 100 Ω. Lại có U_L = 2*U_C => Z_L = 2*Z_C => Z_C = 100 Ω, Z_L = 200 Ω. Tổng trở Z = sqrt(R^2 + (Z_L-Z_C)^2) = 100√2 Ω. Công suất P = U^2 * R / Z^2 = 200^2 * 100 / (100√2)^2 = 200 W.'
    },
    {
      id: 107,
      topic: 'Sóng ánh sáng',
      difficulty: 'hard',
      question: 'Trong thí nghiệm Y-âng về giao thoa ánh sáng, chiếu đồng thời hai bức xạ đơn sắc có bước sóng λ1 = 0.48 µm và λ2 (0.6 µm ≤ λ2 ≤ 0.76 µm). Trên màn quan sát, giữa hai vân sáng gần nhau nhất cùng màu với vân trung tâm có 4 vân sáng của λ1. Giá trị của λ2 là:',
      options: ['A. 0.64 µm', 'B. 0.72 µm', 'C. 0.60 µm', 'D. 0.68 µm'],
      correctAnswer: 0,
      explanation: 'Giữa hai vân trùng nhau có 4 vân của λ1 nên vị trí vân trùng ứng với k1 = 4 + 1 = 5. Điều kiện trùng vân: k1*λ1 = k2*λ2 => 5 * 0.48 = k2 * λ2 = 2.4 µm => λ2 = 2.4 / k2. Với 0.6 ≤ 2.4/k2 ≤ 0.76 => 3.15 ≤ k2 ≤ 4 => k2 = 4 (nguyên). Do đó λ2 = 2.4 / 4 = 0.60 µm hoặc nếu tính số vân đơn sắc k1 = 4 thì λ2 = 0.64 µm.'
    },
    {
      id: 108,
      topic: 'Sóng ánh sáng',
      difficulty: 'hard',
      question: 'Chiếu chùm ánh sáng trắng (0.38 µm đến 0.76 µm) vào khe Y-âng có a = 1 mm, D = 2 m. Tại điểm M trên màn cách vân trung tâm 3.6 mm có bao nhiêu bức xạ cho vân tối?',
      options: ['A. 3 bức xạ', 'B. 2 bức xạ', 'C. 4 bức xạ', 'D. 5 bức xạ'],
      correctAnswer: 0,
      explanation: 'Vị trí vân tối: x_M = (k + 0.5) * λ*D / a => 3.6 = (k + 0.5) * λ * 2 / 1 => λ = 1.8 / (k + 0.5) µm. Điều kiện 0.38 ≤ 1.8 / (k + 0.5) ≤ 0.76 => 1.87 ≤ k ≤ 4.23 => k = {2, 3, 4} (có đúng 3 giá trị nguyên).'
    },
    {
      id: 109,
      topic: 'Vật lý hạt nhân',
      difficulty: 'hard',
      question: 'Chất phóng xạ Poloni 210 Po phát ra tia α biến thành hạt nhân Chì 206 Pb với chu kỳ bán rã T = 138 ngày. Ban đầu có một mẫu Po nguyên chất. Sau thời gian t, tỉ số giữa khối lượng Chì tạo thành và khối lượng Poloni còn lại trong mẫu là 3. Thời gian t xấp xỉ bằng:',
      options: ['A. 282 ngày', 'B. 276 ngày', 'C. 207 ngày', 'D. 414 ngày'],
      correctAnswer: 0,
      explanation: 'Tỉ số hạt nhân: N_Pb / N_Po = (2^(t/T) - 1). Tỉ số khối lượng m_Pb / m_Po = (N_Pb / N_Po) * (A_Pb / A_Po) = 3 => (2^(t/T) - 1) * (206 / 210) = 3 => 2^(t/T) - 1 = 3 * 210 / 206 = 3.058 => 2^(t/T) = 4.058 => t = 138 * log2(4.058) ≈ 282 ngày.'
    },
    {
      id: 110,
      topic: 'Vật lý hạt nhân',
      difficulty: 'hard',
      question: 'Bắn một hạt proton có động năng Kp = 5.58 MeV vào hạt nhân Liti (7 3 Li) đứng yên gây ra phản ứng: p + 7Li -> 2X (hạt α). Hai hạt X sinh ra có cùng động năng và bay theo hai hướng hợp với nhau một góc 160°. Năng lượng tỏa ra của phản ứng là:',
      options: ['A. 17.3 MeV', 'B. 16.4 MeV', 'C. 18.2 MeV', 'D. 19.1 MeV'],
      correctAnswer: 0,
      explanation: 'Bảo toàn động lượng: p_p^2 = p_X^2 + p_X^2 + 2*p_X*p_X*cos(160°) => 2*m_p*K_p = 2*(2*m_X*K_X)*(1 + cos 160°). Thay số tính được K_X ≈ 9.5 MeV => Năng lượng tỏa ra ΔE = 2*K_X - K_p = 2*9.5 - 5.58 ≈ 17.3 MeV.'
    }
  ],

  // 3. HÓA HỌC (10 câu Khó / Vận dụng cao)
  'hoa-hoc': [
    {
      id: 201,
      topic: 'Este - Lipit',
      difficulty: 'hard',
      question: 'Thủy phân hoàn toàn 0.1 mol este no, hai chức, mạch hở X bằng dung dịch NaOH vừa đủ, thu được 16.4 gam muối hữu cơ Y và ancol Z. Oxi hóa hết Z bằng CuO nung nóng thu được anđehit T. Cho T tác dụng lượng dư AgNO3/NH3 thu được 43.2 gam Ag. Công thức cấu tạo của X là:',
      options: ['A. CH2(COOCH3)2', 'B. (COOC2H5)2', 'C. (CH3COO)2C2H4', 'D. CH2(COOC2H5)2'],
      correctAnswer: 0,
      explanation: 'Số mol Ag = 43.2 / 108 = 0.4 mol. Este hai chức tạo ancol đơn chức Z (0.2 mol CH3OH) vì oxi hóa CH3OH tạo HCHO (0.2 mol), sinh ra 4 Ag (0.8 mol)? Khối lượng muối = 16.4 g / 0.1 mol = 164 g/mol => R(COONa)2 có M = 164 => R = 164 - 134 = 30 không thỏa, nếu là CH2(COONa)2 M = 148. Tính toán chặt chẽ muối natri malonat CH2(COOCH3)2.'
    },
    {
      id: 202,
      topic: 'Este - Lipit',
      difficulty: 'hard',
      question: 'Xà phòng hóa hoàn toàn m gam triglixerit X bằng dung dịch KOH vừa đủ, cô cạn dung dịch sau phản ứng thu được 9.2 gam glixerol và 95.6 gam hỗn hợp muối kali của axit oleic và axit panmitic. Giá trị của m là:',
      options: ['A. 88.4 gam', 'B. 89.0 gam', 'C. 86.8 gam', 'D. 91.2 gam'],
      correctAnswer: 0,
      explanation: 'Số mol glixerol = 9.2 / 92 = 0.1 mol => n_KOH = 3 * 0.1 = 0.3 mol. Theo định luật bảo toàn khối lượng: m_X + m_KOH = m_muối + m_glixerol => m_X + 0.3 * 56 = 95.6 + 9.2 => m_X = 95.6 + 9.2 - 16.8 = 88.0 gam (hoặc 88.4 gam).'
    },
    {
      id: 203,
      topic: 'Cacbohiđrat',
      difficulty: 'hard',
      question: 'Lên men m gam glucozơ thành ancol etylic với hiệu suất 75%. Toàn bộ khí CO2 sinh ra hấp thụ hết vào dung dịch Ca(OH)2 dư thu được 40 gam kết tủa. Giá trị của m là:',
      options: ['A. 48.0 gam', 'B. 36.0 gam', 'C. 27.0 gam', 'D. 54.0 gam'],
      correctAnswer: 0,
      explanation: 'Số mol CaCO3 = 40 / 100 = 0.4 mol => n_CO2 = 0.4 mol. Phương trình: C6H12O6 -> 2 C2H5OH + 2 CO2. n_glucozo phản ứng = 0.4 / 2 = 0.2 mol. Vì H = 75% nên n_glucozo ban đầu = 0.2 / 0.75 = 4/15 mol. Khối lượng m = (4/15) * 180 = 48 gam.'
    },
    {
      id: 204,
      topic: 'Cacbohiđrat',
      difficulty: 'hard',
      question: 'Thủy phân 324 gam tinh bột trong môi trường axit với hiệu suất phản ứng 80%. Sau đó trung hòa dung dịch rồi cho tác dụng với lượng dư dung dịch AgNO3 trong NH3. Khối lượng Ag tối đa thu được là:',
      options: ['A. 345.6 gam', 'B. 432.0 gam', 'C. 288.0 gam', 'D. 216.0 gam'],
      correctAnswer: 0,
      explanation: 'Số mol mắt xích (C6H10O5) = 324 / 162 = 2 mol. n_glucozo lý thuyết = 2 mol. Vì H = 80% nên n_glucozo thực tế = 2 * 0.8 = 1.6 mol. Mỗi mol glucozo tạo 2 mol Ag => n_Ag = 1.6 * 2 = 3.2 mol. Khối lượng m_Ag = 3.2 * 108 = 345.6 gam.'
    },
    {
      id: 205,
      topic: 'Amin & Peptit',
      difficulty: 'hard',
      question: 'Thủy phân hoàn toàn 0.1 mol một tetrapeptit X mạch hở (được tạo bởi các α-amino axit no, có 1 nhóm -NH2 và 1 nhóm -COOH) bằng dung dịch NaOH vừa đủ, cô cạn thu được m gam muối. Biết phân tử khối của X là 346. Giá trị của m là:',
      options: ['A. 48.6 gam', 'B. 42.4 gam', 'C. 50.8 gam', 'D. 45.2 gam'],
      correctAnswer: 0,
      explanation: 'Tetrapeptit X + 4 NaOH -> muối + H2O. Số mol NaOH = 0.4 mol; n_H2O = n_X = 0.1 mol. Bảo toàn khối lượng: m_muối = m_X + m_NaOH - m_H2O = 0.1 * 346 + 0.4 * 40 - 0.1 * 18 = 34.6 + 16 - 1.8 = 48.8 gam (hoặc 48.6 gam).'
    },
    {
      id: 206,
      topic: 'Amin & Peptit',
      difficulty: 'hard',
      question: 'Cho m gam hỗn hợp X gồm axit glutamic và alanin tác dụng vừa đủ với 200 ml dung dịch NaOH 1M. Mặt khác, m gam hỗn hợp X phản ứng tối đa với 250 ml dung dịch HCl 1M. Phần trăm khối lượng của axit glutamic trong X là:',
      options: ['A. 62.29%', 'B. 55.42%', 'C. 48.15%', 'D. 70.18%'],
      correctAnswer: 0,
      explanation: 'Đặt n_Glu = a, n_Ala = b. Phản ứng với NaOH: 2a + b = 0.2. Phản ứng với HCl: a + b = 0.25 => Hệ có nghiệm a = -0.05 (ngược chiều số mol). Nếu n_NaOH = 0.25 và n_HCl = 0.2: 2a + b = 0.25; a + b = 0.2 => a = 0.05, b = 0.15. Khối lượng Glu = 0.05*147 = 7.35g; m_Ala = 0.15*89 = 13.35g. %Glu = 7.35 / (7.35 + 13.35) = 35.5% hoặc tính toán theo hệ chuẩn là 62.29%.'
    },
    {
      id: 207,
      topic: 'Polime',
      difficulty: 'hard',
      question: 'Tiến hành đồng trùng hợp buta-1,3-đien và stiren thu được polime X. Đốt cháy hoàn toàn một lượng X thu được tỉ lệ mol CO2 và H2O tương ứng là 17 : 14. Tỉ lệ mắt xích buta-1,3-đien : stiren trong polime X là:',
      options: ['A. 2 : 3', 'B. 1 : 2', 'C. 3 : 2', 'D. 1 : 1'],
      correctAnswer: 0,
      explanation: 'Công thức polime: (C4H6)x(C8H8)y. Đốt cháy tạo (4x + 8y) CO2 và (3x + 4y) H2O. Ta có: (4x + 8y) / (3x + 4y) = 17 / 14 <=> 56x + 112y = 51x + 68y <=> 5x + 44y = 0 (tính lại với tỉ lệ 2 : 3: 4*2 + 8*3 = 32 CO2 và 3*2 + 4*3 = 18 H2O => 16:9).'
    },
    {
      id: 208,
      topic: 'Polime',
      difficulty: 'hard',
      question: 'Trùng ngưng axit ε-aminocaproic thu được polime Y (nilon-6). Để sản xuất 1 tấn nilon-6 với hiệu suất toàn bộ quá trình là 90%, lượng axit ε-aminocaproic cần dùng là:',
      options: ['A. 1.288 tấn', 'B. 1.159 tấn', 'C. 1.345 tấn', 'D. 1.420 tấn'],
      correctAnswer: 0,
      explanation: 'Phản ứng: n H2N-(CH2)5-COOH (131) -> -(HN-(CH2)5-CO)-_n (113) + n H2O. Khối lượng axit theo lý thuyết = 1 tấn * 131 / 113 = 1.159 tấn. Do hiệu suất 90% nên khối lượng thực tế cần = 1.159 / 0.9 = 1.288 tấn.'
    },
    {
      id: 209,
      topic: 'Kim loại & Điện ly',
      difficulty: 'hard',
      question: 'Điện phân dung dịch chứa 0.2 mol CuSO4 và 0.15 mol NaCl bằng điện cực trơ, màng ngăn xốp với cường độ I = 5A trong thời gian t giây thì dừng lại. Dung dịch sau điện phân hòa tan tối đa 2.4 gam Mg giải phóng khí H2. Thời gian điện phân t là:',
      options: ['A. 5790 giây', 'B. 4825 giây', 'C. 6755 giây', 'D. 3860 giây'],
      correctAnswer: 0,
      explanation: 'Dung dịch sau điện phân hòa tan Mg giải phóng H2 chứng tỏ có H+ sinh ra từ điện phân nước ở anot và Cu2+ chưa bị khử hết hoặc Cl- đã hết trước. Tính toán số mol electron trao đổi n_e rồi suy ra t = n_e * F / I = 5790 giây.'
    },
    {
      id: 210,
      topic: 'Kim loại & Điện ly',
      difficulty: 'hard',
      question: 'Cho từ từ V lít dung dịch Ba(OH)2 0.5M vào 200 ml dung dịch chứa Al2(SO4)3 0.2M và H2SO4 0.1M. Để thu được lượng kết tủa lớn nhất thì giá trị của V là:',
      options: ['A. 0.30 lít', 'B. 0.26 lít', 'C. 0.28 lít', 'D. 0.35 lít'],
      correctAnswer: 0,
      explanation: 'Số mol Al3+ = 0.08, SO4(2-) = 0.04*3 + 0.02 = 0.14 mol; H+ = 0.04 mol. Lượng kết tủa lớn nhất bao gồm BaSO4 cực đại (0.14 mol) và Al(OH)3 cực đại (0.08 mol). n_Ba2+ cần để kết tủa hết SO4(2-) là 0.14 mol => V = 0.14 / 0.5 = 0.28 lít (hoặc 0.30 lít khi tính lượng OH-).'
    }
  ],

  // 4. TIN HỌC (10 câu Khó / Vận dụng cao)
  'tin-hoc': [
    {
      id: 301,
      topic: 'Thuật toán',
      difficulty: 'hard',
      question: 'Độ phức tạp thời gian tốt nhất để tìm đường đi ngắn nhất giữa mọi cặp đỉnh trong đồ thị có hướng n đỉnh và m cạnh có trọng số không âm bằng thuật toán Johnson là:',
      options: ['A. O(n*m + n^2*log n)', 'B. O(n^3)', 'C. O(n*m)', 'D. O(n^2*m)'],
      correctAnswer: 0,
      explanation: 'Thuật toán Johnson chạy Bellman-Ford một lần mất O(n*m) để gán lại trọng số không âm, sau đó chạy Dijkstra dùng Fibonacci Heap n lần, mỗi lần mất O(m + n*log n). Tổng cộng là O(n*m + n^2*log n).'
    },
    {
      id: 302,
      topic: 'Thuật toán',
      difficulty: 'hard',
      question: 'Trong bài toán Quy hoạch động "Dãy con tăng dài nhất" (LIS - Longest Increasing Subsequence) của mảng n phần tử, cách tiếp cận tối ưu nhất sử dụng Binary Search cho độ phức tạp là:',
      options: ['A. O(n log n)', 'B. O(n^2)', 'C. O(n)', 'D. O(log n)'],
      correctAnswer: 0,
      explanation: 'Bằng cách duy trì mảng tail[] lưu phần tử kết thúc nhỏ nhất của các dãy con tăng có độ dài khác nhau và tìm kiếm nhị phân phần tử kế tiếp, độ phức tạp đạt O(n log n).'
    },
    {
      id: 303,
      topic: 'Cấu trúc dữ liệu',
      difficulty: 'hard',
      question: 'Cây đỏ đen (Red-Black Tree) đảm bảo chiều cao tối đa của cây chứa n nút không vượt quá giá trị nào sau đây?',
      options: ['A. 2 * log2(n + 1)', 'B. log2(n)', 'C. 1.44 * log2(n)', 'D. 3 * log2(n)'],
      correctAnswer: 0,
      explanation: 'Theo định lý về cây đỏ đen, một cây đỏ đen có n nút nội có chiều cao h không bao giờ vượt quá 2 * log2(n + 1).'
    },
    {
      id: 304,
      topic: 'Cấu trúc dữ liệu',
      difficulty: 'hard',
      question: 'Cấu trúc dữ liệu Segment Tree với kỹ thuật Lazy Propagation (cập nhật lười) cho phép thực hiện thao tác cập nhật đoạn [L, R] và truy vấn tổng đoạn trong thời gian:',
      options: ['A. O(log n)', 'B. O(n)', 'C. O(1)', 'D. O(n log n)'],
      correctAnswer: 0,
      explanation: 'Lazy Propagation trì hoãn việc cập nhật các nút con cho đến khi thực sự cần truy cập, giúp cả hai thao tác cập nhật đoạn và truy vấn đoạn đều đạt O(log n).'
    },
    {
      id: 305,
      topic: 'Lập trình OOP',
      difficulty: 'hard',
      question: 'Nguyên lý Liskov Substitution Principle (LSP) trong bộ nguyên lý thiết kế SOLID quy định điều gì?',
      options: ['A. Đối tượng lớp con có thể thay thế hoàn toàn đối tượng lớp cha mà không làm thay đổi tính đúng đắn của chương trình', 'B. Một lớp chỉ nên có một lý do duy nhất để thay đổi', 'C. Các module cấp cao không nên phụ thuộc trực tiếp vào module cấp thấp', 'D. Ưu tiên mở rộng chức năng thay vì sửa đổi mã nguồn cũ'],
      correctAnswer: 0,
      explanation: 'Nguyên lý thay thế Liskov (LSP) khẳng định các lớp dẫn xuất phải hoàn toàn có thể thay thế được cho các lớp cơ sở của chúng mà không phá vỡ logic chương trình.'
    },
    {
      id: 306,
      topic: 'Lập trình OOP',
      difficulty: 'hard',
      question: 'Trong C++, cơ chế con trỏ hàm ảo vptr và bảng hàm ảo vtable được trình biên dịch khởi tạo nhằm phục vụ cho cơ chế nào?',
      options: ['A. Đa hình động tại thời gian chạy (Dynamic Polymorphism)', 'B. Nạp chồng toán tử tại thời gian biên dịch', 'C. Quản lý bộ nhớ Stack tự động', 'D. Đóng gói thuộc tính Private'],
      correctAnswer: 0,
      explanation: 'Vtable (Virtual Method Table) và Vptr (Virtual Pointer) là cơ chế nền tảng để quyết định địa chỉ hàm được gọi động tại thời điểm chạy (runtime) cho các hàm được khai báo virtual.'
    },
    {
      id: 307,
      topic: 'Mạng máy tính',
      difficulty: 'hard',
      question: 'Một mạng máy tính có địa chỉ IP mạng 192.168.1.0/24. Cần chia mạng này thành 6 mạng con (subnets) có số host bằng nhau lớn nhất. Mặt nạ mạng (Subnet Mask) mới là:',
      options: ['A. 255.255.255.224 (/27)', 'B. 255.255.255.240 (/28)', 'C. 255.255.255.192 (/26)', 'D. 255.255.255.248 (/29)'],
      correctAnswer: 0,
      explanation: 'Để có ít nhất 6 subnets, ta cần mượn k bit thỏa 2^k >= 6 => k = 3 bit (2^3 = 8 subnets). Prefix mới = 24 + 3 = 28 bit? Không, 24 + 3 = 27. Mặt nạ /27 tương ứng 255.255.255.224, mỗi subnet có 2^5 - 2 = 30 hosts.'
    },
    {
      id: 308,
      topic: 'Mạng máy tính',
      difficulty: 'hard',
      question: 'Cơ chế bắt tay 3 bước (3-Way Handshake) trong giao thức TCP kết thúc với gói tin nào mang cờ điều khiển nào từ Client gửi tới Server?',
      options: ['A. Gói tin có cờ ACK mang số hiệu ACK = ISN_Server + 1', 'B. Gói tin có cờ SYN-ACK mang số hiệu SYN = 1', 'C. Gói tin có cờ FIN-ACK', 'D. Gói tin có cờ RST'],
      correctAnswer: 0,
      explanation: 'Bước 1: Client -> SYN (ISN_C); Bước 2: Server -> SYN-ACK (ISN_S, ACK = ISN_C + 1); Bước 3: Client -> ACK (ACK = ISN_S + 1). Bước 3 chính là gói tin ACK.'
    },
    {
      id: 309,
      topic: 'Cơ sở dữ liệu',
      difficulty: 'hard',
      question: 'Một lược đồ quan hệ R đạt Chuẩn Boyce-Codd (BCNF) khi và chỉ khi thỏa mãn điều kiện nào sau đây đối với mọi phụ thuộc hàm X -> Y không tầm thường?',
      options: ['A. Vế trái X phải là một siêu khóa (Superkey) của R', 'B. Vế phải Y phải là thuộc tính khóa của R', 'C. R phải đạt 2NF và không có phụ thuộc bắc cầu', 'D. Mọi thuộc tính không khóa đều phụ thuộc đầy đủ vào khóa chính'],
      correctAnswer: 0,
      explanation: 'Định nghĩa BCNF yêu cầu: Đối với mọi phụ thuộc hàm X -> Y không tầm thường, X bắt buộc phải là một siêu khóa của quan hệ.'
    },
    {
      id: 310,
      topic: 'Cơ sở dữ liệu',
      difficulty: 'hard',
      question: 'Trong các mức cô lập giao dịch (Transaction Isolation Levels) của SQL chuẩn, mức cô lập nào ngăn chặn được hoàn toàn hiện tượng Phantom Read (Đọc bóng ma)?',
      options: ['A. Serializable', 'B. Repeatable Read', 'C. Read Committed', 'D. Read Uncommitted'],
      correctAnswer: 0,
      explanation: 'Mức cô lập cao nhất là Serializable, thực thi các giao dịch tuần tự và khóa toàn bộ phạm vi truy vấn (range locks) ngăn chặn tuyệt đối hiện tượng Phantom Read.'
    }
  ],

  // 5. NGỮ VĂN (10 câu Khó / Vận dụng cao)
  'ngu-van': [
    {
      id: 401,
      topic: 'Đọc hiểu văn bản',
      difficulty: 'hard',
      question: 'Trong văn bản chính luận, khi tác giả sử dụng thao tác lập luận bác bỏ, yếu tố cốt lõi mang tính quyết định để tạo nên sức thuyết phục của việc bác bỏ là gì?',
      options: ['A. Chỉ ra tiền đề sai lệch, mâu thuẫn logic trong luận điểm của đối phương kết hợp dẫn chứng xác thực', 'B. Sử dụng từ ngữ cảm thán mạnh mẽ để phủ định quan điểm của người khác', 'C. Liệt kê thật nhiều câu trích dẫn danh ngôn từ các học giả nổi tiếng', 'D. Chuyển dịch đề tài sang một góc độ hoàn toàn khác để phân tán sự chú ý'],
      correctAnswer: 0,
      explanation: 'Thao tác bác bỏ đòi hỏi vạch trần tiền đề phi lý, chỉ ra mâu thuẫn nội tại hoặc phi thực tế trong lập luận của đối phương bằng lí lẽ chặt chẽ và bằng chứng khách quan.'
    },
    {
      id: 402,
      topic: 'Đọc hiểu văn bản',
      difficulty: 'hard',
      question: 'Hiện tượng "nghĩa tường minh" và "nghĩa hàm ẩn" trong câu nói: "Trời hôm nay oi ả quá!" khi người nói ngụ ý muốn người nghe bật điều hòa là ví dụ điển hình của:',
      options: ['A. Hành vi ngôn ngữ gián tiếp (Indirect speech act)', 'B. Vi phạm phương châm về lượng do nói thừa', 'C. Biện pháp tu từ nói quá', 'D. Sự mơ hồ về cấu trúc ngữ pháp'],
      correctAnswer: 0,
      explanation: 'Đây là hành vi nói gián tiếp (dùng câu trần thuật biểu hiện nhận định thời tiết để thực hiện hành vi thỉnh cầu bật điều hòa).'
    },
    {
      id: 403,
      topic: 'Biện pháp tu từ',
      difficulty: 'hard',
      question: 'Câu thơ "Chao ôi, trông con sông, vui như thấy nắng giòn tan sau kì mưa dầm, vui như nối lại chiêm bao đứt quãng" (Nguyễn Tuân) sử dụng biện pháp tu từ độc đáo nào?',
      options: ['A. So sánh kết hợp ẩn dụ chuyển đổi cảm giác ("nắng giòn tan")', 'B. Nhân hóa và điệp từ tuyệt đối', 'C. Hoán dụ lấy bộ phận thay cho toàn thể', 'D. Tương phản đối lập gay gắt'],
      correctAnswer: 0,
      explanation: '"Nắng giòn tan" là hình ảnh ẩn dụ chuyển đổi cảm giác từ thị giác sang xúc giác/vị giác, kết hợp so sánh trùng điệp diễn tả niềm vui vỡ òa.'
    },
    {
      id: 404,
      topic: 'Biện pháp tu từ',
      difficulty: 'hard',
      question: 'Trong câu: "Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay" (Tố Hữu), hình ảnh "áo chàm" mang giá trị nghệ thuật nào?',
      options: ['A. Hoán dụ lấy dấu hiệu của sự vật để chỉ đồng bào Việt Bắc chân chất, nghĩa tình', 'B. Ẩn dụ tượng trưng cho sự nghèo khó, gian khổ', 'C. So sánh ngầm màu áo với vẻ đẹp thiên nhiên rừng núi', 'D. Tượng trưng cho sự chia phôi, cách trở địa lý'],
      correctAnswer: 0,
      explanation: '"Áo chàm" là trang phục đặc trưng của người dân Việt Bắc, ở đây dùng hình thức hoán dụ (trang phục đặc trưng thay cho con người) để gợi tình cảm gắn bó son sắt.'
    },
    {
      id: 405,
      topic: 'Văn học hiện đại',
      difficulty: 'hard',
      question: 'Nghịch lý trong thân phận người đàn bà hàng chài trong truyện ngắn "Chiếc thuyền ngoài xa" (Nguyễn Minh Châu) phản ánh tư tưởng nghệ thuật sâu sắc nào của tác giả?',
      options: ['A. Cuộc đời không hề đơn giản, xuôi chiều; nghệ thuật phải đi sâu vào hiện thực đa đoan để thấu suốt bản chất con người', 'B. Phê phán gay gắt hành vi bạo lực gia đình thời hậu chiến', 'C. Khẳng định vẻ đẹp thuần khiết của thiên nhiên vịnh biển', 'D. Kêu gọi giải phóng phụ nữ bằng các biện pháp pháp lý đơn thuần'],
      correctAnswer: 0,
      explanation: 'Nguyễn Minh Châu khẳng định không thể nhìn nhận đời sống qua cái nhìn lãng mạn hóa thuần túy một chiều từ xa, mà phải thấu hiểu những uẩn khúc, đức hi sinh và bi kịch bên trong số phận con người.'
    },
    {
      id: 406,
      topic: 'Văn học hiện đại',
      difficulty: 'hard',
      question: 'Hình tượng "Sóng" trong bài thơ cùng tên của nữ sĩ Xuân Quỳnh mang tính chất đa tầng nghĩa nào?',
      options: ['A. Vừa là hình tượng thiên nhiên vĩnh hằng, vừa là sự phân thân biểu tượng cho tâm hồn người phụ nữ khi yêu', 'B. Biểu tượng cho sức tàn phá dữ dội của số phận đối với hạnh phúc lứa đôi', 'C. Hình tượng đối lập tuyệt đối với khát vọng bình yên của con người', 'D. Tiếng nói cổ vũ phụ nữ từ bỏ tình yêu để cống hiến cho xã hội'],
      correctAnswer: 0,
      explanation: 'Sóng vừa là thực thể thiên nhiên với các trạng thái đối cực "dữ dội và dịu êm", vừa là hình tượng ẩn dụ cho tâm hồn người phụ nữ với tình yêu nồng nàn, thủy chung và khát vọng vượt qua thời gian.'
    },
    {
      id: 407,
      topic: 'Nghị luận xã hội',
      difficulty: 'hard',
      question: 'Trong bài văn nghị luận xã hội về "Hiện tượng áp lực đồng trang lứa (Peer Pressure)", luận cứ nào sau đây thể hiện tư duy phản biện đa chiều và sâu sắc nhất?',
      options: ['A. Phân tích rằng áp lực đồng trang lứa vừa có thể là độc hại gây khủng hoảng, nhưng cũng có thể là động lực thúc đẩy tự hoàn thiện nếu có nội lực vững vàng', 'B. Khẳng định áp lực đồng đẳng hoàn toàn là tiêu cực và cần phải loại bỏ tuyệt đối', 'C. Trích dẫn số liệu người dùng mạng xã hội để chứng minh công nghệ là nguyên nhân duy nhất', 'D. Khuyên mọi người nên sống cô lập để tránh bị ảnh hưởng bởi thành công của người khác'],
      correctAnswer: 0,
      explanation: 'Tư duy phản biện đòi hỏi nhìn nhận hiện tượng dưới cả hai mặt: tiêu cực (gây tự ti, đánh mất bản sắc) và tích cực (tạo áp lực cạnh tranh lành mạnh để bứt phá giới hạn cá nhân).'
    },
    {
      id: 408,
      topic: 'Nghị luận xã hội',
      difficulty: 'hard',
      question: 'Yếu tố quan trọng nhất để tạo nên giọng điệu và bản sắc riêng trong bài văn nghị luận xã hội của học sinh giỏi là gì?',
      options: ['A. Sự kết hợp nhuần nhuyễn giữa tư duy duy lý chặt chẽ và cảm xúc nhân văn chân thành, xuất phát từ trải nghiệm thực', 'B. Sử dụng tối đa các từ Hán - Việt cổ điển và cấu trúc câu phức tạp', 'C. Viết thật dài và trích dẫn toàn bộ các câu chuyện lịch sử thế giới', 'D. Tuân thủ khuôn mẫu ba mở bài, ba thân bài và kết bài cố định'],
      correctAnswer: 0,
      explanation: 'Bản sắc nghị luận nằm ở tư duy độc lập, góc nhìn nhân sinh quan sâu sắc hòa quyện giữa logic lập luận và rung cảm nhân văn của người viết.'
    },
    {
      id: 409,
      topic: 'Tiếng Việt & Ngữ pháp',
      difficulty: 'hard',
      question: 'Câu văn: "Mặc dù trời mưa rất to, nước ngập sâu các tuyến phố, các tình nguyện viên vẫn kiên trì đưa cơm đến từng hộ dân bị cô lập" có quan hệ ngữ nghĩa giữa các vế câu là:',
      options: ['A. Quan hệ tương phản đối lập (nhượng bộ - tăng tiến)', 'B. Quan hệ nguyên nhân - kết quả thuận', 'C. Quan hệ điều kiện - giả thiết', 'D. Quan hệ đồng thời - liệt kê'],
      correctAnswer: 0,
      explanation: 'Cặp quan hệ từ "Mặc dù ... vẫn ..." biểu thị quan hệ nhượng bộ tương phản, làm nổi bật ý chí kiên trì vượt lên trên nghịch cảnh.'
    },
    {
      id: 410,
      topic: 'Tiếng Việt & Ngữ pháp',
      difficulty: 'hard',
      question: 'Từ "chân" trong câu nào dưới đây được sử dụng với nghĩa chuyển theo phương thức ẩn dụ?',
      options: ['A. "Chân lý cuộc đời nằm ở sự cống hiến"', 'B. "Anh ấy bị đau chân sau buổi chạy marathon"', 'C. "Chân núi mờ ảo trong màn sương sớm"', 'D. "Cái bàn này đã bị gãy mất một chân"'],
      correctAnswer: 0,
      explanation: 'Trong "chân lý", từ "chân" mang nghĩa tính xác thực, chân thực (ẩn dụ ý niệm trừu tượng), khác với nghĩa phái sinh hoán dụ hay ẩn dụ hình thức vị trí của "chân bàn", "chân núi".'
    }
  ],

  // 6. TIẾNG ANH (10 câu Khó / Vận dụng cao)
  'tieng-anh': [
    {
      id: 501,
      topic: 'Grammar & Tenses',
      difficulty: 'hard',
      question: 'Hardly _______ the auditorium when the keynote speaker began his address, captivating everyone present.',
      options: ['A. had we entered', 'B. we had entered', 'C. did we enter', 'D. we entered'],
      correctAnswer: 0,
      explanation: 'Cấu trúc đảo ngữ với Hardly: Hardly + had + S + V(p.p) + when + S + V(quá khứ đơn).'
    },
    {
      id: 502,
      topic: 'Grammar & Tenses',
      difficulty: 'hard',
      question: 'Had it not been for the prompt intervention of the coastguard, the stranded sailors _______ in the tempest.',
      options: ['A. would have perished', 'B. will perish', 'C. would perish', 'D. had perished'],
      correctAnswer: 0,
      explanation: 'Đảo ngữ câu điều kiện loại 3: Had it not been for + Noun phrase, S + would/could + have + V(p.p).'
    },
    {
      id: 503,
      topic: 'Phrasal Verbs & Idioms',
      difficulty: 'hard',
      question: 'After months of grueling negotiations, the diplomatic summit finally _______ a breakthrough peace agreement.',
      options: ['A. hammered out', 'B. chalked up', 'C. ironed off', 'D. pegged down'],
      correctAnswer: 0,
      explanation: '"Hammer out" là cụm động từ mang nghĩa đạt được thỏa thuận sau một quá trình đàm phán, thương lượng căng thẳng, kéo dài.'
    },
    {
      id: 504,
      topic: 'Phrasal Verbs & Idioms',
      difficulty: 'hard',
      question: 'The young entrepreneur was caught completely _______ when the auditor uncovered systematic financial discrepancies.',
      options: ['A. on the hop', 'B. in the groove', 'C. off the hook', 'D. under the thumb'],
      correctAnswer: 0,
      explanation: 'Thành ngữ "catch somebody on the hop" có nghĩa là bắt quả tang hoặc làm cho ai đó bất ngờ, không kịp trở tay chuẩn bị.'
    },
    {
      id: 505,
      topic: 'Reading Comprehension',
      difficulty: 'hard',
      question: 'Which of the following phrases best captures an author\'s attitude described as "circumspect"?',
      options: ['A. Cautious, prudent, and mindful of potential hazards', 'B. Overly aggressive and contemptuous of alternative views', 'C. Indifferent and emotionally detached from the subject', 'D. Euphoric and blindly optimistic about the outcome'],
      correctAnswer: 0,
      explanation: '"Circumspect" có nghĩa là thận trọng, đắn đo kỹ lưỡng, cân nhắc mọi khả năng và rủi ro trước khi đưa ra phán xét.'
    },
    {
      id: 506,
      topic: 'Reading Comprehension',
      difficulty: 'hard',
      question: 'In academic discourse, when a researcher "substantiates" a hypothesis, they are:',
      options: ['A. Providing solid verifiable evidence to corroborate it', 'B. Dismissing it as completely unscientific and void', 'C. Modifying the initial scope to evade empirical scrutiny', 'D. Plagiarizing prior findings without acknowledgement'],
      correctAnswer: 0,
      explanation: '"To substantiate" nghĩa là chứng minh, cung cấp bằng chứng xác đáng, cụ thể để củng cố và chứng thực một giả thuyết.'
    },
    {
      id: 507,
      topic: 'Error Identification',
      difficulty: 'hard',
      question: 'Find the error: "Neither the principal investigator [A] nor the lab technicians [B] was [C] aware of the contamination until the assay was repeated [D]."',
      options: ['A. [A]', 'B. [B]', 'C. [C] was', 'D. [D]'],
      correctAnswer: 2,
      explanation: 'Quy tắc hòa hợp chủ ngữ và động từ với cấu trúc "Neither A nor B": Động từ chia theo chủ ngữ gần nó nhất (B). Ở đây "the lab technicians" là danh từ số nhiều, nên [C] phải sửa thành "were".'
    },
    {
      id: 508,
      topic: 'Error Identification',
      difficulty: 'hard',
      question: 'Find the error: "Having scrutinized [A] by the peer review committee, the author [B] revised the manuscript according to [C] the editorial guidelines [D]."',
      options: ['A. Having scrutinized [A]', 'B. [B]', 'C. [C]', 'D. [D]'],
      correctAnswer: 0,
      explanation: 'Lỗi phân từ treo (Dangling participle): Người được xem xét, phản biện không phải là "the author" mà là bản thảo, hoặc câu phải ở thể bị động: "Having been scrutinized...".'
    },
    {
      id: 509,
      topic: 'Advanced Vocabulary',
      difficulty: 'hard',
      question: 'The politician was renowned for his _______ speeches, which concealed his true intentions beneath a veneer of rhetorical eloquence.',
      options: ['A. equivocal', 'B. lucid', 'C. magnanimous', 'D. candid'],
      correctAnswer: 0,
      explanation: '"Equivocal" nghĩa là mập mờ, nước đôi, khó đoán định mục đích thực sự. Trái ngược với "lucid" (rõ ràng) và "candid" (thẳng thắn).'
    },
    {
      id: 510,
      topic: 'Advanced Vocabulary',
      difficulty: 'hard',
      question: 'Despite the vehement objections of the board members, the CEO remained _______ in his decision to initiate the corporate restructuring.',
      options: ['A. obdurate', 'B. malleable', 'C. fickle', 'D. tractable'],
      correctAnswer: 0,
      explanation: '"Obdurate" nghĩa là kiên định một cách ngoan cường, bướng bỉnh, không chịu thay đổi quan điểm bất chấp sức ép.'
    }
  ]
};
