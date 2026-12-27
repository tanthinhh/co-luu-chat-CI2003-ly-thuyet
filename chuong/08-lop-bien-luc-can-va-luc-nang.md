# Chương 8. Lớp Biên, Lực Cản Và Lực Nâng

[← Chương 7: Chuyển động phẳng có thế](07-chuyen-dong-phang-co-the.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Giải chi tiết Đề thi CHK 251 & 252 →](../de-thi-va-luyen-tap/giai-chi-tiet-ly-thuyet-CHK-251-252.md)

> [!NOTE]
> - **Chuẩn đầu ra ma trận:** `LO.2.2` — Mã nội dung `C8.2`
> - **Trọng số Đề cuối kỳ:** **01 câu Lý thuyết (Mức 2) = 0,20 điểm** *(STT 17 trên ma trận; kèm 01 câu Bài tập 1,0đ ở STT 18)*
> - **Đề thật đã ra:** **CHK 251 – Câu 10** *(so sánh vận tốc & áp suất mặt trên / mặt dưới cánh máy bay)*, **CHK 252 – Câu 4** *(áp suất mặt trên / mặt dưới tấm phẳng nghiêng để lực nâng nhỏ nhất)*.

---

## 1. Khái Niệm Lớp Biên (Boundary Layer – Prandtl) & Tách Dòng

- **Khái niệm lớp biên:** Khi lưu chất có độ nhớt nhỏ (như không khí, nước ở số Reynolds lớn) chảy bao quanh một vật rắn:
  - Do điều kiện không trượt, vận tốc lưu chất ngay sát bề mặt vật bằng $0$, rồi tăng nhanh lên xấp xỉ vận tốc dòng tự do ($u \approx 0,99\,U_0$) trong một lớp rất mỏng sát bề mặt vật gọi là **lớp biên** (chiều dày $\delta$).
  - **Bên trong lớp biên:** Gradient vận tốc $\dfrac{\partial u}{\partial y}$ rất lớn nên **lực ma sát nhớt đóng vai trò quyết định** (không được bỏ qua tính nhớt!). Dọc theo tấm phẳng từ mép trước, chiều dày lớp biên tăng dần ($\delta$ tăng theo $x$) và chuyển từ **lớp biên chảy tầng** sang **lớp biên chảy rối**.
  - **Bên ngoài lớp biên:** Gradient vận tốc nhỏ, ảnh hưởng tính nhớt không đáng kể, có thể xem như **chuyển động có thế của lưu chất lý tưởng**.
- **Hiện tượng tách dòng (Flow separation):**
  - Khi dòng chảy đi vào vùng giảm tốc – tăng áp (**gradient áp suất ngược** $\dfrac{dp}{dx} > 0$, như nửa phía sau của hình trụ hoặc khối cầu, hoặc cánh máy bay ở góc tấn quá lớn gây thất tốc *stall*), các phần tử lưu chất sát thành bị mất động năng và chuyển động giật lùi, làm **lớp biên tách khỏi bề mặt vật**, tạo ra vùng xoáy áp suất thấp phía đuôi vật $\rightarrow$ sinh ra **lực cản áp suất** rất lớn!
  - Lớp biên chảy rối có động năng sát thành lớn hơn lớp biên chảy tầng nên **khó bị tách dòng hơn** (điểm tách dòng lùi về phía sau, làm giảm đột ngột hệ số lực cản $C_D$ của khối cầu/trụ tròn tại vùng $Re$ tới hạn — nguyên lý làm lúm đồng tiền trên quả bóng golf!).

---

## 2. Lực Cản ($F_D$) Và Hệ Số Lực Cản ($C_D$)

Khi vật đặt trong dòng chảy đều vận tốc $U$ (hoặc vật chuyển động đều với vận tốc $U$ trong lưu chất tĩnh), hợp lực của áp lực và ứng suất ma sát trên toàn bộ bề mặt vật được phân tích thành 2 thành phần:
- **Lực cản $F_D$ (Drag):** Thành phần **cùng phương, cùng chiều với dòng chảy tới $U$** (ngược chiều chuyển động của vật).
- **Lực nâng $F_L$ (Lift):** Thành phần **vuông góc với phương dòng chảy tới $U$**.

