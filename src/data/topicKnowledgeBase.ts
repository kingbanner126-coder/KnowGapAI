export interface TopicKnowledge {
  theory: string;
  studyGuide: string[];
  tips: string;
}

export const TOPIC_KNOWLEDGE_BASE: Record<string, TopicKnowledge> = {
  // ================= TOÁN HỌC =================
  'Đại số': {
    theory: `1. Cấp số cộng (CSC) & Cấp số nhân (CSN):
• CSC: u_n = u_1 + (n - 1)d ; Tổng n số hạng đầu: S_n = n(u_1 + u_n)/2 = n[2u_1 + (n - 1)d]/2.
• CSN: u_n = u_1 · q^(n - 1) ; S_n = u_1 · (1 - q^n)/(1 - q) (với q ≠ 1).

2. Lũy thừa, Mũ & Logarit (a > 0, a ≠ 1, b, c > 0):
• log_a(b·c) = log_a(b) + log_a(c) ; log_a(b/c) = log_a(b) - log_a(c) ; log_a(b^α) = α·log_a(b).
• Đổi cơ số: log_a(b) = log_c(b) / log_c(a) ; a^(log_a(b)) = b.
• Bất phương trình mũ & logarit:
  - Nếu a > 1: a^f(x) > a^g(x) ⇔ f(x) > g(x) ; log_a f(x) > b ⇔ f(x) > a^b.
  - Nếu 0 < a < 1: Đảo chiều bất đẳng thức và nhớ điều kiện f(x) > 0.

3. Tổ hợp - Chỉnh hợp:
• Hoán vị: P_n = n!
• Chỉnh hợp (có thứ tự): A(n, k) = n! / (n - k)!
• Tổ hợp (không thứ tự): C(n, k) = n! / [k!(n - k)!]`,
    studyGuide: [
      'Ghi nhớ điều kiện xác định của logarit log_a(f(x)): cơ số a > 0, a ≠ 1 và biểu thức f(x) > 0 trước khi biến đổi.',
      'Với phương trình/BPT mũ dạng a^(2x) + m·a^x + n = 0, đặt ẩn phụ t = a^x (t > 0) để đưa về bậc hai.',
      'Phân biệt rõ bài toán chọn có sắp thứ tự (dùng Chỉnh hợp A(n,k)) và không phân biệt thứ tự (dùng Tổ hợp C(n,k)).',
      'Thử lại nghiệm vào điều kiện xác định ban đầu sau khi giải xong.'
    ],
    tips: 'Lỗi sai phổ biến nhất là quên điều kiện f(x) > 0 khi giải bất phương trình logarit với cơ số 0 < a < 1 hoặc không đổi chiều dấu bất đẳng thức.'
  },

  'Hàm số': {
    theory: `1. Tính đơn điệu & Cực trị hàm số y = f(x):
• Hàm số đồng biến trên K ⇔ f'(x) ≥ 0 ∀x ∈ K (dấu "=" chỉ xảy ra tại hữu hạn điểm).
• Cực đại tại x_0: f'(x) đổi dấu từ (+) sang (-) khi qua x_0 (hoặc f'(x_0) = 0 và f''(x_0) < 0).
• Cực tiểu tại x_0: f'(x) đổi dấu từ (-) sang (+) khi qua x_0 (hoặc f'(x_0) = 0 và f''(x_0) > 0).

2. Tiệm cận đồ thị hàm phân thức y = (ax + b)/(cx + d) (c ≠ 0, ad - bc ≠ 0):
• Tiệm cận đứng (TCĐ): x = -d/c (nghiệm mẫu không là nghiệm tử).
• Tiệm cận ngang (TCN): y = a/c (lim khi x → ±∞).

3. Giá trị lớn nhất - nhỏ nhất (GTLN - GTNN) trên đoạn [a; b]:
• Bước 1: Tìm các điểm x_i ∈ (a; b) mà f'(x_i) = 0 hoặc f'(x_i) không xác định.
• Bước 2: Tính f(a), f(b) và các f(x_i).
• Bước 3: max = max{f(a), f(b), f(x_i)} ; min = min{f(a), f(b), f(x_i)}.`,
    studyGuide: [
      'Lập bảng biến thiên đầy đủ gồm 3 dòng: x, y\', y cho mọi bài toán khảo sát đơn điệu và cực trị.',
      'Với hàm bậc 3 y = ax³ + bx² + cx + d, kiểm tra điều kiện có 2 cực trị: Δ(y\') = b² - 3ac > 0.',
      'Khi tìm GTLN/GTNN trên đoạn [a; b], chỉ giữ lại nghiệm x_i nằm trong khoảng (a; b), loại các nghiệm ngoài đoạn.',
      'Với bài toán hàm hợp f(u(x)), xét đạo hàm g\'(x) = u\'(x)·f\'(u(x)) rồi lập bảng xét dấu từng nhân tử.'
    ],
    tips: 'Khi tìm tiệm cận đứng của phân thức P(x)/Q(x), bắt buộc kiểm tra xem nghiệm của mẫu Q(x) = 0 có làm tử P(x) = 0 và bị triệt tiêu nhân tử chung hay không.'
  },

  'Đạo hàm': {
    theory: `1. Bảng công thức đạo hàm cơ bản & hàm hợp u = u(x):
• (x^n)' = n·x^(n-1)  |  (u^n)' = n·u^(n-1)·u'
• (√x)' = 1/(2√x)    |  (√u)' = u'/(2√u)
• (sin x)' = cos x   |  (sin u)' = u'·cos u
• (cos x)' = -sin x  |  (cos u)' = -u'·sin u
• (e^x)' = e^x       |  (e^u)' = u'·e^u
• (a^x)' = a^x·ln a  |  (ln|x|)' = 1/x ; (ln|u|)' = u'/u

2. Quy tắc tính đạo hàm:
• (u·v)' = u'v + uv'
• (u/v)' = (u'v - uv') / v² (v ≠ 0)

3. Ứng dụng hình học & Vật lý:
• Phương trình tiếp tuyến tại M(x_0; y_0): y - y_0 = f'(x_0)·(x - x_0), với k = f'(x_0).
• Vận tốc tức thời: v(t) = s'(t) ; Gia tốc tức thời: a(t) = v'(t) = s''(t).`,
    studyGuide: [
      'Luôn nhân thêm u\' khi tính đạo hàm của hàm hợp f(u(x)) theo quy tắc dây chuyền [f(u(x))] \' = u\'(x)·f\'(u(x)).',
      'Với bài toán viết phương trình tiếp tuyến, xác định đủ 3 đại lượng: x_0, y_0 = f(x_0) và hệ số góc k = f\'(x_0).',
      'Nếu đề cho tiếp tuyến song song đường thẳng y = ax + b thì giải f\'(x_0) = a; nếu vuông góc thì f\'(x_0)·a = -1.',
      'Với bài toán chuyển động s(t), đạo hàm bậc nhất cho vận tốc v(t), đạo hàm bậc hai cho gia tốc a(t).'
    ],
    tips: 'Rất nhiều thí sinh quên nhân thêm hệ số u\' (ví dụ (sin(2x+1))\' = 2cos(2x+1) chứ không phải cos(2x+1)) và quên dấu trừ ở (cos x)\' = -sin x.'
  },

  'Nguyên hàm': {
    theory: `1. Bảng nguyên hàm cơ bản (với C là hằng số):
• ∫ x^α dx = x^(α+1)/(α+1) + C (α ≠ -1)
• ∫ (1/x) dx = ln|x| + C
• ∫ e^x dx = e^x + C  ;  ∫ a^x dx = a^x / ln a + C
• ∫ sin x dx = -cos x + C  ;  ∫ cos x dx = sin x + C
• Mở rộng hàm bậc nhất (ax + b): ∫ f(ax + b) dx = (1/a)·F(ax + b) + C.

2. Tích phân & Phương pháp tính:
• Công thức Newton-Leibniz: ∫[a→b] f(x) dx = F(b) - F(a).
• Đổi biến số: Đặt t = u(x) ⇒ dt = u'(x)dx, nhớ ĐỔI CẬN x = a → t = u(a), x = b → t = u(b).
• Tích phân từng phần: ∫ u dv = u·v - ∫ v du (Ưu tiên đặt u theo thứ tự: Nhất Log - Nhì Đa - Tam Lượng - Tứ Mũ).

3. Ứng dụng tính diện tích & thể tích:
• Diện tích hình phẳng giới hạn bởi y = f(x), y = g(x), x = a, x = b: S = ∫[a→b] |f(x) - g(x)| dx.
• Thể tích khối tròn xoay quanh Ox: V = π·∫[a→b] [f(x)]² dx.`,
    studyGuide: [
      'Thuộc lòng bảng nguyên hàm cơ bản và công thức mở rộng có hệ số 1/a cho biểu thức (ax + b).',
      'Khi dùng phương pháp đổi biến tính tích phân, bắt buộc đổi cả hai cận tương ứng theo biến mới t.',
      'Với bài toán diện tích hình phẳng, giải f(x) - g(x) = 0 để tách tích phân trên từng đoạn không đổi dấu rồi mới phá dấu trị tuyệt đối.',
      'Phân biệt rõ thể tích khối tròn xoay quanh Ox có hệ số π và bình phương f(x), còn diện tích thì không.'
    ],
    tips: 'Sai lầm hay gặp: quên hệ số 1/a khi lấy nguyên hàm f(ax+b), quên dấu trị tuyệt đối trong ∫(1/x)dx = ln|x| + C và quên bỏ dấu trị tuyệt đối đúng dấu khi tính diện tích.'
  },

  'Xác suất': {
    theory: `1. Định nghĩa xác suất cổ điển:
• P(A) = n(A) / n(Ω), trong đó 0 ≤ P(A) ≤ 1 ; P(∅) = 0 ; P(Ω) = 1.

2. Biến cố đối & Quy tắc tính xác suất:
• Biến cố đối A': P(A) = 1 - P(A') (rất hiệu quả cho bài toán chứa cụm từ "có ít nhất 1...").
• Quy tắc cộng (hai biến cố xung khắc A ∩ B = ∅): P(A ∪ B) = P(A) + P(B).
• Quy tắc cộng tổng quát: P(A ∪ B) = P(A) + P(B) - P(A ∩ B).
• Quy tắc nhân (hai biến cố độc lập): P(A ∩ B) = P(A) · P(B).

3. Xác suất có điều kiện & Công thức Bernoulli:
• Xác suất A khi biết B đã xảy ra: P(A|B) = P(A ∩ B) / P(B).`,
    studyGuide: [
      'Bước 1: Xác định rõ phép thử ngẫu nhiên và tính chính xác số phần tử không gian mẫu n(Ω).',
      'Bước 2: Kiểm tra xem đề bài có chứa từ khóa "ít nhất một" hay không — nếu có, ưu tiên giải qua biến cố đối A\'.',
      'Bước 3: Nếu chia nhiều trường hợp rời nhau, tính từng trường hợp rồi cộng lại (quy tắc cộng).',
      'Bước 4: Với các lần thử độc lập liên tiếp (bắn súng, tung đồng xu), nhân các xác suất thành phần.'
    ],
    tips: 'Cẩn thận khi lấy đồng thời k vật (dùng tổ hợp C) so với lấy lần lượt có thứ tự hoặc có hoàn lại (dùng chỉnh hợp A hoặc quy tắc nhân).'
  },

  // ================= VẬT LÝ =================
  'Dao động cơ': {
    theory: `1. Phương trình dao động điều hòa:
• Li độ: x = A·cos(ωt + φ)  |  Vận tốc: v = x' = -ωA·sin(ωt + φ) = ωA·cos(ωt + φ + π/2).
• Gia tốc: a = v' = -ω²A·cos(ωt + φ) = -ω²x (luôn hướng về vị trí cân bằng).
• Hệ thức độc lập thời gian: A² = x² + v²/ω²  ;  (v / v_max)² + (a / a_max)² = 1.
• Giá trị cực đại: v_max = ωA (tại VTCB x = 0) ; a_max = ω²A (tại biên x = ±A).

2. Con lắc lò xo & Con lắc đơn:
• Con lắc lò xo: ω = √(k/m) ; T = 2π√(m/k) ; Độ giãn tại VTCB: Δl_0 = mg/k (treo thẳng đứng).
• Con lắc đơn: ω = √(g/l) ; T = 2π√(l/g).

3. Năng lượng dao động điều hòa:
• Thế năng: W_t = ½kx² = ½mω²x²  |  Động năng: W_đ = ½mv²
• Cơ năng (bảo toàn nếu bỏ qua ma sát): W = W_đ + W_t = ½kA² = ½mω²A².`,
    studyGuide: [
      'Thuộc trục phân bố thời gian trên đường tròn lượng giác (các góc đặc biệt x = ±A/2, ±A√2/2, ±A√3/2).',
      'Nhớ đổi tất cả đơn vị về chuẩn SI trước khi tính năng lượng W (x, A đổi sang mét m; m đổi sang kg).',
      'Khi tính lực đàn hồi cực đại/cực tiểu của con lắc lò xo treo thẳng đứng, luôn so sánh biên độ A với Δl_0.',
      'Dùng hệ thức độc lập A² = x² + v²/ω² để xử lý nhanh bài toán biết li độ và vận tốc tại cùng thời điểm.'
    ],
    tips: 'Hay nhầm lẫn giữa lực kéo về F_kv = -kx (tính từ VTCB) và lực đàn hồi F_đh = k·|Δl| (tính từ vị trí lò xo không biến dạng).'
  },

  'Sóng cơ': {
    theory: `1. Các đại lượng đặc trưng của sóng cơ:
• Bước sóng: λ = v·T = v / f (quãng đường sóng truyền được trong 1 chu kì).
• Độ lệch pha giữa 2 điểm cách nhau d trên phương truyền: Δφ = 2πd / λ.
  - Cùng pha: d = kλ ; Ngược pha: d = (k + 0.5)λ ; Vuông pha: d = (k + 0.5)λ/2.

2. Giao thoa sóng hai nguồn cùng pha:
• Hiệu đường đi: Δd = d_2 - d_1.
• Cực đại giao thoa: d_2 - d_1 = kλ  (k ∈ Z).
• Cực tiểu giao thoa: d_2 - d_1 = (k + 0.5)λ  (k ∈ Z).
• Khoảng cách giữa 2 cực đại (hoặc 2 cực tiểu) liên tiếp trên đoạn nối hai nguồn là λ/2.

3. Sóng dừng trên dây:
• Hai đầu cố định: l = k·(λ/2) (số bó sóng = k, số bụng = k, số nút = k + 1).
• Một đầu cố định, một đầu tự do: l = (2k + 1)·(λ/4) (số bụng = số nút = k + 1).`,
    studyGuide: [
      'Kiểm tra xem hai nguồn giao thoa là cùng pha hay ngược pha trước khi chọn điều kiện cực đại kλ hay (k+0.5)λ.',
      'Để đếm số cực đại trên đoạn AB: giải bất đẳng thức -AB/λ < k < AB/λ (hai nguồn cùng pha).',
      'Phân biệt điều kiện sóng dừng hai đầu cố định (l = kλ/2) với một đầu tự do (l = (2k+1)λ/4).',
      'Kiểm tra đơn vị của vận tốc v (m/s hoặc cm/s) đồng bộ với bước sóng λ.'
    ],
    tips: 'Khoảng cách giữa 2 nút liên tiếp (hoặc 2 bụng liên tiếp) trong sóng dừng là λ/2, KHÔNG phải λ; khoảng cách giữa 1 nút và 1 bụng kề nhau là λ/4.'
  },

  'Điện xoay chiều': {
    theory: `1. Cường độ & Điện áp hiệu dụng:
• I = I_0 / √2  ;  U = U_0 / √2.

2. Mạch RLC nối tiếp:
• Cảm kháng: Z_L = ωL  ;  Dung kháng: Z_C = 1 / (ωC).
• Tổng trở: Z = √[R² + (Z_L - Z_C)²].
• Định luật Ôm: I = U / Z  ;  U² = U_R² + (U_L - U_C)².
• Độ lệch pha giữa u và i: tan φ = (Z_L - Z_C) / R = (U_L - U_C) / U_R.

3. Công suất & Cộng hưởng điện:
• Công suất tiêu thụ: P = U·I·cos φ = I²·R, với hệ số công suất cos φ = R / Z.
• Cộng hưởng điện khi Z_L = Z_C (ω²LC = 1): Z_min = R, I_max = U/R, P_max = U²/R, u cùng pha i (φ = 0).

4. Máy biến áp lý tưởng: U_1 / U_2 = N_1 / N_2 = I_2 / I_1.`,
    studyGuide: [
      'Tính ngay Z_L = ωL và Z_C = 1/(ωC) ở bước đầu tiên (nhớ ω = 2πf).',
      'Vẽ giản đồ véc-tơ (U_R nằm ngang, U_L hướng lên, U_C hướng xuống) để nhìn ra quan hệ vuông pha hoặc cộng hưởng.',
      'Với bài toán thay đổi R, L, C hoặc ω để P_max hoặc U_Lmax, nắm chắc các điều kiện cực trị chuẩn.',
      'Kiểm tra xem đề cho giá trị cực đại (U_0, I_0) hay giá trị hiệu dụng (U, I).'
    ],
    tips: 'Không bao giờ cộng đại số U = U_R + U_L + U_C cho giá trị hiệu dụng; chỉ giá trị tức thời mới cộng đại số u = u_R + u_L + u_C.'
  },

  'Sóng ánh sáng': {
    theory: `1. Tán sắc & Giao thoa ánh sáng (Thí nghiệm Y-âng):
• Bước sóng ánh sáng trong chân không: λ = c / f (c = 3·10⁸ m/s).
• Chiết suất với các màu: n_đỏ < n_cam < ... < n_tím (ánh sáng đỏ lệch ít nhất, tím lệch nhiều nhất).
• Khoảng vân: i = λD / a (D: khoảng cách màn, a: khoảng cách 2 khe).
• Vị trí vân sáng bậc k: x_s = k·i  (k ∈ Z ; k = 0 là vân sáng trung tâm).
• Vị trí vân tối thứ (k+1): x_t = (k + 0.5)·i.

2. Giao thoa đa sắc / ánh sáng trắng:
• Hai vân sáng trùng nhau: k_1·λ_1 = k_2·λ_2 ⇔ k_1 / k_2 = λ_2 / λ_1 (phân số tối giản).
• Bề rộng quang phổ bậc k: Δx_k = k·(λ_đỏ - λ_tím)·D / a.

3. Quan hệ giữa các vùng sóng:
• Ánh sáng nhìn thấy: 0,38 μm (tím) ≤ λ ≤ 0,76 μm (đỏ).`,
    studyGuide: [
      'Đồng bộ đơn vị cực nhanh cho công thức i = λD/a: nếu λ (μm), D (m), a (mm) thì khoảng vân i ra thẳng đơn vị mm!',
      'Để tìm số vân sáng/tối trên vùng đối xứng bề rộng L: xét -L/(2i) ≤ k ≤ L/(2i).',
      'Với bài toán tìm vị trí vân sáng trùng nhau của 2 bức xạ, rút gọn tỷ số λ_1/λ_2 về phân số tối giản p/q.',
      'Nhớ quy tắc: tại cùng một vị trí x, nếu là vân sáng thì x/i là số nguyên, nếu là vân tối thì x/i là số bán nguyên.'
    ],
    tips: 'Vân tối thứ 1 ứng với k = 0 (x = 0.5i), vân tối thứ 2 ứng với k = 1 (x = 1.5i) — rất nhiều bạn nhầm vân tối thứ n là (n+0.5)i thay vì (n-0.5)i.'
  },

  'Vật lý hạt nhân': {
    theory: `1. Cấu tạo hạt nhân & Năng lượng liên kết:
• Ký hiệu hạt nhân A_Z X: gồm Z prôtôn và N = A - Z nơtron.
• Độ hụt khối: Δm = Z·m_p + (A - Z)·m_n - m_X.
• Năng lượng liên kết: W_lk = Δm·c² (với 1u·c² ≈ 931,5 MeV).
• Năng lượng liên kết riêng: ε = W_lk / A (càng lớn hạt nhân càng bền vững, lớn nhất ở 50 < A < 80).

2. Phản ứng hạt nhân A + B → C + D:
• Bảo toàn số khối: A_A + A_B = A_C + A_D ; Bảo toàn điện tích: Z_A + Z_B = Z_C + Z_D.
• Năng lượng phản ứng: ΔE = (m_trước - m_sau)·c² = (K_C + K_D) - (K_A + K_B) = (W_lk sau - W_lk trước).
  (ΔE > 0: phản ứng tỏa năng lượng ; ΔE < 0: phản ứng thu năng lượng).

3. Định luật phóng xạ:
• Số hạt còn lại sau thời gian t: N = N_0 · 2^(-t/T) = N_0 · e^(-λt), với hằng số phóng xạ λ = ln 2 / T.
• Số hạt bị phân rã: ΔN = N_0 - N = N_0 · (1 - 2^(-t/T)).`,
    studyGuide: [
      'Luôn viết cân bằng cả hai chỉ số trên (số khối A) và dưới (điện tích Z) khi xác định hạt nhân X chưa biết.',
      'Chú ý dấu ngược nhau khi tính ΔE: theo khối lượng là (m_trước - m_sau)·c², nhưng theo năng lượng liên kết lại là (W_lk sau - W_lk trước)!',
      'Khi dùng định luật phóng xạ, kiểm tra kỹ đề hỏi lượng CÒN LẠI (N, m) hay lượng ĐÃ PHÂN RÃ (ΔN, Δm) hoặc số hạt nhân con tạo thành.',
      'Kết hợp định luật bảo toàn động lượng (p_trước = p_sau, với p² = 2mK) cho bài toán tìm động năng hạt sinh ra.'
    ],
    tips: 'Cẩn thận nhầm lẫn giữa khối lượng tính bằng u và năng lượng tính bằng MeV: nhớ hệ số quy đổi chuẩn 1 u·c² = 931,5 MeV.'
  },

  // ================= HÓA HỌC =================
  'Este - Lipit': {
    theory: `1. Công thức & Phản ứng đặc trưng của Este (RCOOR'):
• Este no, đơn chức, mạch hở: C_nH_2nO_2 (n ≥ 2).
• Phản ứng thủy phân trong môi trường kiềm (Xà phòng hóa - phản ứng 1 chiều):
  RCOOR' + NaOH → RCOONa + R'OH.
• Phản ứng đốt cháy este no, đơn chức, mạch hở: n_CO2 = n_H2O.

2. Các trường hợp thủy phân đặc biệt cần nhớ:
• Este của phenol (RCOO-C6H4-R'): tác dụng với NaOH theo tỷ lệ mol 1 : 2 tạo 2 muối và H2O.
• Este có nối đôi ở gốc R' dạng RCOO-CH=CH-R'': thủy phân tạo anđehit (R''-CH2-CHO).
• Este dạng RCOO-C(R'')=CH2: thủy phân tạo xeton.

3. Chất béo (Trigixerit):
• Công thức: (RCOO)_3C_3H_5 + 3NaOH → 3RCOONa + C_3H_5(OH)_3 (Glixerol).
• Định luật bảo toàn khối lượng: m_chất béo + m_NaOH = m_muối + m_glixerol.`,
    studyGuide: [
      'Khi đốt cháy este, kiểm tra ngay tỷ lệ n_CO2 và n_H2O: nếu n_CO2 = n_H2O thì kết luận ngay là este no, đơn chức, mạch hở.',
      'Trong bài toán este tác dụng với NaOH, luôn kiểm tra tỷ lệ n_NaOH / n_este để phát hiện este đa chức hoặc este của phenol.',
      'Ưu tiên sử dụng Bảo toàn khối lượng và Bảo toàn nguyên tố (C, H, O, Na) để giải nhanh thay vì viết nhiều phương trình.',
      'Ghi nhớ phân tử khối các gốc hay gặp: HCOO- (45), CH3COO- (59), -CH=CH2 (27), C3H5(OH)3 = 92.'
    ],
    tips: 'Bẫy kinh điển: HCOOCH=CH2 hay este của phenol không tạo ancol khi thủy phân trong NaOH, và NaOH dư khi cô cạn dung dịch vẫn nằm trong phần chất rắn khan!'
  },

  'Cacbohiđrat': {
    theory: `1. Phân loại & Công thức phân tử:
• Monosaccarit: Glucozơ & Fructozơ (C_6H_12O_6, M = 180).
• Đisaccarit: Saccarozơ & Mantozơ (C_12H_22O_11, M = 342).
• Polisaccarit: Tinh bột & Xenlulozơ ((C_6H_10O_5)_n, M mắt xích = 162).

2. Phản ứng đặc trưng quan trọng:
• Tráng bạc (AgNO_3/NH_3): Glucozơ, Fructozơ, Mantozơ đều cho tỷ lệ 1 mol chất → 2 mol Ag. (Saccarozơ, Tinh bột, Xenlulozơ KHÔNG tráng bạc trực tiếp).
• Hòa tan Cu(OH)_2 tạo dung dịch xanh lam ở nhiệt độ thường: Glucozơ, Fructozơ, Saccarozơ, Mantozơ (nhờ có nhiều nhóm -OH kề nhau).
• Thủy phân (H+, t°):
  - Saccarozơ + H_2O → 1 Glucozơ + 1 Fructozơ (sau đó tráng bạc cho 4 Ag).
  - Tinh bột / Xenlulozơ + nH_2O → n Glucozơ.
• Lên men rượu: C_6H_12O_6 → 2C_2H_5OH + 2CO_2↑.`,
    studyGuide: [
      'Lập bảng so sánh 6 chất Cacbohiđrat theo 4 tiêu chí: thủy phân, tráng bạc, hòa tan Cu(OH)2, phản ứng với nước Brom (chỉ Glucozơ làm mất màu Br2, Fructozơ thì không!).',
      'Khi tính toán bài hiệu suất H% (lên men rượu hoặc thủy phân xenlulozơ), nhớ quy tắc "phải nhân, trái chia" hiệu suất.',
      'Chú ý: Fructozơ tuy không có nhóm -CHO nhưng trong môi trường kiềm NH3 chuyển hóa thành Glucozơ nên vẫn tráng bạc tỷ lệ 1:2.',
      'Phản ứng Xenlulozơ + 3HNO_3 → Xenlulozơ trinitrat ([C6H7O2(ONO2)3]n, M = 297n).'
    ],
    tips: 'Đừng nhầm lẫn: Saccarozơ KHÔNG tráng bạc, nhưng sản phẩm thủy phân của Saccarozơ (Glucozơ + Fructozơ) tráng bạc tạo tới 4 Ag cho mỗi mol Saccarozơ ban đầu!'
  },

  'Amin & Peptit': {
    theory: `1. Amin (R-NH_2):
• Bậc amin = số nguyên tử H của NH_3 bị thay thế bởi gốc hiđrocacbon.
• Tính bazơ: Amin béo (CH3NH2, C2H5NH2...) làm xanh quỳ tím; Anilin (C_6H_5NH_2) có tính bazơ rất yếu, KHÔNG đổi màu quỳ tím, tạo kết tủa trắng với nước Br_2.
• Bảo toàn khối lượng muối amin + axit: m_muối = m_amin + m_HCl (với amin đơn chức: n_amin = n_HCl).

2. Amino axit (H_2N-R-COOH):
• Có tính lưỡng tính: tác dụng cả với axit (HCl) và bazơ (NaOH).
• Các amino axit quan trọng: Gly (M = 75), Ala (M = 89), Val (M = 117), Glu (M = 147, 2 nhóm COOH), Lys (M = 146, 2 nhóm NH2).

3. Peptit:
• Số liên kết peptit (-CO-NH-) trong mạch hở có n gốc α-amino axit là (n - 1).
• Phản ứng màu biure: Từ tripeptit trở lên (≥ 2 liên kết peptit) tác dụng với Cu(OH)_2 tạo màu tím đặc trưng. (Đipeptit KHÔNG có phản ứng màu biure).
• Thủy phân peptit mạch hở tạo từ n gốc Gly/Ala: Peptit + (n - 1)H_2O → n Amino axit.`,
    studyGuide: [
      'Thuộc lòng phân tử khối của 5 amino axit kinh điển: Gly (75), Ala (89), Val (117), Lys (146), Glu (147).',
      'Khi tính khối lượng peptit từ amino axit: M_peptit = tổng M_amino axit - 18·(n - 1).',
      'Với bài toán cho amino axit tác dụng với HCl rồi cho tiếp NaOH (hoặc ngược lại), hãy coi hỗn hợp như các chất riêng lẻ tác dụng trực tiếp với lượng cuối cùng.',
      'Nhớ quy tắc so sánh lực bazơ: Amin no bậc 2 > bậc 1 > NH3 > Anilin.'
    ],
    tips: 'Rất hay bẫy: Đipeptit (như Gly-Ala) chỉ có 1 liên kết peptit nên KHÔNG có phản ứng màu biure với Cu(OH)2!'
  },

  'Polime': {
    theory: `1. Phân loại phương pháp điều chế Polime:
• Trùng hợp (từ monome có liên kết đôi C=C hoặc vòng kém bền):
  PE (etilen), PP (propilen), PVC (vinyl clorua), PS (stiren), Poli(metyl metacrylat) (thủy tinh hữu cơ), Cao su buna (buta-1,3-đien), Cao su isopren.
• Trùng ngưng (monome có ít nhất 2 nhóm chức phản ứng, tách ra H_2O):
  Nilon-6,6 (hexametilenđiamin + axit ađipic), Tơ lapsan (etylen glicol + axit terephtalic), Nilon-6 (tơ capron từ axit ε-aminocaproic), Nhựa phenol-fomanđehit.

2. Phân loại tơ sợi:
• Tơ thiên nhiên: Tơ tằm, bông, len.
• Tơ bán tổng hợp (nhân tạo): Tơ visco, tơ axetat (xuất phát từ xenlulozơ).
• Tơ tổng hợp: Nilon-6,6, tơ olon (nitron), tơ lapsan.

3. Tính hệ số polime hóa (n): n = M_polime / M_mắt_xích.`,
    studyGuide: [
      'Lập hai cột ghi nhớ dứt khoát: nhóm Trùng hợp (có nối đôi C=C) và nhóm Trùng ngưng (tách phân tử nhỏ H2O).',
      'Đặc biệt nhớ 2 loại tơ nhân tạo duy nhất trong chương trình là Tơ visco và Tơ axetat — không xếp chung vào tơ tổng hợp.',
      'Ghi nhớ tơ nilon-6 (tơ capron) có thể điều chế bằng cả trùng ngưng axit ε-aminocaproic VÀ trùng hợp caprolactam.',
      'Nhớ các mắt xích hay tính toán: PVC (-CH2-CHCl-) M = 62,5 ; PE = 28 ; Nilon-6,6 = 226.'
    ],
    tips: 'Bẫy phổ biến: Tơ nilon-6,6 và tơ tằm có liên kết -CO-NH- nên kém bền trong cả môi trường axit và kiềm!'
  },

  'Kim loại & Điện ly': {
    theory: `1. Dãy điện hóa & Phản ứng kim loại:
• Quy tắc α: Chất oxi hóa mạnh hơn tác dụng với chất khử mạnh hơn sinh ra chất oxi hóa yếu hơn và chất khử yếu hơn.
• Bảo toàn electron: Tổng số mol e nhường = Tổng số mol e nhận:
  n_e nhận (HNO_3 loãng/đặc) = 3·n_NO + 1·n_NO2 + 8·n_N2O + 10·n_N2 + 8·n_NH4NO3.
  n_e nhận (H_2SO_4 đặc) = 2·n_SO2 + 6·n_S + 8·n_H2S.

2. Điện phân dung dịch:
• Catot (-): Thứ tự khử ion kim loại từ yếu đến mạnh: Ag+ > Fe3+ > Cu2+ > H+ (axit) > H2O.
  (Kim loại kiềm, kiềm thổ, Al không bị điện phân trong dung dịch nước).
• Anot (+): Thứ tự oxi hóa: Cl- / Br- / I- > H2O (2H2O → 4H+ + O2↑ + 4e).
• Định luật Faraday: n_e trao đổi = (I · t) / F (với F = 96500 C/mol).

3. Tính chất hợp chất lưỡng tính (Al, Al2O3, Al(OH)3, Cr(OH)3):
• Tan được trong cả dung dịch axit mạnh (H+) và kiềm mạnh (OH-).`,
    studyGuide: [
      'Áp dụng định luật Bảo toàn electron cho mọi bài toán kim loại tác dụng với HNO3, H2SO4 đặc hoặc điện phân.',
      'Kiểm tra kỹ xem có tạo muối NH4NO3 hay không khi cho Mg, Al, Zn tác dụng với HNO3.',
      'Trong điện phân dung dịch NaCl / CuSO4, tính số mol electron n_e = I·t / 96500 trước để xét xem tại các điện cực nước đã bị điện phân chưa.',
      'Ghi nhớ cặp Fe2+ / Fe3+ phản ứng với Ag+ (Ag+ + Fe2+ → Fe3+ + Ag↓) và Fe dư đẩy Fe3+ về Fe2+.'
    ],
    tips: 'Al, Fe, Cr bị thụ động hóa trong HNO3 đặc nguội và H2SO4 đặc nguội — đừng viết phản ứng trong trường hợp "đặc, nguội"!'
  },

  // ================= TIN HỌC =================
  'Thuật toán': {
    theory: `1. Độ phức tạp thuật toán (Big-O):
• O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n) < O(n!).
• Với giới hạn n ≤ 10^6 (1 giây ~ 10^8 phép tính): thuật toán phải đạt O(n) hoặc O(n log n).

2. Các thuật toán tìm kiếm & sắp xếp chuẩn:
• Tìm kiếm nhị phân (Binary Search): yêu cầu mảng ĐÃ SẮP XẾP, độ phức tạp O(log n).
• Sắp xếp nhanh (QuickSort): trung bình O(n log n), xấu nhất O(n²).
• Sắp xếp trộn (MergeSort): luôn ổn định O(n log n) cả trung bình và xấu nhất.

3. Các kỹ thuật thiết kế thuật toán:
• Quy hoạch động (DP): chia bài toán thành bài toán con gối nhau, lưu kết quả vào bảng dp[] để tránh tính lại.
• Tham lam (Greedy): chọn phương án tối ưu cục bộ ở mỗi bước.
• Hai con trỏ (Two Pointers) & Mảng cộng dồn (Prefix Sum): tính tổng đoạn [L, R] trong O(1): S[R] - S[L-1].`,
    studyGuide: [
      'Ước lượng độ phức tạp bằng số vòng lặp lồng nhau: 1 vòng lặp là O(n), 2 vòng lặp lồng nhau là O(n²), mỗi bước chia đôi n là O(log n).',
      'Khi thấy bài toán yêu cầu "đếm số cách" hoặc "tìm giá trị lớn nhất/nhỏ nhất qua nhiều trạng thái", hãy xác định công thức truy hồi Quy hoạch động.',
      'Với tìm kiếm nhị phân, kiểm tra kỹ điều kiện dừng (left <= right) và cách cập nhật mid = left + (right - left) / 2 để tránh tràn số.',
      'Chạy tay (trace) thuật toán trên bộ test nhỏ (n = 3 hoặc 4) để kiểm tra trường hợp biên.'
    ],
    tips: 'Lỗi tràn số nguyên (Integer Overflow) khi nhân 2 số kiểu int 32-bit (~2·10^9) rất hay xảy ra trong cài đặt thuật toán — hãy dùng kiểu long long (64-bit) khi cần.'
  },

  'Cấu trúc dữ liệu': {
    theory: `1. Cấu trúc dữ liệu tuyến tính:
• Mảng (Array): truy cập ngẫu nhiên O(1), chèn/xóa ở giữa O(n).
• Danh sách liên kết (Linked List): chèn/xóa đầu O(1), truy cập phần tử thứ k là O(n).
• Ngăn xếp (Stack): LIFO (Last-In, First-Out — vào sau ra trước). Thao tác: push, pop, top O(1). Ứng dụng: kiểm tra ngoặc đúng, biểu thức hậu tố, DFS.
• Hàng đợi (Queue): FIFO (First-In, First-Out — vào trước ra trước). Thao tác: enqueue, dequeue O(1). Ứng dụng: BFS.

2. Cấu trúc cây & Đồ thị:
• Cây nhị phân tìm kiếm (BST): mọi nút con trái < nút gốc < mọi nút con phải. Tìm kiếm trung bình O(log n), xấu nhất (cây lệch) O(n).
• Cây cân bằng (AVL / Red-Black) & Segment Tree: truy vấn đoạn và cập nhật điểm trong O(log n).
• Bảng băm (Hash Table): tra cứu trung bình O(1), xử lý đụng độ bằng Chaining hoặc Open Addressing.`,
    studyGuide: [
      'Ghi nhớ nguyên tắc LIFO của Stack và FIFO của Queue cùng các ứng dụng tương ứng (DFS dùng Stack, BFS dùng Queue).',
      'Nắm 3 thứ tự duyệt cây nhị phân: Tiền tự (NLR), Trung tự (LNR - cho dãy tăng dần trên BST), Hậu tự (LRN).',
      'So sánh ưu nhược điểm giữa Mảng và Danh sách liên kết theo 2 thao tác: truy cập theo chỉ số vs chèn/xóa phần tử.',
      'Phân biệt Biểu diễn đồ thị bằng Ma trận kề (O(V²) bộ nhớ) và Danh sách kề (O(V + E) bộ nhớ).'
    ],
    tips: 'Trên cây BST chuẩn, phép duyệt Trung tự (In-order: Left - Node - Right) luôn trả ra các phần tử theo thứ tự tăng dần!'
  },

  'Lập trình OOP': {
    theory: `1. Bốn tính chất cốt lõi của Lập trình hướng đối tượng (OOP):
• Tính đóng gói (Encapsulation): ẩn dữ liệu nội bộ bằng private/protected, chỉ truy cập qua getter/setter công khai.
• Tính kế thừa (Inheritance): lớp con kế thừa thuộc tính và phương thức từ lớp cha (tái sử dụng mã nguồn).
• Tính đa hình (Polymorphism):
  - Đa hình tĩnh (Compile-time): Nạp chồng phương thức (Overloading — cùng tên, khác tham số).
  - Đa hình động (Runtime): Ghi đè phương thức (Overriding — lớp con cài đặt lại phương thức virtual/abstract của lớp cha).
• Tính trừu tượng (Abstraction): che giấu chi tiết cài đặt, chỉ đưa ra giao diện sử dụng thông qua Abstract Class hoặc Interface.

2. Phạm vi truy cập (Access Modifiers):
• private (chỉ trong lớp) | protected (trong lớp và lớp con) | public (mọi nơi).`,
    studyGuide: [
      'Phân biệt dứt khoát Overloading (cùng lớp, khác danh sách tham số) và Overriding (lớp con viết lại phương thức của lớp cha cùng chữ ký).',
      'So sánh Abstract Class (có thể chứa thuộc tính và phương thức đã cài đặt, đơn kế thừa) với Interface (chủ yếu khai báo hợp đồng hành vi, đa kế thừa).',
      'Hiểu rõ thứ tự gọi hàm tạo (Constructor) và hàm hủy (Destructor) khi khởi tạo đối tượng lớp con: Constructor cha chạy trước → Constructor con chạy sau.',
      'Đọc kỹ từ khóa virtual / override để xác định phương thức nào được gọi ở thời điểm chạy (Runtime).'
    ],
    tips: 'Trong đa hình động, khi biến con trỏ/tham chiếu kiểu Lớp Cha trỏ tới đối tượng Lớp Con, phương thức chỉ gọi bản ghi đè của Lớp Con nếu ở Lớp Cha phương thức đó là virtual/abstract (hoặc mặc định như Java).'
  },

  'Mạng máy tính': {
    theory: `1. Mô hình OSI (7 tầng) & TCP/IP (4 tầng):
• 7 tầng OSI (từ dưới lên): 1. Vật lý (Physical) → 2. Liên kết dữ liệu (Data Link - MAC, Switch) → 3. Mạng (Network - IP, Router) → 4. Giao vận (Transport - TCP/UDP) → 5. Phiên (Session) → 6. Trình diễn (Presentation) → 7. Ứng dụng (Application - HTTP, DNS, FTP, SMTP).

2. Giao thức Giao vận & Cổng (Port) phổ biến:
• TCP: hướng kết nối, tin cậy (bắt tay 3 bước: SYN → SYN-ACK → ACK), đảm bảo thứ tự gói tin.
• UDP: không kết nối, tốc độ nhanh, không đảm bảo tin cậy (dùng cho video call, game, DNS).
• Port chuẩn: HTTP (80), HTTPS (443), FTP (20/21), SSH (22), DNS (53), SMTP (25).

3. Địa chỉ IPv4 & Chia mạng con (Subnetting):
• IPv4 gồm 32 bit (4 octet). Số địa chỉ host khả dụng trong subnet /n là: 2^(32 - n) - 2 (trừ địa chỉ mạng và broadcast).`,
    studyGuide: [
      'Học thuộc 7 tầng OSI theo câu ghi nhớ và gắn đúng thiết bị tương ứng (Hub: tầng 1; Switch: tầng 2; Router: tầng 3).',
      'Thực hành tính Subnet Mask, Network Address (IP AND Mask) và số lượng Host từ ký hiệu CIDR (ví dụ /24 → 254 hosts, /26 → 62 hosts).',
      'Phân biệt vai trò của DNS (phân giải tên miền sang IP) và DHCP (cấp phát IP động tự động).',
      'Nhớ các số hiệu cổng (Port) chuẩn và giao thức tầng Application tương ứng.'
    ],
    tips: 'Khi tính số máy trạm (host) tối đa trong một mạng con /n, đừng quên trừ 2 địa chỉ đặc biệt (địa chỉ mạng đầu tiên và địa chỉ Broadcast cuối cùng)!'
  },

  'Cơ sở dữ liệu': {
    theory: `1. Mô hình quan hệ & Khóa (Keys):
• Khóa chính (Primary Key): xác định duy nhất mỗi bản ghi, KHÔNG được NULL và không trùng lặp.
• Khóa ngoại (Foreign Key): tham chiếu tới khóa chính của bảng khác để đảm bảo toàn vẹn tham chiếu.

2. Chuẩn hóa dữ liệu (Normalization):
• 1NF: mọi giá trị thuộc tính đều là nguyên tố (không đa trị).
• 2NF: đạt 1NF và mọi thuộc tính không khóa phụ thuộc hàm ĐẦY ĐỦ vào toàn bộ khóa chính.
• 3NF: đạt 2NF và không có phụ thuộc bắc cầu giữa các thuộc tính không khóa.
• BCNF: mọi vế trái của phụ thuộc hàm không tầm thường đều là siêu khóa.

3. Câu lệnh SQL & Giao dịch (ACID):
• Thứ tự thực thi logic SQL: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.
• ACID: Atomicity (Nguyên tử) - Consistency (Nhất quán) - Isolation (Cô lập) - Durability (Bền vững).`,
    studyGuide: [
      'Phân biệt rõ WHERE (lọc từng dòng trước khi gom nhóm) và HAVING (lọc kết quả sau khi đã GROUP BY).',
      'Nắm vững sự khác biệt giữa INNER JOIN (chỉ lấy phần giao), LEFT JOIN (lấy toàn bộ bảng trái) và FULL OUTER JOIN.',
      'Để xác định dạng chuẩn (1NF, 2NF, 3NF), tìm tất cả các phụ thuộc hàm và kiểm tra xem có phụ thuộc bộ phận hoặc phụ thuộc bắc cầu hay không.',
      'Hiểu 4 tính chất ACID của Transaction, đặc biệt là ROLLBACK khi xảy ra lỗi giữa chừng.'
    ],
    tips: 'Không được sử dụng hàm tổng hợp (COUNT, SUM, AVG, MAX) trực tiếp trong mệnh đề WHERE — phải đặt trong HAVING sau GROUP BY!'
  },

  // ================= NGỮ VĂN =================
  'Đọc hiểu văn bản': {
    theory: `1. 6 Phong cách ngôn ngữ:
• Sinh hoạt (giao tiếp hằng ngày) | Nghệ thuật (văn chương, giàu hình ảnh) | Báo chí (thời sự, tin tức) | Chính luận (bàn luận tư tưởng, quan điểm chính trị - xã hội) | Khoa học (chính xác, thuật ngữ) | Hành chính (công văn, luật).

2. Các phương thức biểu đạt (PTBĐ):
• Tự sự (kể diễn biến sự việc) | Miêu tả (tái hiện đặc điểm) | Biểu cảm (bộc lộ cảm xúc) | Thuyết minh (giới thiệu tri thức khách quan) | Nghị luận (trình bày quan điểm, lý lẽ, dẫn chứng) | Hành chính - công vụ.

3. Các thao tác lập luận:
• Giải thích | Phân tích | Chứng minh | So sánh | Bác bỏ (phản bác ý kiến sai) | Bình luận.`,
    studyGuide: [
      'Đọc kỹ câu hỏi trước khi đọc văn bản để xác định ngay dạng câu hỏi: nhận biết (tìm trực tiếp trong văn bản) hay thông hiểu/vận dụng.',
      'Khi xác định PTBĐ chính, chọn DUY NHẤT 1 phương thức chủ đạo bao trùm toàn văn bản.',
      'Với câu hỏi "Nêu tác dụng của..." hoặc "Anh/chị hiểu như thế nào...", trả lời đủ 2 ý: giải thích nội dung từ ngữ/hình ảnh và rút ra thông điệp/ý nghĩa.',
      'Trả lời ngắn gọn, tách ý rõ ràng, bám sát ngữ liệu, tránh suy diễn xa rời văn bản.'
    ],
    tips: 'Đừng nhầm giữa "Phương thức biểu đạt" (Nghị luận, Biểu cảm, Tự sự...) với "Phong cách ngôn ngữ" (Chính luận, Nghệ thuật, Báo chí...) và "Thao tác lập luận" (Phân tích, Bác bỏ...).'
  },

  'Biện pháp tu từ': {
    theory: `1. Các biện pháp tu từ từ vựng thường gặp:
• So sánh: đối chiếu sự vật này với sự vật khác có nét tương đồng (từ ngữ: như, tựa, là...).
• Ẩn dụ: gọi tên sự vật A bằng tên sự vật B có nét tương đồng (ẩn dụ hình thức, cách thức, phẩm chất, chuyển đổi cảm giác).
• Hoán dụ: gọi tên sự vật A bằng tên sự vật B có quan hệ GẦN GŨI (bộ phận - toàn thể, vật chứa - vật bị chứa, dấu hiệu - sự vật).
• Nhân hóa: gán hành động, tính cách, cảm xúc của con người cho vật vô tri.
• Điệp ngữ / Điệp cấu trúc: lặp lại từ ngữ hoặc kiểu câu để nhấn mạnh ý và tạo nhịp điệu.
• Nói quá (Phóng đại) | Nói giảm nói tránh | Liệt kê | Tương phản / Đối lập | Chơi chữ.

2. Công thức phân tích tác dụng (3 bước chuẩn):
• Bước 1: Gọi tên chính xác biện pháp tu từ + chỉ ra từ ngữ/hình ảnh biểu hiện.
• Bước 2: Tác dụng nghệ thuật (tạo nhịp điệu, tăng tính gợi hình, gợi cảm, sinh động...).
• Bước 3: Tác dụng nội dung (nhấn mạnh điều gì, thể hiện tình cảm/thái độ gì của tác giả).`,
    studyGuide: [
      'Phân biệt dứt khoát Ẩn dụ (dựa trên sự TƯƠNG ĐỒNG giữa 2 đối tượng khác loại) với Hoán dụ (dựa trên sự GẦN GŨI, đi liền nhau).',
      'Khi trình bày bài thi, luôn trích dẫn cụ thể từ ngữ chứa biện pháp tu từ trong dấu ngoặc kép.',
      'Trình bày đủ cả giá trị biểu đạt (nội dung) lẫn giá trị biểu cảm (cảm xúc, thái độ tác giả).',
      'Chú ý nhận diện Ẩn dụ chuyển đổi cảm giác (dùng giác quan này miêu tả cảm nhận của giác quan khác, ví dụ: "nắng giòn tan", "tiếng rơi rất mỏng").'
    ],
    tips: 'Lỗi mất điểm hay gặp nhất: chỉ nêu được tên biện pháp tu từ và nói chung chung "làm câu văn hay hơn" mà quên chỉ rõ nội dung cụ thể được nhấn mạnh là gì.'
  },

  'Văn học hiện đại': {
    theory: `1. Các giai đoạn & Khuynh hướng văn học Việt Nam hiện đại:
• 1930 – 1945: Phân hóa rõ 2 bộ phận: Lãng mạn (Tự Lực Văn Đoàn, Thơ Mới: Xuân Diệu, Huy Cận, Hàn Mặc Tử...) và Hiện thực phê phán (Ngô Tất Tố, Nam Cao, Vũ Trọng Phụng, Nguyễn Công Hoan).
• 1945 – 1975: Khuynh hướng sử thi và cảm hứng lãng mạn cách mạng (Tố Hữu, Quang Dũng, Nguyễn Khoa Điềm, Nguyễn Trung Thành, Kim Lân, Tô Hoài).
• Sau 1975 (đặc biệt từ Đổi mới 1986): Chuyển từ cảm hứng sử thi sang thế sự, đời tư, khám phá chiều sâu nhân bản (Nguyễn Minh Châu, Lưu Quang Vũ, Bảo Ninh).

2. Phương pháp tiếp cận tác phẩm:
• Thơ trữ tình: bám sát mạch cảm xúc, hình ảnh biểu tượng, giọng điệu, kết cấu.
• Truyện ngắn/Kịch: phân tích tình huống truyện (tạo bước ngoặt tâm lý/số phận), diễn biến tâm lý nhân vật và chi tiết nghệ thuật đắt giá.`,
    studyGuide: [
      'Nắm chắc hoàn cảnh sáng tác và xuất xứ từng tác phẩm trọng tâm vì đây là chìa khóa giải mã tư tưởng.',
      'Với truyện ngắn, xác định rõ "tình huống truyện" và "chi tiết nghệ thuật tiêu biểu" (ví dụ: bát cháo hành trong Chí Phèo, bức ảnh nghệ thuật trong Chiếc thuyền ngoài xa).',
      'Với thơ, ghi nhớ các câu thơ then chốt để làm dẫn chứng chính xác khi lập luận.',
      'Liên hệ, so sánh các tác phẩm cùng đề tài (ví dụ: hình tượng người lính trong Tây Tiến và Đồng chí).'
    ],
    tips: 'Không nhầm lẫn phong cách sáng tác: Quang Dũng lãng mạn, hào hoa bi tráng; Tố Hữu đậm chất trữ tình chính trị; Nam Cao sắc lạnh triết lý về nhân cách.'
  },

  'Nghị luận xã hội': {
    theory: `1. Hai dạng bài Nghị luận xã hội chuẩn:
• Nghị luận về một tư tưởng, đạo lý (ý chí, lòng biết ơn, sự tử tế, bản lĩnh...).
• Nghị luận về một hiện tượng đời sống (bạo lực mạng, lối sống xanh, trí tuệ nhân tạo, áp lực đồng trang lứa...).

2. Cấu trúc lập luận chặt chẽ (Đoạn/Bài văn):
• Mở vấn đề: Dẫn dắt ngắn gọn và nêu trực diện vấn đề cần bàn luận.
• Giải thích: Cắt nghĩa từ khóa / khái niệm cốt lõi.
• Phân tích & Bàn luận:
  - Với tư tưởng đạo lý: Trả lời "Tại sao cần thiết?" (ý nghĩa với cá nhân & xã hội) + Dẫn chứng thực tế tiêu biểu.
  - Với hiện tượng đời sống: Thực trạng → Nguyên nhân (chủ quan/khách quan) → Hậu quả/Tác động → Giải pháp.
• Phản đề (Bàn luận mở rộng): Phê phán mặt trái/biểu hiện lệch lạc hoặc nhìn nhận đa chiều.
• Bài học nhận thức & hành động bản thân.`,
    studyGuide: [
      'Chuẩn bị sẵn 5-7 dẫn chứng thực tế tiêu biểu, xác thực, mang tính thời sự (không dùng dẫn chứng hư cấu trong văn học cho NLXH).',
      'Lập dàn ý 4 ý chính trong 3 phút trước khi viết để tránh lan man hoặc lặp ý.',
      'Luôn có phần "Bàn luận mở rộng / Phản đề" để bài viết đạt chiều sâu tư duy phản biện.',
      'Kết bài bằng hành động cụ thể, thiết thực của tuổi trẻ thay vì khẩu hiệu sáo rỗng.'
    ],
    tips: 'Tránh kể lể dẫn chứng quá dài làm mất cân đối bài viết; chỉ cần nêu tên sự kiện/nhân vật và chỉ rõ dẫn chứng đó chứng minh cho luận điểm nào.'
  },

  'Tiếng Việt & Ngữ pháp': {
    theory: `1. Câu & Thành phần câu:
• Thành phần chính: Chủ ngữ (CN) và Vị ngữ (VN).
• Thành phần biệt lập: Tình thái (chắc chắn, có lẽ), Cảm thán (ôi, chao ôi), Gọi - đáp (này, thưa), Phụ chú (nằm giữa dấu ngoặc đơn hoặc gạch ngang).
• Câu ghép: có từ 2 cụm C-V trở lên không bao chứa nhau (quan hệ nguyên nhân - kết quả, tương phản, điều kiện - giả thiết, tăng tiến...).

2. Phép liên kết câu & đoạn văn:
• Phép lặp (lặp từ ngữ) | Phép thế (dùng đại từ, từ đồng nghĩa) | Phép nối (quan hệ từ: tuy nhiên, vì vậy, hơn nữa...) | Phép liên tưởng (từ cùng trường nghĩa).

3. Các lỗi dùng từ & đặt câu cần tránh:
• Lỗi lặp từ, sai nghĩa từ Hán-Việt, thiếu chủ ngữ/vị ngữ (câu què), sai logic ngữ nghĩa, nhầm lẫn giữa câu bị động và câu có trạng ngữ đứng đầu.`,
    studyGuide: [
      'Tìm thành phần biệt lập nhanh bằng cách thử lược bỏ khỏi câu: nếu cấu trúc ngữ pháp nòng cốt C-V của câu không đổi thì đó là thành phần biệt lập hoặc trạng ngữ.',
      'Phân biệt câu đơn mở rộng thành phần (chỉ 1 cụm C-V chính, cụm C-V phụ nằm trong định ngữ/bổ ngữ) với câu ghép (các cụm C-V đẳng lập hoặc chính-phụ ngang hàng).',
      'Khi xác định phép liên kết, chỉ rõ từ ngữ thực hiện liên kết ở câu sau gắn với từ ngữ nào ở câu trước.',
      'Đọc kỹ nghĩa gốc các từ Hán-Việt dễ nhầm (ví dụ: yếu điểm vs điểm yếu, cứu cánh vs mục đích, bàng quan vs bàng hoàng).'
    ],
    tips: 'Nhiều thí sinh nhầm Trạng ngữ đứng đầu câu (có cụm giới từ "Qua...", "Bằng...", "Với...") làm mất Chủ ngữ ở phía sau, tạo thành câu thiếu chủ ngữ!'
  },

  // ================= TIẾNG ANH =================
  'Grammar & Tenses': {
    theory: `1. Thì (Tenses) & Sự hòa hợp:
• Hiện tại hoàn thành: S + have/has + V3/ed (since + mốc thời gian, for + khoảng thời gian).
• Quá khứ hoàn thành: S + had + V3/ed (diễn tả hành động xảy ra TRƯỚC một hành động quá khứ khác).
• Tương lai hoàn thành: S + will have + V3/ed (by + thời điểm tương lai).

2. Câu điều kiện (Conditionals) & Đảo ngữ:
• Loại 1 (Có thể xảy ra): If + S + V(s/es), S + will + V  |  Đảo: Should + S + V...
• Loại 2 (Trái hiện tại): If + S + V2/ed (were), S + would + V  |  Đảo: Were + S + (to V)...
• Loại 3 (Trái quá khứ): If + S + had + V3/ed, S + would have + V3/ed  |  Đảo: Had + S + V3/ed...

3. Câu bị động & Đảo ngữ phủ định:
• Bị động: be + V3/ed (chia "be" theo đúng thì của câu chủ động).
• Đảo ngữ với từ phủ định đứng đầu (Never, Seldom, Rarely, Not only, No sooner... than, Hardly... when):
  Từ phủ định + Trợ động từ + S + V (ví dụ: No sooner had he arrived than it rained).`,
    studyGuide: [
      'Luôn gạch chân dấu hiệu thời gian (by the time, since, at this time yesterday...) trước khi chọn thì.',
      'Với câu đảo ngữ, nhớ quy tắc cốt lõi: Trợ động từ (do/did/have/had/modal) phải đảo lên TRƯỚC Chủ ngữ.',
      'Kiểm tra xem danh từ đứng trước là chủ thể thực hiện hành động (Chủ động) hay đối tượng chịu tác động (Bị động).',
      'Nắm chắc cấu trúc câu điều kiện hỗn hợp (Mixed Conditional: Loại 3 ở mệnh đề If + Loại 2 ở mệnh đề chính).'
    ],
    tips: 'Chú ý bẫy hòa hợp Chủ - Vị: "The number of + N số nhiều + V số ít", nhưng "A number of + N số nhiều + V số nhiều"!'
  },

  'Phrasal Verbs & Idioms': {
    theory: `1. Cụm động từ (Phrasal Verbs) tần suất cao trong đề thi:
• Call off = cancel (hủy bỏ)  |  Put off = postpone (trì hoãn)
• Look up to = respect (kính trọng)  |  Look down on = despise (coi thường)
• Turn down = refuse / reduce (từ chối / vặn nhỏ)  |  Turn up = appear (xuất hiện)
• Come across = find by chance (tình cờ gặp)  |  Run out of = exhaust (hết, cạn kiệt)
• Make up for = compensate for (bù đắp)  |  Put up with = tolerate (chịu đựng)
• Carry out = conduct (tiến hành)  |  Take over = gain control (tiếp quản).

2. Thành ngữ (Idioms) & Collocations trọng tâm:
• Break a leg (chúc may mắn) | Once in a blue moon (rất hiếm khi)
• Cost an arm and a leg (rất đắt đỏ) | Hit the nail on the head (nói trúng trọng tâm)
• Under the weather (không khỏe) | Bite the bullet (cắn răng chịu đựng)
• Collocations hay bẫy: make a decision / mistake / effort; do research / harm / good; pay attention to; take advantage of.`,
    studyGuide: [
      'Học cụm động từ theo nhóm động từ gốc (nhóm Put, Take, Turn, Look, Come, Get) kèm 1 ví dụ ngắn tự đặt.',
      'Đọc kỹ ngữ cảnh trước và sau chỗ trống để đoán nghĩa tích cực/tiêu cực trước khi chọn Phrasal Verb.',
      'Phân biệt các cụm dễ nhầm lẫn: look after (chăm sóc) vs look for (tìm kiếm) vs look forward to + V-ing (mong đợi).',
      'Ghi chú lại bảng Collocation cố định giữa make / do / take / have / pay.'
    ],
    tips: 'Đừng dịch từng từ riêng lẻ của Idiom theo nghĩa đen (ví dụ "under the weather" nghĩa là bị ốm/không khỏe, không liên quan đến thời tiết).'
  },

  'Reading Comprehension': {
    theory: `1. Các dạng câu hỏi đọc hiểu chuẩn & Chiến lược xử lý:
• Main Idea / Title (Ý chính): đọc kỹ đoạn mở đầu, câu chủ đề đầu mỗi đoạn và đoạn kết — tránh chọn đáp án quá hẹp (chỉ nói 1 đoạn) hoặc quá rộng (suy diễn ngoài bài).
• Specific Detail (Thông tin chi tiết): xác định từ khóa (Keyword) → scan tìm đoạn chứa keyword → đối chiếu Paraphrase (câu đồng nghĩa).
• Vocabulary in Context (Từ vựng theo ngữ cảnh): thay 4 đáp án vào câu gốc trong bài để kiểm tra sự hợp lý về ngữ nghĩa và logic.
• Reference (Quy chiếu: it, they, which, those...): đọc lại 1-2 câu ngay phía trước đại từ đó để tìm danh từ số ít/số nhiều tương ứng.
• Inference (Suy luận) & NOT / EXCEPT: kiểm tra từng phương án đối chiếu trực tiếp với văn bản để loại trừ.`,
    studyGuide: [
      'Không đọc dịch từng chữ toàn bài ngay từ đầu; hãy đọc câu hỏi trước để khoanh vùng từ khóa cần tìm.',
      'Làm câu hỏi chi tiết và từ vựng trước, để câu hỏi Main Idea (Ý chính) làm sau cùng khi đã hiểu toàn cảnh bài đọc.',
      'Cẩn thận với đáp án bẫy lặp nguyên văn từ khóa trong bài nhưng sai logic phủ định hoặc sai đối tượng.',
      'Với câu hỏi Reference, kiểm tra tính hòa hợp số ít/số nhiều của đại từ quy chiếu (it/this vs they/these/those).'
    ],
    tips: 'Trong câu hỏi Inference (It can be inferred from the passage...), đáp án đúng là điều suy ra hợp lý 100% từ dữ kiện trong bài, KHÔNG phải kiến thức cá nhân của bạn ở ngoài bài.'
  },

  'Error Identification': {
    theory: `1. 5 Nhóm lỗi sai kinh điển trong đề thi Tiếng Anh:
• Lỗi Hòa hợp Chủ ngữ - Động từ (Subject-Verb Agreement): chủ ngữ đi kèm cụm giới từ (S1 + with/as well as/together with + S2 → chia động từ theo S1).
• Lỗi Thời thì & Thức giả định (Tense inconsistency): lệch thì giữa các mệnh đề trong cùng câu hoặc đoạn văn kể lại.
• Lỗi Quy chiếu Đại từ & Tính từ sở hữu (Pronoun agreement): dùng sai it/they hoặc its/their không khớp với danh từ đứng trước.
• Lỗi Cấu trúc song song (Parallelism): các thành phần nối bởi and, or, but, not only... but also phải cùng dạng từ loại (V-ing & V-ing, Adj & Adj, to V & to V).
• Lỗi Từ dễ gây nhầm lẫn (Confusing words):
  - economic (kinh tế) vs economical (tiết kiệm)
  - considerable (đáng kể) vs considerate (chu đáo)
  - industrial (thuộc công nghiệp) vs industrious (chăm chỉ)
  - continual (liên tiếp ngắt quãng) vs continuous (liên tục không ngừng).`,
    studyGuide: [
      'Quét nhanh câu theo 4 bước kiểm tra: (1) Thì động từ → (2) Hòa hợp Chủ-Vị → (3) Cấu trúc song song → (4) Đại từ & Từ dễ nhầm.',
      'Khi thấy liên từ đẳng lập (and, or, but), kiểm tra ngay hai vế có đồng dạng ngữ pháp hay không.',
      'Kiểm tra xem phần gạch chân là đại từ số ít (it/its) hay số nhiều (they/their) dựa vào danh từ gốc thay thế.',
      'Ghi nhớ nhóm cặp tính từ gần âm dễ nhầm nghĩa (imaginable/imaginative/imaginary, successful/successive).'
    ],
    tips: 'Mẹo nhanh: 70% câu tìm lỗi sai rơi vào động từ (sai thì hoặc sai số ít/nhiều), đại từ quy chiếu (its/their), cấu trúc song song và cặp từ dễ nhầm nghĩa!'
  },

  'Advanced Vocabulary': {
    theory: `1. Cấu tạo từ (Word Formation) & Ngữ cảnh học thuật:
• Vị trí từ loại:
  - Danh từ (N): sau a/an/the, tính từ, sở hữu cách, giới từ.
  - Tính từ (Adj): trước danh từ, sau động từ liên kết (be, seem, become, look, feel, remain).
  - Trạng từ (Adv): bổ nghĩa cho động từ thường, tính từ, trạng từ khác hoặc đứng đầu câu.
• Tiền tố phủ định thường gặp: un-, in-, im- (trước p/m), ir- (trước r), il- (trước l), dis-, non-.

2. Nhóm từ vựng học thuật C1-C2 hay xuất hiện:
• Mitigate / Alleviate (làm giảm nhẹ) | Deteriorate / Exacerbate (làm trầm trọng thêm).
• Ubiquitous (phổ biến khắp nơi) | Ephemeral (ngắn ngủi) | Meticulous (tỉ mỉ).
• Mandatory / Compulsory (bắt buộc) | Ambiguous (mơ hồ) | Inevitable (không thể tránh khỏi).`,
    studyGuide: [
      'Bước 1: Xác định từ loại cần điền vào chỗ trống (Danh, Động, Tính hay Trạng từ) dựa vào cấu trúc câu.',
      'Bước 2: Xét sắc thái nghĩa (tích cực hay tiêu cực) và sự kết hợp từ (Collocation) với giới từ đi kèm.',
      'Bước 3: Học từ vựng theo gia đình từ (Word Family: e.g. vary - variety - various - variable - invariably).',
      'Ôn tập theo chủ đề học thuật lớn: Môi trường, Công nghệ AI, Giáo dục, Đô thị hóa và Sức khỏe.'
    ],
    tips: 'Đừng chỉ học nghĩa tiếng Việt đơn lẻ của từ — luôn học kèm giới từ đi chung và ví dụ ngữ cảnh (ví dụ: detrimental TO, immune TO, susceptible TO).'
  }
};

