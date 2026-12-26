window.MATRIX_SLOTS = [
  { id: 1, code: "LO.1.1 • C1.2", title: "Ô 1 (STT 1): Ch.1 – Mở đầu & Tính chất lưu chất", doc: "chuong/01-mo-dau-tinh-chat-luu-chat.md" },
  { id: 2, code: "LO.1.2 • C2.2.1/2", title: "Ô 2 (STT 2): Ch.2 – Tĩnh học lưu chất", doc: "chuong/02-tinh-hoc-luu-chat.md" },
  { id: 3, code: "LO.1.3 • C3.2.1/2", title: "Ô 3 (STT 4): Ch.3 – Động học & PT Liên tục", doc: "chuong/03-dong-hoc-va-phuong-trinh-lien-tuc.md" },
  { id: 4, code: "LO.1.3 • C4.2.1", title: "Ô 4 (STT 5): Ch.4 – PT Euler & Bernoulli", doc: "chuong/04-dong-luc-hoc-bernoulli-dong-luong.md" },
  { id: 5, code: "LO.1.3 • C4.2.2", title: "Ô 5 (STT 7): Ch.4 – PT Biến thiên động lượng", doc: "chuong/04-dong-luc-hoc-bernoulli-dong-luong.md" },
  { id: 6, code: "LO.2.1 • C5.2.1", title: "Ô 6 (STT 9): Ch.5 – Tổn thất & Đồ thị Moody", doc: "chuong/05-duong-ong-ton-that-va-thuy-luc.md" },
  { id: 7, code: "LO.2.1 • C5.2.2", title: "Ô 7 (STT 10): Ch.5 – Thủy lực đường ống có áp", doc: "chuong/05-duong-ong-ton-that-va-thuy-luc.md" },
  { id: 8, code: "LO.2.1 • C6.2", title: "Ô 8 (STT 13): Ch.6 – Dòng đều trong kênh hở", doc: "chuong/06-dong-chay-deu-trong-kenh-ho.md" },
  { id: 9, code: "LO.2.2 • C7.2", title: "Ô 9 (STT 15): Ch.7 – Chuyển động phẳng có thế", doc: "chuong/07-chuyen-dong-phang-co-the.md" },
  { id: 10, code: "LO.2.2 • C8.2", title: "Ô 10 (STT 17): Ch.8 – Lớp biên, Lực cản & Lực nâng", doc: "chuong/08-lop-bien-luc-can-va-luc-nang.md" }
];