### 2.1. Phân loại các thành phần lực cản
1. **Lực cản ma sát:** Sinh ra trực tiếp từ ứng suất tiếp nhớt $\tau_w$ dọc bề mặt vật. Chiếm gần như toàn bộ lực cản đối với **tấm phẳng mỏng đặt song song với dòng chảy** và chiếm tỷ trọng chính ở các **vật có dạng lưu tuyến (khí động / thuôn nhọn)**.
2. **Lực cản áp suất:** Sinh ra do chênh lệch áp suất giữa mặt đón dòng phía trước (áp suất cao) và vùng xoáy tách dòng phía sau (áp suất thấp). Chiếm gần như toàn bộ lực cản đối với **tấm phẳng đặt vuông góc với dòng chảy** hoặc các **vật cùn (bluff body)** ở $Re$ lớn.
3. **Lực cản hình dạng** = **Lực cản ma sát** + **Lực cản áp suất**.
4. *(Ngoài ra còn có **lực cản sóng** với tàu thuyền chạy trên mặt thoáng liên quan số Froude $Fr = \frac{U}{\sqrt{gl}}$, và **lực cản cảm ứng** ở đầu mút cánh hữu hạn)*.

### 2.2. Công thức tính Lực cản & Cách chọn Diện tích đặc trưng $A$

$$F_D = \frac{1}{2} C_D \rho U^2 A \quad \Longleftrightarrow \quad C_D = \frac{F_D}{\frac{1}{2}\rho U^2 A}$$

- **Cách quy ước diện tích đặc trưng $A$ (rất quan trọng!):**
  - Với vật cản kiểu khối cầu, hình trụ ngang, đĩa tròn vuông góc dòng, ô tô, tàu hỏa: **$A$ là diện tích hình chiếu của vật lên mặt phẳng vuông góc với vận tốc dòng tới $U$** *(VD: khối cầu $A = \frac{\pi D^2}{4}$; hình trụ dài $b$ đặt vuông góc dòng $A = D \cdot b$)*.
  - Với tấm phẳng đặt song song dòng chảy hoặc cánh máy bay: **$A$ là diện tích mặt bằng (planform area)** $A = c \cdot b$ ($c$: dây cung cánh, $b$: sải cánh).
  - Với tàu thuyền nổi: $A$ là diện tích mặt ướt.
- **Các yếu tố ảnh hưởng đến hệ số lực cản $C_D$:**
  $$C_D = f\left(\text{Hình dạng vật},\; Re,\; Ma,\; Fr,\; \frac{\varepsilon}{l}\right)$$
  - Khi số Reynolds rất nhỏ ($Re \le 1$, dòng chảy Stokes không tách dòng): với khối cầu $C_D = \dfrac{24}{Re} \implies F_D = 3\pi \mu U D$ (tỉ lệ bậc nhất với $U$!).
  - Với vật có hình dạng lưu tuyến (giọt nước kéo dài đuôi): vùng tách dòng bị triệt tiêu tối đa nên $C_D$ nhỏ nhất ($\approx 0,04$), nhỏ hơn hàng chục lần so với trụ tròn hay đĩa phẳng cùng tiết diện chắn gió!

---

## 3. Lực Nâng ($F_L$), Cánh Máy Bay, Tấm Phẳng Nghiêng & Hiệu Ứng Magnus

$$F_L = \frac{1}{2} C_L \rho U^2 A \quad \Longleftrightarrow \quad C_L = \frac{F_L}{\frac{1}{2}\rho U^2 A}$$