export function findTopicKnowledge(subjectName: string, topicName: string): TopicKnowledge | null {
  if (TOPIC_KNOWLEDGE_BASE[topicName]) {
    return TOPIC_KNOWLEDGE_BASE[topicName];
  }

  const normalized = topicName.toLowerCase().trim();
  for (const [key, val] of Object.entries(TOPIC_KNOWLEDGE_BASE)) {
    if (key.toLowerCase() === normalized || normalized.includes(key.toLowerCase()) || key.toLowerCase().includes(normalized)) {
      return val;
    }
  }

  return null;
}

export function getSubjectTopicsList(subjectName: string): string[] {
  const s = subjectName.toLowerCase();
  if (s.includes('toán')) return ['Đại số', 'Hàm số', 'Đạo hàm', 'Nguyên hàm', 'Xác suất'];
  if (s.includes('lý')) return ['Dao động cơ', 'Sóng cơ', 'Điện xoay chiều', 'Sóng ánh sáng', 'Vật lý hạt nhân'];
  if (s.includes('hóa')) return ['Este - Lipit', 'Cacbohiđrat', 'Amin & Peptit', 'Polime', 'Kim loại & Điện ly'];
  if (s.includes('tin')) return ['Thuật toán', 'Cấu trúc dữ liệu', 'Lập trình OOP', 'Mạng máy tính', 'Cơ sở dữ liệu'];
  if (s.includes('văn')) return ['Đọc hiểu văn bản', 'Biện pháp tu từ', 'Văn học hiện đại', 'Nghị luận xã hội', 'Tiếng Việt & Ngữ pháp'];
  if (s.includes('anh')) return ['Grammar & Tenses', 'Phrasal Verbs & Idioms', 'Reading Comprehension', 'Error Identification', 'Advanced Vocabulary'];
  return [];
}