window.QUIZ_BANK = [
  // ==================== ĐỀ THI THẬT CHK 251 (10 CÂU) ====================
  {
    id: "251-1",
    exam: "251",
    sourceLabel: "Đề CHK 251 – Câu 1",
    slotId: 1,
    cdr: "LO.1.1 • C1.2",
    stem: "Hiện tượng mao dẫn xảy ra khi một ống thủy tinh có đường kính $d$ nhỏ, hai đầu hở, nhúng vào chất lỏng. Chọn câu đúng nhất trong các câu sau đây:",
    options: [
      "Nếu chất lỏng là nước, mặt nước trong ống sẽ dâng lên, và có bề mặt lõm.",
      "Nếu chất lỏng là thủy ngân, mặt thủy ngân trong ống sẽ dâng lên, và có bề mặt lồi.",
      "Khi đường kính ống càng nhỏ thì độ dâng cao của mặt nước trong ống càng giảm.",
      "Cả 3 câu trên đều đúng."
    ],
    answer: 0,
    explain: "Nước dính ướt thủy tinh ($\\theta < 90^\\circ$) nên dâng lên và mặt khum lõm (A đúng). Thủy ngân không dính ướt nên mặt lồi nhưng phải hạ xuống (B sai). Theo $h = \\frac{4\\sigma\\cos\\theta}{\\gamma d}$, $d$ càng nhỏ thì $h$ càng tăng (C sai)."
  },
  {
    id: "251-2",
    exam: "251",
    sourceLabel: "Đề CHK 251 – Câu 2",
    slotId: 2,
    cdr: "LO.1.2 • C2.2.2",
    stem: "Cho diện tích cong $S$ với $S_x, S_y$ và $S_z$ là các diện tích hình chiếu của $S$ trên các mặt phẳng tọa độ tương ứng trong đó trục $z$ thẳng đứng lên trời. Thành phần áp lực thủy tĩnh trên phương $x$ ($P_x$) được tính bằng:",
    options: [
      "Áp lực thủy tĩnh trên diện tích hình chiếu $S_y$.",
      "Trọng lượng của chất lỏng nằm bên trên diện tích cong.",
      "Áp lực thủy tĩnh trên diện tích hình chiếu $S_x$.",
      "Cả 3 câu đều sai."
    ],
    answer: 2,
    explain: "Thành phần áp lực ngang theo phương $x$ bằng áp lực thủy tĩnh tác dụng lên hình chiếu phẳng thẳng đứng vuông góc với trục $x$, tức $P_x = \\gamma h_{Cx} S_x$ (C đúng; B là thành phần thẳng đứng $P_z$)."
  },
  {
    id: "251-3",
    exam: "251",
    sourceLabel: "Đề CHK 251 – Câu 3",
    slotId: 3,
    cdr: "LO.1.3 • C3.2.1/2",
    stem: "Một chuyển động với vận tốc được mô tả như sau: $\\vec{u} = 3(x^2 - y^2)\\vec{i} - 6xy\\vec{j}$, trong đó $\\vec{i}, \\vec{j}$ là các vectơ đơn vị trên các phương $x$ và $y$. Hãy chọn câu đúng:",
    options: [
      "Đây là chuyển động của lưu chất nén được.",
      "Đây là chuyển động của lưu chất, mô tả theo phương pháp Lagrange.",
      "Đây là chuyển động của lưu chất, 2 chiều, không ổn định, không nén được.",
      "Cả 3 đều sai."
    ],
    answer: 3,
    explain: "Kiểm tra: (1) Cho $\\vec{u}(x,y)$ là mô tả Euler (B sai); (2) Không chứa biến thời gian $t$ nên là chuyển động ổn định (C sai chữ 'không ổn định'); (3) $\\frac{\\partial u_x}{\\partial x} + \\frac{\\partial u_y}{\\partial y} = 6x - 6x = 0$ thỏa mãn lưu chất không nén được (A sai). Vậy cả 3 đều sai (D)."
  },
  {
    id: "251-4",
    exam: "251",
    sourceLabel: "Đề CHK 251 – Câu 4",
    slotId: 4,
    cdr: "LO.1.3 • C4.2.1",
    stem: "Một người đạp xe chuyển động đều với vận tốc $V_0$ trong không khí tĩnh. Để áp dụng phương trình Bernoulli hợp lý, ta chọn:",
    options: [
      "Hệ quy chiếu gắn với mặt đất, vì không khí đứng yên và dòng khí quanh người chuyển động là không ổn định.",
      "Hệ quy chiếu gắn với người đạp xe, vì trong hệ này không khí được xem như chuyển động đều và ổn định quanh người.",
      "Hệ quy chiếu gắn với không khí, vì phương trình Bernoulli áp dụng với lưu chất tĩnh.",
      "Hệ quy chiếu gắn với cả không khí và người, vì khi đó tốc độ tương đối giữa hai vật là bằng $0$."
    ],
    answer: 1,
    explain: "Phương trình Bernoulli yêu cầu dòng chảy ổn định. Gắn hệ quy chiếu quán tính vào người đạp xe (chuyển động thẳng đều $V_0$) giúp người đứng yên và dòng không khí chảy ổn định qua người với vận tốc tới $V_0$ (B đúng)."
  },
  {
    id: "251-5",
    exam: "251",
    sourceLabel: "Đề CHK 251 – Câu 5",
    slotId: 5,
    cdr: "LO.1.3 • C4.2.2",
    stem: "Phương trình động lượng $\\sum \\vec{F} = \\rho Q(\\alpha_{02}\\vec{V}_2 - \\alpha_{01}\\vec{V}_1)$, trong đó $\\rho Q(\\alpha_{01}\\vec{V}_1)$ là:",
    options: [
      "Tổng các ngoại lực gồm lực khối và lực mặt tác dụng lên khối lưu chất.",
      "Tổng các lực khối tác dụng lên khối lưu chất.",
      "Động lượng của dòng lưu chất đi vào thể tích kiểm soát trong một đơn vị thời gian.",
      "Tổng các ngoại lực gồm lực khối và lực mặt tác dụng lên một đơn vị khối lượng lưu chất."
    ],
    answer: 2,
    explain: "$\\rho Q$ là khối lượng lưu chất đi vào thể tích kiểm soát trong một đơn vị thời gian ($\\text{kg/s}$), nhân với $\\alpha_{01}\\vec{V}_1$ chính là động lượng của dòng lưu chất đi vào thể tích kiểm soát trong một đơn vị thời gian (C đúng; A là ý nghĩa của vế trái $\\sum\\vec{F}$)."
  },
  {
    id: "251-6",
    exam: "251",
    sourceLabel: "Đề CHK 251 – Câu 6",
    slotId: 6,
    cdr: "LO.2.1 • C5.2.1",
    stem: "Lưu chất chuyển động trong một đường ống ở chế độ chảy rối thành nhám thủy lực. Gọi $\\lambda$ là hệ số ma sát đường ống, $Re$ là số Reynolds của dòng chảy trong ống, $\\Delta/D$ là độ nhám tương đối của thành ống, ta có:",
    options: [
      "Khi $Re$ giảm thì $\\lambda$ giảm.",
      "$\\lambda$ không phụ thuộc vào $\\Delta/D$.",
      "Khi $\\Delta/D$ tăng thì $\\lambda$ giảm.",
      "Khi $\\Delta/D$ tăng thì $\\lambda$ tăng."
    ],
    answer: 3,
    explain: "Ở khu chảy rối thành nhám hoàn toàn (khu sức cản bình phương trên đồ thị Moody), các đường cong nằm ngang: $\\lambda$ không phụ thuộc vào $Re$ mà chỉ phụ thuộc vào $\\Delta/D$, khi $\\Delta/D$ tăng thì $\\lambda$ tăng (D đúng)."
  },
  {
    id: "251-7",
    exam: "251",
    sourceLabel: "Đề CHK 251 – Câu 7",
    slotId: 6,
    cdr: "LO.2.1 • C5.2.1",
    stem: "Chọn phát biểu đúng về dòng chảy trong ống tròn thẳng, đều:",
    options: [
      "Nếu dòng chảy trong ống là dòng chảy rối, vận tốc trung bình bằng $0,5$ lần vận tốc tại tâm ống.",
      "Tỉ số giữa vận tốc trung bình và vận tốc lớn nhất trong ống của dòng chảy tầng nhỏ hơn của dòng chảy rối.",
      "Vận tốc của lưu chất tại thành ống lớn hơn $0$ nếu dòng chảy là dòng chảy tầng.",
      "Tất cả các đáp án đều đúng."
    ],
    answer: 1,
    explain: "Chảy tầng (parabol) có $V/u_{\\max} = 0,5$, còn chảy rối (logarit đầy đặn hơn) có $V/u_{\\max} \\approx 0,80\\text{–}0,85 > 0,5$ nên tỉ số này của chảy tầng nhỏ hơn chảy rối (B đúng, A sai). Tại thành ống vận tốc mọi lưu chất thực đều bằng $0$ do điều kiện không trượt (C sai)."
  },
  {
    id: "251-8",
    exam: "251",
    sourceLabel: "Đề CHK 251 – Câu 8",
    slotId: 8,
    cdr: "LO.2.1 • C6.2",
    stem: "Đối với kênh hình thang lợi nhất về mặt thủy lực, mối quan hệ giữa bán kính thủy lực $R$ và độ sâu dòng đều $h$ được xác định như thế nào?",
    options: [
      "$R = h$",
      "$R = \\dfrac{2h}{3}$",
      "$R = \\dfrac{h}{3}$",
      "$R = \\dfrac{h}{2}$"
    ],
    answer: 3,
    explain: "Với mọi kênh hình thang (và chữ nhật, nửa hình tròn) có mặt cắt lợi nhất về mặt thủy lực, bán kính thủy lực luôn bằng một nửa độ sâu dòng đều: $R_{\\ln} = \\dfrac{h}{2}$ (D đúng)."
  },
  {
    id: "251-9",
    exam: "251",
    sourceLabel: "Đề CHK 251 – Câu 9",
    slotId: 9,
    cdr: "LO.2.2 • C7.2",
    stem: "Xét một thế lưu là tổng của dòng đều có vận tốc $U > 0$ theo trục $+x$ và nguồn điểm cường độ $q > 0$ đặt tại gốc tọa độ $O$. Gọi tọa độ điểm dừng là $(x_s, y_s)$. Giữ $q$ không đổi và giảm $U$ (hướng và hệ trục giữ nguyên). Nhận định nào đúng về sự dịch chuyển của điểm dừng?",
    options: [
      "Vị trí $x_s$ không đổi.",
      "Vị trí $x_s$ phụ thuộc góc $\\theta$ nên không kết luận được.",
      "$x_s$ tiến về phía nguồn.",
      "$x_s$ dịch ra xa nguồn."
    ],
    answer: 3,
    explain: "Điểm dừng nằm trên tia $-Ox$ có tọa độ $x_s = -\\dfrac{q}{2\\pi U}$ (khoảng cách tới nguồn $r_s = \\dfrac{q}{2\\pi U}$). Khi giữ $q$ không đổi và giảm $U$, khoảng cách $r_s$ tăng lên nên điểm dừng $x_s$ dịch ra xa nguồn (D đúng)."
  },
  {
    id: "251-10",
    exam: "251",
    sourceLabel: "Đề CHK 251 – Câu 10",
    slotId: 10,
    cdr: "LO.2.2 • C8.2",
    stem: "Xét một cánh máy bay đang tạo lực nâng hướng lên:",
    options: [
      "Vận tốc khí ở mặt dưới cánh nhỏ hơn ở mặt trên, áp suất khí ở mặt dưới cánh lớn hơn ở mặt trên.",
      "Vận tốc khí ở mặt dưới cánh lớn hơn ở mặt trên, áp suất khí ở mặt dưới cánh lớn hơn ở mặt trên.",
      "Vận tốc khí ở mặt dưới cánh nhỏ hơn ở mặt trên, áp suất khí ở mặt dưới cánh nhỏ hơn ở mặt trên.",
      "Cả ba câu trên đều sai."
    ],
    answer: 0,
    explain: "Dòng khí qua mặt trên cánh có vận tốc lớn hơn mặt dưới ($v_{\\text{dưới}} < v_{\\text{trên}}$). Theo định luật Bernoulli, nơi vận tốc nhỏ hơn thì áp suất tĩnh lớn hơn nên $p_{\\text{dưới}} > p_{\\text{trên}}$, tạo lực nâng hướng lên (A đúng)."
  },

  // ==================== ĐỀ THI THẬT CHK 252 (10 CÂU) ====================
  {
    id: "252-1",
    exam: "252",
    sourceLabel: "Đề CHK 252 – Câu 1",
    slotId: 4,
    cdr: "LO.1.3 • C4.2.1",
    stem: "Cho các điểm $A, B, C, D$ trên họ các đường dòng thẳng song song nằm ngang (trong đó $A$ và $B$ cùng nằm trên một đường thẳng đứng vuông góc với các đường dòng; $C, D$ nằm lệch trên các đường dòng khác ở phía hạ lưu). Giả sử lưu chất lý tưởng. Lựa chọn câu đúng:",
    options: [
      "$z_A + \\dfrac{p_A}{\\gamma} = z_B + \\dfrac{p_B}{\\gamma}$",
      "$z_A + \\dfrac{p_A}{\\gamma} + \\dfrac{u_A^2}{2g} = z_C + \\dfrac{p_C}{\\gamma} + \\dfrac{u_C^2}{2g}$",
      "$z_A + \\dfrac{p_A}{\\gamma} = z_C + \\dfrac{p_C}{\\gamma}$",
      "$z_A + \\dfrac{p_A}{\\gamma} + \\dfrac{u_A^2}{2g} = z_D + \\dfrac{p_D}{\\gamma} + \\dfrac{u_D^2}{2g}$"
    ],
    answer: 0,
    explain: "Trên mặt cắt thẳng đứng $AB$ vuông góc với các đường dòng thẳng song song ($R = \\infty \\Rightarrow a_n = 0$), chiếu PT Euler lên phương pháp tuyến luôn cho phân bố áp suất thủy tĩnh $z_A + \\frac{p_A}{\\gamma} = z_B + \\frac{p_B}{\\gamma}$ (A đúng). B và D sai vì các điểm không cùng nằm trên một đường dòng và đề chưa cho dòng chảy ổn định."
  },
  {
    id: "252-2",
    exam: "252",
    sourceLabel: "Đề CHK 252 – Câu 2",
    slotId: 3,
    cdr: "LO.1.3 • C3.2.2",
    stem: "Lưu chất chuyển động phẳng với 2 thành phần vận tốc là $u$ và $v$. Đâu là phương trình liên tục áp dụng cho trường hợp lưu chất nén được chuyển động ổn định:",
    options: [
      "$\\dfrac{\\partial (\\rho u)}{\\partial y} + \\dfrac{\\partial (\\rho v)}{\\partial x} = 0$",
      "$\\dfrac{\\partial u}{\\partial x} + \\dfrac{\\partial v}{\\partial y} = 0$",
      "$\\dfrac{\\partial (\\rho u)}{\\partial x} + \\dfrac{\\partial (\\rho v)}{\\partial y} = 0$",
      "$\\dfrac{\\partial \\rho}{\\partial t} + \\dfrac{\\partial u}{\\partial x} + \\dfrac{\\partial v}{\\partial y} = 0$"
    ],
    answer: 2,
    explain: "Từ $\\frac{\\partial \\rho}{\\partial t} + \\frac{\\partial (\\rho u)}{\\partial x} + \\frac{\\partial (\\rho v)}{\\partial y} = 0$, chuyển động ổn định cho $\\frac{\\partial \\rho}{\\partial t} = 0$, nhưng lưu chất nén được nên $\\rho(x,y)$ vẫn biến thiên theo không gian và phải nằm trong dấu đạo hàm (C đúng; B là không nén được)."
  },
  {
    id: "252-3",
    exam: "252",
    sourceLabel: "Đề CHK 252 – Câu 3",
    slotId: 2,
    cdr: "LO.1.2 • C2.2.1",
    stem: "Bình hở chứa 2 chất lỏng không trộn lẫn đứng yên (lớp trên nhẹ $\\gamma_1$ dày $h_1$, lớp dưới nặng $\\gamma_2 > \\gamma_1$). Hai ống áp kế đầu hở lần lượt cắm vào lớp trên và lớp dưới. Ba hình đề cho vẽ mực chất lỏng ống dưới lần lượt: (Hình 1) cao hơn mặt thoáng; (Hình 2) bằng mặt thoáng; (Hình 3) thấp hơn cả mặt phân cách. Chọn đáp án đúng:",
    options: [
      "Hình 3",
      "Hình 2",
      "Hình 1",
      "Cả 3 đều sai"
    ],
    answer: 3,
    explain: "Tính từ mặt phân cách, cột chất lỏng $\\gamma_2$ trong ống dưới phải dâng cao một đoạn $H_2 = \\frac{\\gamma_1}{\\gamma_2}h_1$. Vì $0 < H_2 < h_1$, mực chất lỏng ống dưới phải nằm CAO HƠN mặt phân cách nhưng THẤP HƠN mặt thoáng bình. Cả 3 hình đều sai (D)."
  },
  {
    id: "252-4",
    exam: "252",
    sourceLabel: "Đề CHK 252 – Câu 4",
    slotId: 10,
    cdr: "LO.2.2 • C8.2",
    stem: "Tấm phẳng đặt nghiêng (góc tấn dương) đón dòng chuyển động tới vận tốc $U$. Gọi $p_1$ và $p_2$ lần lượt là áp suất dư tác dụng lên mặt dưới và mặt trên của tấm phẳng. Nếu $p_1 > 0$, lực nâng (hướng lên) tác dụng lên cánh trong trường hợp nào sau đây là nhỏ nhất:",
    options: [
      "$p_2 > 0$",
      "Lực nâng chỉ phụ thuộc $p_1$, không phụ thuộc $p_2$",
      "$p_2 = 0$",
      "$p_2 < 0$"
    ],
    answer: 0,
    explain: "Áp suất $p_1 > 0$ ở mặt dưới đẩy tấm hướng lên, còn $p_2$ ở mặt trên đè tấm hướng xuống nên lực nâng tỉ lệ với $(p_1 - p_2)$. Khi $p_2 > 0$ thì $(p_1 - p_2)$ bị trừ đi nhiều nhất nên lực nâng nhỏ nhất (A đúng)."
  },
  {
    id: "252-5",
    exam: "252",
    sourceLabel: "Đề CHK 252 – Câu 5",
    slotId: 9,
    cdr: "LO.2.2 • C7.2",
    stem: "Hàm dòng của một lưỡng cực có phương trình $\\psi = -\\dfrac{m_0}{2\\pi}\\dfrac{y}{x^2 + y^2}$ với $m_0$ là moment lưỡng cực. Lựa chọn phát biểu đúng:",
    options: [
      "Các đường dòng là những đường tròn đồng tâm.",
      "Đường dòng không ($\\psi = 0$) trùng với trục tung.",
      "Các đường dòng là những đường tròn có tâm nằm trên trục tung.",
      "Các đường dòng là những đường thẳng đi qua tâm."
    ],
    answer: 2,
    explain: "Cho $\\psi = C \\ne 0 \\Leftrightarrow x^2 + \\left(y + \\frac{m_0}{4\\pi C}\\right)^2 = \\left(\\frac{m_0}{4\\pi C}\\right)^2$: đây là họ các đường tròn đi qua gốc tọa độ có tâm $\\left(0, -\\frac{m_0}{4\\pi C}\\right)$ nằm trên trục tung $Oy$ (C đúng). Riêng $\\psi = 0 \\Rightarrow y = 0$ là trục hoành $Ox$ (B sai)."
  },
  {
    id: "252-6",
    exam: "252",
    sourceLabel: "Đề CHK 252 – Câu 6",
    slotId: 7,
    cdr: "LO.2.1 • C5.2.2",
    stem: "Hệ thống 3 bồn chứa có cao độ mặt thoáng $z_2 > z_1 > z_3$ (bồn 2 cao nhất, bồn 1 ở giữa, bồn 3 thấp nhất), bỏ qua tổn thất cục bộ. Tại nút giao $J$ gắn ống thông khí trời quan sát mực nước $E_J$. Hãy chọn câu đúng nhất:",
    options: [
      "Nước có thể chảy từ bồn 3 vào $J$.",
      "Nước luôn chảy từ $J$ vào bồn 2 và 3.",
      "Nước luôn chảy từ $J$ vào bồn 2.",
      "Nước có thể chảy từ $J$ vào bồn 1."
    ],
    answer: 3,
    explain: "Luôn có $z_3 < E_J < z_2$ nên nước luôn chảy từ bồn 2 (cao nhất) vào $J$ và từ $J$ vào bồn 3 (thấp nhất). Bồn 1 ở cao độ trung gian nên tùy sức cản các nhánh mà có thể xảy ra $E_J > z_1$, tức nước có thể chảy từ $J$ vào bồn 1 (D đúng)."
  },
  {
    id: "252-7",
    exam: "252",
    sourceLabel: "Đề CHK 252 – Câu 7",
    slotId: 7,
    cdr: "LO.2.1 • C5.2.2",
    stem: "Xét dòng chảy ổn định của lưu chất không nén được trong ống nằm ngang có đường năng nằm ngang. Đường cột nước đo áp tại mặt cắt $B$ nhô cao sát đường năng nhất, còn tại $A$ và $C$ nằm thấp hơn tại $B$. Gọi $V$ là vận tốc trung bình, phát biểu đúng là:",
    options: [
      "$V_B < V_C$",
      "$V_B > V_C$",
      "$V_A = V_B$",
      "$V_A < V_B$"
    ],
    answer: 0,
    explain: "Khoảng cách thẳng đứng giữa Đường năng và Đường đo áp bằng cột áp vận tốc $\\frac{\\alpha V^2}{2g}$. Tại $B$ hai đường gần nhau hơn tại $C$ (và $A$) nên $\\frac{V_B^2}{2g} < \\frac{V_C^2}{2g} \\Rightarrow V_B < V_C$ (A đúng)."
  },
  {
    id: "252-8",
    exam: "252",
    sourceLabel: "Đề CHK 252 – Câu 8",
    slotId: 1,
    cdr: "LO.1.1 • C1.2",
    stem: "Chọn câu đúng nhất trong các câu sau đây về ứng suất ma sát nhớt:",
    options: [
      "Ứng suất ma sát phụ thuộc vào loại lưu chất.",
      "Ứng suất ma sát không phụ thuộc vào nhiệt độ của lưu chất.",
      "Ứng suất ma sát không phụ thuộc vào gradient vận tốc.",
      "Ứng suất ma sát phụ thuộc vào khối lượng riêng của lưu chất."
    ],
    answer: 0,
    explain: "Theo định luật ma sát nhớt Newton $\\tau = \\mu \\frac{du}{dy}$, hệ số nhớt $\\mu$ phụ thuộc trực tiếp vào loại lưu chất và nhiệt độ (A đúng, B sai), $\\tau$ tỉ lệ với gradient vận tốc (C sai) và không chứa $\\rho$ (D sai)."
  },
  {
    id: "252-9",
    exam: "252",
    sourceLabel: "Đề CHK 252 – Câu 9",
    slotId: 5,
    cdr: "LO.1.3 • C4.2.2",
    stem: "So sánh hệ số hiệu chỉnh động lượng $\\alpha_0$ của 3 phân bố vận tốc: (1) Phân bố đều phẳng hình chữ nhật; (2) Phân bố parabol nhọn chảy tầng; (3) Phân bố cong tù đầy đặn chảy rối:",
    options: [
      "$\\alpha_{0,1} > \\alpha_{0,2}$",
      "$\\alpha_{0,2} > \\alpha_{0,3}$",
      "$\\alpha_{0,1} > \\alpha_{0,3}$",
      "$\\alpha_{0,3} > \\alpha_{0,2}$"
    ],
    answer: 1,
    explain: "Phân bố vận tốc càng không đều (càng nhọn) thì $\\alpha_0$ càng lớn: đều phẳng $\\alpha_{0,1} = 1,0 <$ chảy rối $\\alpha_{0,3} \\approx 1,03 <$ chảy tầng parabol $\\alpha_{0,2} \\approx 1,33 \\Rightarrow \\alpha_{0,2} > \\alpha_{0,3}$ (B đúng)."
  },
  {
    id: "252-10",
    exam: "252",
    sourceLabel: "Đề CHK 252 – Câu 10",
    slotId: 8,
    cdr: "LO.2.1 • C6.2",
    stem: "Trong các kênh dẫn lăng trụ, kênh có mặt cắt lợi nhất về thủy lực là kênh (chọn câu đúng):",
    options: [
      "Cùng có diện tích mặt cắt ướt như những kênh khác nhưng có lưu lượng nhỏ nhất.",
      "Cùng có diện tích mặt cắt ướt như những kênh khác nhưng có lưu lượng lớn nhất.",
      "Cùng có diện tích mặt cắt ướt như những kênh khác nhưng có vận tốc nhỏ nhất.",
      "Cùng có diện tích mặt cắt ướt như những kênh khác nhưng có chu vi ướt lớn nhất."
    ],
    answer: 1,
    explain: "Cùng diện tích mặt cắt ướt $A$ (và cùng $i, n$), mặt cắt lợi nhất về thủy lực có chu vi ướt $P$ nhỏ nhất $\\Rightarrow$ bán kính thủy lực $R = A/P$ lớn nhất $\\Rightarrow$ vận tốc $V$ và lưu lượng $Q$ lớn nhất (B đúng)."
  },

  // ==================== 30 CÂU DỰ ĐOÁN PHỦ KÍN 10 Ô MA TRẬN ====================
  {
    id: "p-1-1",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 1 – Câu 1.1",
    slotId: 1,
    cdr: "LO.1.1 • C1.2",
    stem: "Khi nhiệt độ tăng lên (ở áp suất thông thường), độ nhớt động lực học $\\mu$ của nước và không khí thay đổi như thế nào?",
    options: [
      "Độ nhớt của nước tăng, độ nhớt của không khí giảm.",
      "Độ nhớt của nước giảm, độ nhớt của không khí tăng.",
      "Độ nhớt của cả nước và không khí đều giảm.",
      "Độ nhớt của cả nước và không khí đều tăng."
    ],
    answer: 1,
    explain: "Chất lỏng (nước): nhiệt độ tăng làm giảm lực hút phân tử nên $\\mu$ giảm. Chất khí (không khí): nhiệt độ tăng làm tăng chuyển động nhiệt hỗn loạn trao đổi động lượng nên $\\mu$ tăng."
  },
  {
    id: "p-1-2",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 1 – Câu 1.2",
    slotId: 1,
    cdr: "LO.1.1 • C1.2",
    stem: "Đối với lưu chất ở trạng thái đứng yên (tĩnh tuyệt đối), nhận định nào sau đây đúng?",
    options: [
      "Ứng suất tiếp bằng không, chỉ tồn tại ứng suất pháp hướng ra ngoài mặt tiếp xúc (ứng suất kéo).",
      "Tồn tại cả ứng suất tiếp và ứng suất pháp tùy thuộc vào độ nhớt $\\mu$ của lưu chất.",
      "Ứng suất tiếp bằng không, chỉ tồn tại ứng suất pháp hướng vào trong mặt tiếp xúc (áp suất nén).",
      "Áp suất thủy tĩnh tại một điểm phụ thuộc vào góc nghiêng của diện tích vi phân đặt tại điểm đó."
    ],
    answer: 2,
    explain: "Khi lưu chất đứng yên thì $\\frac{du}{dy} = 0 \\Rightarrow \\tau = 0$ với mọi lưu chất. Áp suất thủy tĩnh luôn vuông góc, hướng vào trong mặt tiếp xúc và bằng nhau theo mọi phương tại một điểm."
  },
  {
    id: "p-1-3",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 1 – Câu 1.3",
    slotId: 1,
    cdr: "LO.1.1 • C1.2",
    stem: "Nhúng thẳng đứng hai ống thủy tinh nhỏ hai đầu hở có đường kính $d_1 < d_2$ vào một chậu thủy ngân. Chọn phát biểu đúng:",
    options: [
      "Mực thủy ngân trong cả hai ống đều hạ thấp hơn mặt thoáng chậu, và ống $d_1$ tụt sâu hơn ống $d_2$.",
      "Mực thủy ngân trong cả hai ống đều hạ thấp hơn mặt thoáng chậu, và ống $d_2$ tụt sâu hơn ống $d_1$.",
      "Mực thủy ngân trong cả hai ống đều dâng cao hơn mặt thoáng chậu, có bề mặt lồi.",
      "Cả 3 câu trên đều sai."
    ],
    answer: 0,
    explain: "Thủy ngân không dính ướt thủy tinh ($\\theta > 90^\\circ$) nên hạ thấp xuống và mặt lồi. Độ hạ $|h| = \\frac{4\\sigma |\\cos\\theta|}{\\gamma d} \\propto \\frac{1}{d}$, vì $d_1 < d_2$ nên ống $d_1$ tụt sâu hơn."
  },
  {
    id: "p-2-1",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 2 – Câu 2.1",
    slotId: 2,
    cdr: "LO.1.2 • C2.2.1",
    stem: "Một tấm phẳng đặt chìm hoàn toàn và nghiêng góc $\\alpha$ ($0^\\circ < \\alpha \\le 90^\\circ$) trong nước tĩnh. Gọi $C$ là trọng tâm tấm phẳng và $D$ là tâm áp lực dư. Nếu dìm tấm phẳng xuống sâu hơn nhưng giữ nguyên góc nghiêng $\\alpha$:",
    options: [
      "Điểm $D$ luôn nằm cao hơn $C$, và khoảng cách $CD$ tăng lên.",
      "Điểm $D$ luôn trùng với $C$ tại mọi độ sâu.",
      "Điểm $D$ luôn nằm thấp hơn $C$, và khi độ sâu càng lớn thì $D$ càng tiến gần về $C$.",
      "Điểm $D$ luôn nằm thấp hơn $C$, và khoảng cách $CD$ không thay đổi theo độ sâu."
    ],
    answer: 2,
    explain: "Theo $y_D - y_C = \\frac{I_{Cx}}{y_C A} > 0$, tâm áp lực $D$ luôn thấp hơn $C$. Khi dìm sâu hơn ($y_C$ tăng) thì $(y_D - y_C)$ giảm dần, tức $D$ tiến dần về $C$."
  },
  {
    id: "p-2-2",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 2 – Câu 2.2",
    slotId: 2,
    cdr: "LO.1.2 • C2.2.1",
    stem: "Hai điểm $M$ và $N$ có cùng độ cao hình học ($z_M = z_N$) trong một hệ thống ống chữ U chứa nước và thủy ngân đứng yên. Khi nào ta kết luận được $p_M = p_N$?",
    options: [
      "Luôn luôn có $p_M = p_N$ vì mặt phẳng nằm ngang trong trọng trường luôn là mặt đẳng áp.",
      "Khi tồn tại một đường nối liên tục giữa $M$ và $N$ đi hoàn toàn trong cùng một loại chất lỏng đồng chất.",
      "Khi $M$ nằm trong nhánh nước và $N$ nằm trong nhánh thủy ngân miễn là hai nhánh thông khí trời.",
      "Cả 3 câu trên đều sai."
    ],
    answer: 1,
    explain: "Phương trình thủy tĩnh $z + \\frac{p}{\\gamma} = \\text{const}$ chỉ áp dụng được giữa hai điểm thuộc cùng một khối chất lỏng đồng chất ($\\gamma = \\text{const}$), liên tục và đứng yên."
  },
  {
    id: "p-2-3",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 2 – Câu 2.3",
    slotId: 2,
    cdr: "LO.1.2 • C2.2.2",
    stem: "Một vật rắn nổi cân bằng trên mặt thoáng nước tĩnh (trọng tâm $G$, tâm nổi $B$, tâm nghiêng $M$). Điều kiện tổng quát để vật nổi cân bằng ổn định đối với góc nghiêng nhỏ là:",
    options: [
      "Trọng tâm $G$ bắt buộc phải nằm thấp hơn tâm nổi $B$.",
      "Tâm nghiêng $M$ phải nằm cao hơn trọng tâm $G$.",
      "Tâm nghiêng $M$ phải trùng với tâm nổi $B$.",
      "Trọng lượng vật phải nhỏ hơn lực đẩy Archimedes."
    ],
    answer: 1,
    explain: "Với vật nổi trên mặt thoáng, điều kiện ổn định là chiều cao tâm nghiêng dương ($GM > 0$), tức tâm nghiêng $M$ nằm cao hơn trọng tâm $G$ (còn $G$ thấp hơn $B$ là điều kiện của vật chìm hoàn toàn)."
  },
  {
    id: "p-3-1",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 3 – Câu 3.1",
    slotId: 3,
    cdr: "LO.1.3 • C3.2.1/2",
    stem: "Cho trường vận tốc phẳng: $\\vec{u} = (2x + 3t)\\vec{i} - 2y\\vec{j}$ (đơn vị SI). Phát biểu nào sau đây đúng?",
    options: [
      "Chuyển động phẳng, ổn định, không nén được, không quay.",
      "Chuyển động phẳng, không ổn định, nén được, có quay.",
      "Chuyển động phẳng, không ổn định, không nén được, không quay.",
      "Cả 3 câu đều sai."
    ],
    answer: 2,
    explain: "Có chứa $t \\Rightarrow$ không ổn định; $\\frac{\\partial u_x}{\\partial x} + \\frac{\\partial u_y}{\\partial y} = 2 - 2 = 0 \\Rightarrow$ không nén được; $\\omega_z = \\frac{1}{2}(0 - 0) = 0 \\Rightarrow$ không quay (C đúng)."
  },
  {
    id: "p-3-2",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 3 – Câu 3.2",
    slotId: 3,
    cdr: "LO.1.3 • C3.2.2",
    stem: "Đối với lưu chất không nén được ($\\rho = \\text{const}$) chuyển động không ổn định trong không gian 3 chiều $\\vec{u} = (u, v, w)$, phương trình liên tục dạng vi phân là:",
    options: [
      "$\\dfrac{\\partial \\rho}{\\partial t} + \\dfrac{\\partial u}{\\partial x} + \\dfrac{\\partial v}{\\partial y} + \\dfrac{\\partial w}{\\partial z} = 0$",
      "$\\dfrac{\\partial u}{\\partial x} + \\dfrac{\\partial v}{\\partial y} + \\dfrac{\\partial w}{\\partial z} = 0$",
      "$\\dfrac{\\partial u}{\\partial t} + \\dfrac{\\partial u}{\\partial x} + \\dfrac{\\partial v}{\\partial y} + \\dfrac{\\partial w}{\\partial z} = 0$",
      "Cả 3 câu trên đều sai."
    ],
    answer: 1,
    explain: "Vì $\\rho = \\text{const}$ theo cả không gian và thời gian nên dù dòng không ổn định vẫn có $\\frac{\\partial \\rho}{\\partial t} = 0$ và rút gọn được $\\rho$, cho $\\frac{\\partial u}{\\partial x} + \\frac{\\partial v}{\\partial y} + \\frac{\\partial w}{\\partial z} = 0$ (B đúng)."
  },
  {
    id: "p-3-3",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 3 – Câu 3.3",
    slotId: 3,
    cdr: "LO.1.3 • C3.2.1",
    stem: "Một đường ống tròn đường kính trong $D$ dẫn nước chảy đầy có áp. Bán kính thủy lực $R$ của mặt cắt ướt đường ống này bằng:",
    options: [
      "$R = \\dfrac{D}{2}$",
      "$R = D$",
      "$R = \\dfrac{D}{4}$",
      "$R = \\dfrac{D}{8}$"
    ],
    answer: 2,
    explain: "$R = \\dfrac{A}{P} = \\dfrac{\\pi D^2 / 4}{\\pi D} = \\dfrac{D}{4}$ (bằng một nửa bán kính hình học!)."
  },
  {
    id: "p-4-1",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 4 – Câu 4.1",
    slotId: 4,
    cdr: "LO.1.3 • C4.2.1",
    stem: "Dòng chất lỏng lý tưởng chảy ổn định qua một đoạn cút cong nằm trong mặt phẳng ngang ($z = \\text{const}$). Trên cùng một mặt cắt vuông góc đường dòng, so sánh áp suất tại thành cong phía ngoài (lõm) và thành cong phía trong (lồi):",
    options: [
      "Áp suất tại thành ngoài bằng áp suất tại thành trong vì $z_1 = z_2$.",
      "Áp suất tại thành ngoài lớn hơn áp suất tại thành trong.",
      "Áp suất tại thành ngoài nhỏ hơn áp suất tại thành trong.",
      "Không so sánh được vì chưa biết lưu lượng."
    ],
    answer: 1,
    explain: "Khi đường dòng cong ($R < \\infty$), xuất hiện gia tốc hướng tâm $u^2/R$ hướng về tâm cong (phía thành trong), nên áp suất tăng dần từ thành trong ra thành ngoài ($\\frac{\\partial p}{\\partial r} = \\rho\\frac{u^2}{r} > 0 \\Rightarrow p_{\\text{ngoài}} > p_{\\text{trong}}$)."
  },
  {
    id: "p-4-2",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 4 – Câu 4.2",
    slotId: 4,
    cdr: "LO.1.3 • C4.2.1",
    stem: "Ống Pitot tĩnh đặt trong dòng nước chảy ổn định: mực nước ống đo áp tĩnh là $h_1$ và mực nước ống tổng Pitot (đón thẳng dòng chảy) là $h_2$ (cùng tính từ trục ống). Vận tốc cục bộ $u$ tại điểm đo là:",
    options: [
      "$u = \\sqrt{2g(h_2 + h_1)}$",
      "$u = \\sqrt{2g h_1}$",
      "$u = \\sqrt{2g(h_2 - h_1)}$",
      "Cả 3 câu đều sai."
    ],
    answer: 2,
    explain: "$h_1 = \\frac{p}{\\gamma}$ và $h_2 = \\frac{p}{\\gamma} + \\frac{u^2}{2g} \\Rightarrow \\frac{u^2}{2g} = h_2 - h_1 \\Rightarrow u = \\sqrt{2g(h_2 - h_1)}$."
  },
  {
    id: "p-4-3",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 4 – Câu 4.3",
    slotId: 4,
    cdr: "LO.1.3 • C4.2.1",
    stem: "Điều kiện nào sau đây KHÔNG nằm trong các điều kiện bắt buộc để áp dụng phương trình Bernoulli $z_1 + \\frac{p_1}{\\gamma} + \\frac{u_1^2}{2g} = z_2 + \\frac{p_2}{\\gamma} + \\frac{u_2^2}{2g}$ dọc theo một đường dòng?",
    options: [
      "Lưu chất lý tưởng và không nén được.",
      "Chuyển động ổn định.",
      "Dòng chảy bắt buộc phải là dòng chảy đều ($u_1 = u_2$).",
      "Lực khối tác dụng lên lưu chất chỉ có trọng lực."
    ],
    answer: 2,
    explain: "Phương trình Bernoulli hoàn toàn áp dụng được cho dòng chảy không đều ($u_1 \\ne u_2$, ví dụ ống thắt Venturi)."
  },
  {
    id: "p-5-1",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 5 – Câu 5.1",
    slotId: 5,
    cdr: "LO.1.3 • C4.2.2",
    stem: "Trong phương trình động lượng $\\sum \\vec{F} = \\rho Q(\\alpha_{02}\\vec{V}_2 - \\alpha_{01}\\vec{V}_1)$, vế trái $\\sum \\vec{F}$ bao gồm:",
    options: [
      "Chỉ gồm lực do thành rắn tác dụng lên khối lưu chất trong thể tích kiểm soát.",
      "Tổng lực khối (trọng lực) và toàn bộ lực mặt (áp lực tại các mặt cắt biên + lực từ thành rắn) tác dụng lên khối lưu chất trong thể tích kiểm soát.",
      "Lực do khối lưu chất tác dụng lên thành ống kết hợp với trọng lực của thành ống.",
      "Chỉ gồm chênh lệch áp lực giữa mặt cắt vào và mặt cắt ra."
    ],
    answer: 1,
    explain: "$\\sum \\vec{F}$ là tổng tất cả các ngoại lực (lực khối + lực mặt trên toàn bộ biên của thể tích kiểm soát) tác dụng lên khối lưu chất bên trong thể tích kiểm soát."
  },
  {
    id: "p-5-2",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 5 – Câu 5.2",
    slotId: 5,
    cdr: "LO.1.3 • C4.2.2",
    stem: "Xét dòng chảy tầng ổn định trong ống tròn có hệ số hiệu chỉnh động năng là $\\alpha$ và hệ số hiệu chỉnh động lượng là $\\alpha_0$. Khẳng định đúng là:",
    options: [
      "$\\alpha = 1,0$ và $\\alpha_0 = 1,0$",
      "$\\alpha < \\alpha_0 < 1$",
      "$\\alpha > \\alpha_0 > 1$",
      "$\\alpha = \\alpha_0 = 2,0$"
    ],
    answer: 2,
    explain: "Trong chảy tầng ống tròn (parabol), $\\alpha = 2,0$ và $\\alpha_0 = \\frac{4}{3} \\approx 1,333$, do đó $\\alpha > \\alpha_0 > 1$."
  },
  {
    id: "p-5-3",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 5 – Câu 5.3",
    slotId: 5,
    cdr: "LO.1.3 • C4.2.2",
    stem: "Tia nước diện tích $A$, vận tốc đều $V$ đập vuông góc vào tấm chắn phẳng cố định rồi tỏa ra song song mặt tấm. Bỏ qua trọng lực và ma sát, độ lớn lực tia nước tác dụng lên tấm là:",
    options: [
      "$\\dfrac{1}{2}\\rho A V^2$",
      "$\\rho A V^2$",
      "$2\\rho A V^2$",
      "$0$"
    ],
    answer: 1,
    explain: "Chiếu PT động lượng lên phương tia tới: $-R_x = \\rho Q (0 - V) = -\\rho (AV)V \\Rightarrow R_x = \\rho A V^2$."
  },
  {
    id: "p-6-1",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 6 – Câu 6.1",
    slotId: 6,
    cdr: "LO.2.1 • C5.2.1",
    stem: "Trong dòng chảy đều có áp qua ống tròn bán kính $r_0$, ứng suất tiếp $\\tau$ phân bố trên mặt cắt ngang theo quy luật nào?",
    options: [
      "Bằng không tại thành ống và đạt cực đại tại tâm ống.",
      "Phân bố bậc hai (parabol) theo bán kính $r$.",
      "Phân bố đều ($\\tau = \\text{const}$) trên toàn mặt cắt.",
      "Phân bố bậc nhất theo bán kính $r$: bằng $0$ tại tâm ống và đạt cực đại tại thành ống (cho cả chảy tầng và chảy rối)."
    ],
    answer: 3,
    explain: "Từ phương trình cân bằng dòng đều $\\tau(r) = \\gamma J \\frac{r}{2} = \\tau_{\\max}\\frac{r}{r_0}$, ứng suất tiếp luôn phân bố tuyến tính bậc nhất theo $r$ cho cả chảy tầng lẫn chảy rối."
  },
  {
    id: "p-6-2",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 6 – Câu 6.2",
    slotId: 6,
    cdr: "LO.2.1 • C5.2.1",
    stem: "Lưu chất chảy trong ống tròn ở chế độ chảy tầng ($Re = 1500$). Nếu giữ nguyên lưu lượng và đường kính $D$ nhưng dùng ống có độ nhám $\\Delta$ lớn gấp đôi thì hệ số ma sát $\\lambda$ sẽ:",
    options: [
      "Tăng gấp đôi.",
      "Tăng $\\sqrt{2}$ lần.",
      "Không thay đổi.",
      "Giảm đi một nửa."
    ],
    answer: 2,
    explain: "Ở chế độ chảy tầng ($Re < 2320$), $\\lambda = \\dfrac{64}{Re}$ chỉ phụ thuộc vào $Re$, hoàn toàn không phụ thuộc vào độ nhám thành ống $\\Delta/D$."
  },
  {
    id: "p-6-3",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 6 – Câu 6.3",
    slotId: 6,
    cdr: "LO.2.1 • C5.2.1",
    stem: "Trong khu chảy rối thành trơn thủy lực trên đồ thị Moody, nhận định nào sau đây đúng?",
    options: [
      "Thành ống hoàn toàn nhẵn bóng về mặt hình học ($\\Delta = 0$).",
      "Chiều cao mấu nhám $\\Delta$ nhỏ hơn chiều dày lớp con chảy tầng $\\delta_t$, nên $\\lambda$ chỉ phụ thuộc vào $Re$ và giảm khi $Re$ tăng.",
      "Hệ số ma sát $\\lambda$ không phụ thuộc vào $Re$, chỉ phụ thuộc $\\Delta/D$.",
      "Tổn thất dọc đường $h_d$ tỉ lệ bậc nhất với vận tốc $V$."
    ],
    answer: 1,
    explain: "Khi $\\delta_t > \\Delta$, các mấu nhám nằm lọt trong lớp con chảy tầng nên $\\lambda$ chỉ phụ thuộc $Re$ (ví dụ công thức Blasius $\\lambda = 0,3164 / Re^{0,25}$, giảm khi $Re$ tăng)."
  },
  {
    id: "p-7-1",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 7 – Câu 7.1",
    slotId: 7,
    cdr: "LO.2.1 • C5.2.2",
    stem: "Hai nhánh ống (1) và (2) có kích thước khác nhau ($L_1 \\ne L_2, D_1 \\ne D_2$) mắc song song giữa hai nút $A$ và $B$. Khi dòng chảy ổn định từ $A$ đến $B$, quan hệ luôn đúng là:",
    options: [
      "$Q_1 = Q_2$ và $h_{f1} \\ne h_{f2}$",
      "$V_1 = V_2$ và $h_{f1} = h_{f2}$",
      "$h_{f1} = h_{f2} = E_A - E_B$ và $Q = Q_1 + Q_2$",
      "Cả 3 câu đều sai."
    ],
    answer: 2,
    explain: "Hai nhánh song song chung điểm đầu $A$ và điểm cuối $B$ nên tổng tổn thất cột áp trên hai nhánh luôn bằng nhau ($h_{f1} = h_{f2} = E_A - E_B$) và $Q = Q_1 + Q_2$."
  },
  {
    id: "p-7-2",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 7 – Câu 7.2",
    slotId: 7,
    cdr: "LO.2.1 • C5.2.2",
    stem: "Xét dòng chảy thực (có ma sát, không có bơm/tuabin) qua đoạn ống nằm ngang mở rộng dần từ mặt cắt (1) sang (2) ($D_1 < D_2$). Theo chiều dòng chảy:",
    options: [
      "Cả đường năng và đường đo áp đều luôn đi xuống.",
      "Đường năng luôn đi xuống, còn đường đo áp có thể đi lên.",
      "Đường năng có thể đi lên, còn đường đo áp luôn đi xuống.",
      "Đường năng nằm ngang, đường đo áp đi lên."
    ],
    answer: 1,
    explain: "Do tổn thất năng lượng $h_f > 0$ nên Đường năng luôn đi xuống. Nhưng vì ống mở rộng làm giảm vận tốc ($V_2 < V_1$), động năng chuyển thành áp năng nên Đường đo áp có thể đi lên!"
  },
  {
    id: "p-7-3",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 7 – Câu 7.3",
    slotId: 7,
    cdr: "LO.2.1 • C5.2.2",
    stem: "Trong ống xi-phông lấy nước từ bể qua một đỉnh cao xuống hạ lưu, điều kiện để không xảy ra hiện tượng sủi bọt (khí thực) tại đỉnh cao nhất của ống là:",
    options: [
      "Áp suất dư tại cửa ra lớn hơn $0$.",
      "Áp suất tuyệt đối tại đỉnh ống phải lớn hơn áp suất hơi bão hòa của nước ở nhiệt độ đang xét ($p_{t\\text{đ},\\min} > p_{bh}$).",
      "Vận tốc trong ống phải nhỏ hơn $1\\text{ m/s}$.",
      "Áp suất dư tại đỉnh ống phải dương ($p_d > 0$)."
    ],
    answer: 1,
    explain: "Tại đỉnh ống xi-phông tồn tại áp suất chân không ($p_d < 0$). Nước không bị sôi/sủi bọt khí thực chừng nào áp suất tuyệt đối tại đó vẫn lớn hơn áp suất hơi bão hòa $p_{bh}$."
  },
  {
    id: "p-8-1",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 8 – Câu 8.1",
    slotId: 8,
    cdr: "LO.2.1 • C6.2",
    stem: "Đối với dòng chảy đều trong kênh hở lăng trụ có độ dốc đáy $i > 0$, gọi $J$ là độ dốc đường năng và $J_p$ là độ dốc mặt thoáng. Quan hệ đúng là:",
    options: [
      "$J > J_p > i$",
      "$J < J_p = i$",
      "$J = J_p = i$",
      "$J = i$ nhưng $J_p = 0$"
    ],
    answer: 2,
    explain: "Trong dòng chảy đều kênh hở, đường năng, mặt thoáng và đáy kênh song song đôi một với nhau nên $J = J_p = i$."
  },
  {
    id: "p-8-2",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 8 – Câu 8.2",
    slotId: 8,
    cdr: "LO.2.1 • C6.2",
    stem: "Một kênh mặt cắt hình chữ nhật (đáy $b$, độ sâu nước $h$) có lợi nhất về mặt thủy lực khi:",
    options: [
      "$b = h$ và $R = \\dfrac{h}{3}$",
      "$b = 2h$ và $R = \\dfrac{h}{2}$",
      "$b = \\dfrac{h}{2}$ và $R = \\dfrac{h}{2}$",
      "$b = 2h$ và $R = h$"
    ],
    answer: 1,
    explain: "Kênh chữ nhật ứng với hình thang có $m = 0 \\Rightarrow \\frac{b}{h} = 2(\\sqrt{1+0}-0) = 2 \\Leftrightarrow b = 2h$ và $R_{\\ln} = \\dfrac{h}{2}$."
  },
  {
    id: "p-8-3",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 8 – Câu 8.3",
    slotId: 8,
    cdr: "LO.2.1 • C6.2",
    stem: "Trong các mặt cắt kênh hở có cùng diện tích mặt cắt ướt $A$, cùng độ nhám $n$ và cùng độ dốc đáy $i$, mặt cắt nào dẫn được lưu lượng $Q$ lớn nhất?",
    options: [
      "Hình chữ nhật có $b = 2h$.",
      "Hình tam giác vuông cân ($m = 1$).",
      "Nửa hình tròn (mặt thoáng trùng với đường kính).",
      "Hình thang cân có $m = 1/\\sqrt{3}$."
    ],
    answer: 2,
    explain: "Trong các hình phẳng hở có cùng diện tích $A$, nửa hình tròn có chu vi ướt $P$ nhỏ nhất tuyệt đối nên bán kính thủy lực $R$ lớn nhất và lưu lượng $Q$ lớn nhất."
  },
  {
    id: "p-9-1",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 9 – Câu 9.1",
    slotId: 9,
    cdr: "LO.2.2 • C7.2",
    stem: "Phát biểu nào sau đây ĐÚNG về hàm thế vận tốc $\\varphi(x,y)$ và hàm dòng $\\psi(x,y)$ trong chuyển động phẳng?",
    options: [
      "Hàm thế $\\varphi$ tồn tại cho mọi dòng chảy không nén được, kể cả dòng có xoáy.",
      "Hàm dòng $\\psi$ tồn tại cho mọi dòng chảy phẳng không nén được, và $|\\psi_B - \\psi_A|$ bằng lưu lượng đơn vị đi giữa hai đường dòng qua $A$ và $B$.",
      "Các đường đẳng thế và đường dòng luôn song song với nhau.",
      "Đường dòng của xoáy tự do tại gốc tọa độ là các đường thẳng đi qua gốc tọa độ."
    ],
    answer: 1,
    explain: "Hàm dòng $\\psi$ tồn tại cho mọi dòng phẳng không nén được ($\\text{div}\\,\\vec{u}=0$) và $q_{AB} = |\\psi_B - \\psi_A|$ (B đúng). Hàm thế $\\varphi$ chỉ tồn tại khi dòng không xoáy; đường thế và đường dòng vuông góc nhau."
  },
  {
    id: "p-9-2",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 9 – Câu 9.2",
    slotId: 9,
    cdr: "LO.2.2 • C7.2",
    stem: "Thế lưu bao quanh trụ tròn bán kính $r_0$ cố định không quay ($\\Gamma = 0$) với vận tốc dòng tới ở vô cùng là $U_0$. Tốc độ lớn nhất của lưu chất ngay trên bề mặt trụ tròn bằng:",
    options: [
      "$U_0$",
      "$1,5\\,U_0$",
      "$2\\,U_0$",
      "$4\\,U_0$"
    ],
    answer: 2,
    explain: "Trên mặt trụ $r = r_0$, $u_r = 0$ và $u_\\theta = -2 U_0 \\sin\\theta$. Tại $\\theta = \\pm 90^\\circ$ (đỉnh và đáy trụ), tốc độ đạt cực đại $|u_\\theta|_{\\max} = 2 U_0$."
  },
  {
    id: "p-9-3",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 9 – Câu 9.3",
    slotId: 9,
    cdr: "LO.2.2 • C7.2",
    stem: "Chồng chập dòng đều $U_0$ qua trụ tròn bán kính $r_0$ với một xoáy tự do lưu số $\\Gamma$ đặt tại tâm trụ. Điều kiện để trên bề mặt trụ tròn chỉ có đúng 1 điểm dừng duy nhất là:",
    options: [
      "$|\\Gamma| = 2\\pi r_0 U_0$",
      "$|\\Gamma| = 4\\pi r_0 U_0$",
      "$\\Gamma = 0$",
      "$|\\Gamma| > 4\\pi r_0 U_0$"
    ],
    answer: 1,
    explain: "Điểm dừng thỏa $\\sin\\theta_s = \\dfrac{\\Gamma}{4\\pi r_0 U_0}$. Có đúng 1 điểm dừng trên mặt trụ khi $|\\sin\\theta_s| = 1 \\Leftrightarrow |\\Gamma| = 4\\pi r_0 U_0$."
  },
  {
    id: "p-10-1",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 10 – Câu 10.1",
    slotId: 10,
    cdr: "LO.2.2 • C8.2",
    stem: "So sánh thành phần lực cản chủ yếu lên tấm phẳng mỏng nhẵn khi: (1) đặt song song với vận tốc dòng tới; và (2) đặt vuông góc với vận tốc dòng tới:",
    options: [
      "(1) chủ yếu là lực cản áp suất; (2) chủ yếu là lực cản ma sát.",
      "Cả (1) và (2) đều chủ yếu là lực cản ma sát.",
      "(1) chủ yếu là lực cản ma sát; (2) chủ yếu là lực cản áp suất.",
      "Cả (1) và (2) đều có lực cản bằng không ở $Re$ lớn."
    ],
    answer: 2,
    explain: "Tấm mỏng đặt song song dòng tới không tách dòng nên chịu lực cản ma sát; khi đặt vuông góc dòng tới, vùng xoáy tách dòng phía sau rất lớn nên chịu lực cản áp suất."
  },
  {
    id: "p-10-2",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 10 – Câu 10.2",
    slotId: 10,
    cdr: "LO.2.2 • C8.2",
    stem: "Quả bóng bay ngang trong không khí tĩnh từ trái sang phải với vận tốc $V_0$, đồng thời quay ngược chiều kim đồng hồ quanh trục ngang vuông góc mặt phẳng bay. Hướng của lực nâng Magnus lên bóng là:",
    options: [
      "Hướng thẳng đứng lên trên.",
      "Hướng thẳng đứng xuống dưới.",
      "Cùng chiều bay (sang phải).",
      "Lực nâng bằng không vì bóng đối xứng cầu."
    ],
    answer: 0,
    explain: "Bóng bay sang phải $\\Rightarrow$ dòng khí tương đối thổi sang trái. Bóng quay ngược chiều kim đồng hồ nên bề mặt đỉnh trên chuyển động sang trái (cùng chiều gió tương đối) $\\Rightarrow v_{\\text{trên}} > v_{\\text{dưới}} \\Rightarrow p_{\\text{trên}} < p_{\\text{dưới}} \\Rightarrow$ lực nâng hướng lên trên!"
  },
  {
    id: "p-10-3",
    exam: "pred",
    sourceLabel: "Dự đoán Ô 10 – Câu 10.3",
    slotId: 10,
    cdr: "LO.2.2 • C8.2",
    stem: "Vì sao vật có hình dạng lưu tuyến (khí động thuôn dài ở đuôi) lại có hệ số lực cản $C_D$ nhỏ hơn rất nhiều so với hình trụ tròn cùng tiết diện chắn gió ở $Re$ lớn?",
    options: [
      "Vì diện tích bề mặt vật lưu tuyến nhỏ hơn nên lực cản ma sát bằng không.",
      "Vì đuôi thuôn dài giúp dòng chảy bám sát bề mặt, hạn chế sự tách dòng lớp biên và vùng xoáy áp suất thấp phía đuôi, làm giảm mạnh lực cản áp suất.",
      "Vì vật lưu tuyến không có lớp biên trên bề mặt.",
      "Cả 3 câu đều sai."
    ],
    answer: 1,
    explain: "Đuôi thuôn nhọn dần làm giảm gradient áp suất ngược, đẩy lùi hiện tượng tách dòng lớp biên nên triệt tiêu vùng xoáy đuôi và giảm mạnh lực cản áp suất."
  }
];