### 3.1. Cơ chế tạo Lực nâng trên Cánh Máy Bay *(Đã ra CHK 251 – Câu 10)*
Khi dòng không khí chảy ổn định qua một biên dạng cánh máy bay (lưng cánh trên cong lồi hơn bụng cánh dưới, đặt ở góc tấn dương nhỏ):
- Dòng khí đi qua **mặt trên (lưng cánh)** bị tăng tốc $\implies$ **vận tốc lớn hơn** ($v_{\text{trên}} > v_{\text{dưới}}$).
- Theo định luật Bernoulli ($p + \frac{1}{2}\rho v^2 = \text{const}$): nơi vận tốc lớn hơn thì áp suất tĩnh nhỏ hơn $\implies$ **áp suất mặt trên nhỏ hơn áp suất mặt dưới** ($p_{\text{trên}} < p_{\text{dưới}}$; thông thường so với áp suất khí quyển $p_a$, ở mặt dưới có áp suất dư $p_{d,\text{dưới}} > 0$ đẩy lên, còn ở mặt trên có **áp suất âm / chân không** $p_{d,\text{trên}} < 0$ hút cánh lên!).
- Chính sự chênh lệch $p_{\text{dưới}} > p_{\text{trên}}$ tạo ra **lực nâng hướng lên**.

> [!TIP]
> **Câu thần chú khoanh trắc nghiệm Cánh máy bay trong 2 giây (CHK 251 – Câu 10):**
> - **Mặt dưới cánh:** Vận tốc **NHỎ hơn** mặt trên $\longleftrightarrow$ Áp suất **LỚN hơn** mặt trên!
> - **Mặt trên cánh:** Vận tốc **LỚN hơn** mặt dưới $\longleftrightarrow$ Áp suất **NHỎ hơn** mặt dưới!

### 3.2. Tấm Phẳng Đặt Nghiêng Góc Tấn Dương *(Đã ra CHK 252 – Câu 4)*
Xét tấm phẳng đặt nghiêng đón dòng tới vận tốc $U$: gọi $p_1$ là áp suất dư tác dụng lên **mặt dưới** (hướng vuông góc mặt tấm đẩy lên) và $p_2$ là áp suất dư tác dụng lên **mặt trên** (hướng vuông góc mặt tấm đè xuống):
- Thành phần áp lực tạo lực nâng hướng lên tỉ lệ thuận với hiệu áp suất **$(p_1 - p_2)$**.
- Với $p_1 > 0$ đã cho ở mặt dưới:
  - Khi **$p_2 < 0$** (mặt trên có áp suất hút chân không): $p_1 - p_2 = p_1 + \lvert p_2 \rvert$ đạt **LỚN NHẤT** $\implies$ lực nâng **lớn nhất**!
  - Khi **$p_2 = 0$**: $p_1 - p_2 = p_1$ (trung bình).
  - Khi **$p_2 > 0$** (mặt trên chịu áp suất dư đè ngược xuống): $p_1 - p_2$ bị trừ bớt nên **NHỎ NHẤT** $\implies$ lực nâng hướng lên **nhỏ nhất**! *(Đáp án Câu 4 Đề CHK 252)*.

### 3.3. Hiệu Ứng Magnus Trên Trụ Tròn / Quả Bóng Vừa Bay Vừa Quay *(Cực hữu ích cho cả LT & BT!)*

Khi một trụ tròn hoặc quả bóng chuyển động với vận tốc $V_0$ đồng thời tự quay với vận tốc góc $\omega$, cách xác định **hướng của lực nâng Magnus $F_L$** không bao giờ nhầm trong 3 bước:
1. **Bước 1 (Đổi hệ quy chiếu gắn với bóng):** Bóng bay sang **phải** $\implies$ dòng không khí tương đối thổi ngược sang **trái**!
2. **Bước 2 (So chiều quay ở mặt trên và mặt dưới bóng với dòng khí tương đối):**
   - Phía nào bề mặt bóng quay **CÙNG CHIỀU** với dòng khí tương đối $\implies$ không khí bị cuốn nhanh thêm $\implies$ **vận tốc lớn hơn $\to$ áp suất NHỎ HƠN**.
   - Phía đối diện quay **NGƯỢC CHIỀU** dòng khí tương đối $\implies$ dòng khí bị hãm chậm $\implies$ **vận tốc nhỏ hơn $\to$ áp suất LỚN HƠN**.
3. **Bước 3 (Kết luận chiều $F_L$):** Lực nâng Magnus luôn đẩy vật từ nơi áp suất lớn sang nơi áp suất nhỏ — tức là **HƯỚNG VỀ PHÍA BỀ MẶT QUAY CÙNG CHIỀU VỚI DÒNG KHÍ TƯƠNG ĐỐI**!
   - *Ví dụ kiểm chứng (Câu 21 Đề CHK 251):* Bóng bay từ trái sang phải $\implies$ gió tương đối thổi **từ phải sang trái**. Bóng quay **cùng chiều kim đồng hồ** $\implies$ đỉnh trên quay sang phải (ngược chiều gió), **đáy dưới quay sang trái (cùng chiều gió)** $\implies v_{\text{dưới}} > v_{\text{trên}} \implies p_{\text{dưới}} < p_{\text{trên}} \implies$ Lực nâng Magnus **hướng xuống dưới**!

---

## 4. Câu Hỏi Thực Chiến Trích Từ Đề Thi Thật

### Câu 1 (Trích Đề CHK 251 – Mã 5912, Câu 10 – 0,2đ)
Xét một cánh máy bay:
- **A.** Vận tốc khí ở mặt dưới cánh nhỏ hơn ở mặt trên, áp suất khí ở mặt dưới cánh lớn hơn ở mặt trên.
- **B.** Vận tốc khí ở mặt dưới cánh lớn hơn ở mặt trên, áp suất khí ở mặt dưới cánh lớn hơn ở mặt trên.
- **C.** Vận tốc khí ở mặt dưới cánh nhỏ hơn ở mặt trên, áp suất khí ở mặt dưới cánh nhỏ hơn ở mặt trên.
- **D.** Cả ba câu trên đều sai.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: A.**
- **Giải thích:** Để tạo lực nâng hướng lên, biên dạng cánh làm không khí chảy qua mặt trên nhanh hơn mặt dưới ($v_{\text{dưới}} < v_{\text{trên}}$). Theo phương trình Bernoulli, vận tốc càng nhỏ thì áp suất tĩnh càng lớn nên áp suất ở mặt dưới lớn hơn ở mặt trên ($p_{\text{dưới}} > p_{\text{trên}}$).
</details>

### Câu 2 (Trích Đề CHK 252 – Mã 504, Câu 4 – 0,2đ)
Tấm phẳng được đặt nghiêng so với dòng tới vận tốc $U$ như hình. Gọi $p_1$ và $p_2$ lần lượt là áp suất tác dụng lên mặt dưới và mặt trên của tấm phẳng. Nếu $p_1$ có giá trị dương, lực nâng (hướng lên) trong trường hợp nào sau đây là **nhỏ nhất**:

![Hình câu 4 đề CHK 252](../assets/de/252-4.png)

- **A.** $p_2 > 0$
- **B.** Lực nâng chỉ phụ thuộc $p_1$, không phụ thuộc $p_2$
- **C.** $p_2 = 0$
- **D.** $p_2 < 0$

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: A ($p_2 > 0$).**
- **Giải thích:** Áp suất $p_1 > 0$ ở mặt dưới đẩy tấm hướng lên, trong khi áp suất $p_2$ ở mặt trên tác dụng vuông góc mặt trên hướng xuống nên lực nâng tỉ lệ với $(p_1 - p_2)$. Khi $p_2 > 0$ thì $(p_1 - p_2)$ bị giảm đi nhiều nhất nên lực nâng hướng lên là nhỏ nhất (ngược lại khi $p_2 < 0$ thì mặt trên hút tấm lên làm lực nâng lớn nhất).
</details>

---

## 5. 📌 Công Thức Giải Bài Tập & Ghi Tờ A4 (Cheat Sheet Chương 8 — `1,0 điểm`)

> [!IMPORTANT]
> Chương 8 luôn có **01 câu Bài tập 1,0 điểm (`C8.3` – STT 18)**. Hãy chép đúng 3 mô hình tính toán chuẩn dưới đây vào tờ A4:

1. **Dạng 8.1 — Máy bay bay ngang đều / Xe chạy đều** *(CHK 252 – Câu 12)*:
   - Nhớ đổi vận tốc sang SI: **$V\text{ (m/s)} = \dfrac{V\text{ (km/h)}}{3,6}$**.
   - Công thức gốc: $F_D = \dfrac{1}{2} C_D \rho V^2 A$ ; $\quad F_L = \dfrac{1}{2} C_L \rho V^2 A$ ; $\quad$ Công suất thắng lực cản: $P_D = F_D \cdot V\text{ (W)}$.
   - **Khi máy bay khối lượng $M$ bay ngang đều:**
     $$\begin{cases} F_L = M g = \dfrac{1}{2} C_L \rho V^2 A \\ F_{\text{đẩy}} = F_D = \dfrac{1}{2} C_D \rho V^2 A \end{cases} \implies \frac{F_L}{F_D} = \frac{C_L}{C_D}$$
     *(Mẫu CHK 252 – Câu 12: $M = 50\,000\text{ kg},\; A = 150\text{ m}^2,\; \rho = 0,312\text{ kg/m}^3,\; V = \frac{558}{3,6} = 155\text{ m/s},\; C_L = 40 C_D \implies C_L = \frac{2 \times 50000 \times 9,81}{0,312 \times 155^2 \times 150} = 0,8725 \implies C_D = \frac{0,8725}{40} = \mathbf{0,0218 \approx 0,022}$).*

2. **Dạng 8.2 — Quả bóng / Trụ tròn vừa bay vừa quay (Hiệu ứng Magnus & Tra đồ thị $C_L, C_D$)** *(CHK 251 – Câu 21)*:
   - **Đổi tốc độ quay sang $\omega\text{ (rad/s)}$ (Bẫy quên nhân $2\pi$!):**
     - Đề cho $n\text{ (vòng/giây)}$: **$\omega = 2\pi n$**.
     - Đề cho $N\text{ (vòng/phút – rpm)}$: **$\omega = \dfrac{2\pi N}{60}$**.
   - Tính tỷ số tốc độ đầu mút để tra hoành độ đồ thị: **$\dfrac{r \omega}{V_0} = \dfrac{D \omega}{2 V_0}$** $\xrightarrow{\text{tra đồ thị}}$ đọc $C_L$ và $C_D$.
   - Diện tích đặc trưng $A$: **Khối cầu** $A = \dfrac{\pi D^2}{4}$ ; **Trụ tròn dài $L$** đặt ngang dòng $A = D \cdot L$.
   - **Chiều của $F_L$:** Đổi gió tương đối ngược chiều vật bay $\to$ mặt nào của bóng quay **cùng chiều gió tương đối** thì $F_L$ **hướng về phía mặt đó**!
   - *(Mẫu CHK 251 – Câu 21: bóng bàn $D = 0,03\text{ m} \Rightarrow r = 0,015\text{ m}$, bay sang phải $V_0 = 10\text{ m/s}$, quay cùng chiều KĐH $n = 425\text{ vòng/s} \implies \frac{r\omega}{V_0} = \frac{0,015 \times 2\pi \times 425}{10} \approx 4,0 \implies$ tra đồ thị $C_L = 0,5 \implies F_L = \frac{1}{2}(0,5)(1,2)(10^2)\left(\frac{\pi \cdot 0,03^2}{4}\right) = \mathbf{0,021\text{ N}}$, hướng xuống dưới!).*

3. **Dạng 8.3 — Hạt cầu đường kính $D$ rơi đều / nổi đều trong lưu chất tĩnh:**
   - Cân bằng Trọng lực – Archimedes – Lực cản:
     $$\lvert \rho_{\text{vật}} - \rho_{\text{lỏng}} \rvert g \left(\frac{\pi D^3}{6}\right) = \frac{1}{2} C_D \rho_{\text{lỏng}} U^2 \left(\frac{\pi D^2}{4}\right) \implies U = \sqrt{\frac{4 g D \lvert \rho_{\text{vật}} - \rho_{\text{lỏng}} \rvert}{3 C_D \rho_{\text{lỏng}}}}$$
   - Riêng khi chảy tầng **Stokes ($Re = \frac{U D}{\nu} \le 1$):** $C_D = \dfrac{24}{Re} \implies F_D = 3\pi \mu U D \implies U = \dfrac{(\rho_{\text{vật}} - \rho_{\text{lỏng}}) g D^2}{18 \mu}$.

---
[← Chương 7: Chuyển động phẳng có thế](07-chuyen-dong-phang-co-the.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Tổng hợp Cheat Sheet Công thức A4 →](09-cheat-sheet-cong-thuc-toan-A4.md)
