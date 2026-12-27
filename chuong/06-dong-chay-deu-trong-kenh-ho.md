# Chương 6. Dòng Chảy Đều Trong Kênh Hở

[← Chương 5: Đường ống có áp](05-duong-ong-ton-that-va-thuy-luc.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 7: Chuyển động phẳng có thế →](07-chuyen-dong-phang-co-the.md)

> [!NOTE]
> - **Chuẩn đầu ra ma trận:** `LO.2.1` — Mã nội dung `C6.2`
> - **Trọng số Đề cuối kỳ:** **01 câu Lý thuyết (Mức 2) = 0,20 điểm** *(STT 13 trên ma trận; kèm 01 câu Bài tập 1,0đ ở STT 14)*
> - **Trọng tâm số 1:** Cả 2 đề CHK 251 và 252 đều hỏi phần **Mặt cắt lợi nhất về mặt thủy lực**!
> - **Đề thật đã ra:** **CHK 251 – Câu 8** *(quan hệ $R = h/2$ của kênh hình thang lợi nhất)*, **CHK 252 – Câu 10** *(định nghĩa mặt cắt lợi nhất về thủy lực)*.

---

## 1. Điều Kiện & Tính Chất Của Dòng Chảy Đều Trong Kênh Hở

Khác với dòng chảy có áp trong ống kín, dòng chảy trong **kênh hở** (sông, kênh tưới, cống thoát nước chảy không đầy) có **mặt thoáng tự do** tiếp xúc với khí quyển ($p = p_a \Rightarrow p_d = 0$ trên toàn mặt thoáng).

### 1.1. Bốn điều kiện cần để hình thành dòng chảy đều
1. Kênh phải là **kênh lăng trụ** (hình dạng mặt cắt ngang và hệ số mái dốc $m$ không đổi dọc theo chiều dài kênh) và lưu lượng $Q = \text{const}$ (không có dòng nhập/tách dọc đường).
2. **Hệ số nhám $n$** không đổi dọc kênh.
3. **Độ dốc đáy kênh $i$** không đổi và phải là kênh **dốc thuận ($i > 0$)** *(vì trọng lực theo phương dòng chảy phải cân bằng với lực cản ma sát thành kênh; kênh đáy bằng $i = 0$ hoặc dốc nghịch $i < 0$ không thể có dòng chảy đều!)*.
4. **Chiều dài kênh $L$ đủ dài** để dòng chảy ổn định khỏi ảnh hưởng của điều kiện biên hai đầu.

### 1.2. Các tính chất đặc trưng của dòng chảy đều
- Độ sâu dòng đều $h_0$, diện tích mặt cắt ướt $A$, chu vi ướt $P$, bán kính thủy lực $R = A/P$, vận tốc trung bình $V$ và biểu đồ phân bố vận tốc **không đổi tại mọi mặt cắt dọc kênh**.
- **Ba đường song song nhau:** **Đường năng // Đường mặt thoáng (đường đo áp) // Đáy kênh**, nghĩa là:
  $$J = J_p = i = \sin\theta \approx \tan\theta$$
  *(Độ dốc thủy lực $J$ bằng độ dốc mặt thoáng $J_p$ và bằng độ dốc đáy kênh $i$)*.
- Áp suất trên mặt cắt ngang kênh chảy đều (khi độ dốc nhỏ) phân bố theo quy luật thủy tĩnh.

---

## 2. Đặc Trưng Hình Học & Công Thức Chezy – Manning

### 2.1. Bảng đặc trưng hình học mặt cắt ướt (không tính mặt thoáng vào $P$!)

| Loại mặt cắt kênh | Bề rộng mặt thoáng $B$ | Diện tích ướt $A$ | Chu vi ướt $P$ |
| :--- | :---: | :---: | :---: |
| **Hình thang cân** *(đáy $b$, sâu $h$, hệ số mái $m = \cot\varphi$)* | $b + 2mh$ | $(b + mh)h$ | $b + 2h\sqrt{1 + m^2}$ |
| **Hình chữ nhật** ($m = 0$) | $b$ | $b h$ | $b + 2h$ |
| **Hình tam giác cân** ($b = 0$) | $2mh$ | $m h^2$ | $2h\sqrt{1 + m^2}$ |
| **Cống tròn đường kính $D$** *(góc ở tâm $2\theta$ rad, $\cos\theta = 1 - \frac{2h}{D}$)* | $2\sqrt{h(D - h)} = D\sin\theta$ | $\dfrac{D^2}{8}(2\theta - \sin 2\theta)$ | $D\theta$ *(chảy đầy $2\theta = 2\pi \Rightarrow R = D/4$; chảy nửa cống $2\theta = \pi \Rightarrow R = D/4$!)* |

### 2.2. Hệ công thức Chezy – Manning cho dòng đều
- **Vận tốc trung bình (Chezy):** $V = C\sqrt{R i}$ với hệ số Chezy tính theo **Manning**: $C = \dfrac{1}{n} R^{1/6}$.
- **Công thức Manning (dùng trực tiếp nhiều nhất):**
  $$V = \frac{1}{n} R^{2/3} \sqrt{i} \qquad ; \qquad Q = V \cdot A = \frac{1}{n} A R^{2/3} \sqrt{i} = K \sqrt{i}$$
  trong đó $K = A C \sqrt{R} = \dfrac{1}{n} A R^{2/3}$ gọi là **môđun lưu lượng** ($\text{m}^3\text{/s}$).

---

## 3. Mặt Cắt Có Lợi Nhất Về Mặt Thủy Lực *(cả 2 đề đều hỏi)*

Xuất phát từ $Q = \dfrac{1}{n} A R^{2/3} \sqrt{i} = \dfrac{1}{n} \dfrac{A^{5/3}}{P^{2/3}} \sqrt{i}$ (với $n, i$ đã cho):

### 3.1. Hai cách phát biểu tương đương về định nghĩa *(Đã ra CHK 252 – Câu 10)*
1. **Khi cố định diện tích mặt cắt ướt $A = \text{const}$:** Kênh có mặt cắt lợi nhất về thủy lực là kênh có:
   - **Chu vi ướt $P$ NHỎ NHẤT** ($P \to \min$) $\Longleftrightarrow$ **Bán kính thủy lực $R = \frac{A}{P}$ LỚN NHẤT** ($R \to \max$)
   - $\Longleftrightarrow$ **Vận tốc trung bình $V$ LỚN NHẤT** và **Lưu lượng $Q$ LỚN NHẤT** ($Q \to \max$)!
2. **Ngược lại, khi cố định lưu lượng cần dẫn $Q = \text{const}$:** Kênh có mặt cắt lợi nhất về thủy lực là kênh có **diện tích mặt cắt ướt $A$ NHỎ NHẤT** ($A \to \min$) và **chu vi ướt $P$ NHỎ NHẤT** (tiết kiệm khối lượng đất đào và vật liệu lát mái).

> [!TIP]
> **Hai nhận xét định tính cực hay hỏi:**
> - Trong tất cả các hình học phẳng thông dụng có cùng diện tích $A$ (nửa hình tròn, hình thang, chữ nhật, tam giác...), mặt cắt **NỬA HÌNH TRÒN** (ứng với đường kính nằm trên mặt thoáng, $h = r_0 = D/2$) có chu vi ướt nhỏ nhất nên là **mặt cắt có lợi nhất tuyệt đối về mặt thủy lực**!
> - Mặt cắt có lợi nhất về mặt thủy lực **chưa hẳn là mặt cắt có lợi nhất về mặt kinh tế** (vì kênh có thể quá sâu gây khó thi công, sạt lở mái hoặc gặp mực nước ngầm).

### 3.2. Công thức Vàng cho Kênh Hình Thang Lợi Nhất Thủy Lực *(Đã ra CHK 251 – Câu 8)*

Khi hệ số mái dốc $m = \cot\varphi$ đã cố định (do điều kiện ổn định mái đất), cực tiểu hóa $P$ với $A = \text{const}$ cho ta:

1. **Tỉ số bề rộng đáy / độ sâu lợi nhất ($\beta_{\ln}$):**
   $$\beta_{\ln} = \frac{b}{h} = 2\left(\sqrt{1 + m^2} - m\right)$$
   *(Mẹo nhớ trường hợp riêng: Với **kênh hình chữ nhật** $m = 0 \implies \frac{b}{h} = 2 \Longleftrightarrow \mathbf{b = 2h}$, tức bề rộng bằng gấp đôi chiều sâu — chính là nửa hình vuông ngoại tiếp nửa đường tròn!).*

2. **Bán kính thủy lực của mặt cắt lợi nhất ($R_{\ln}$):**
   $$\mathbf{R_{\ln} = \frac{h}{2}}$$

> [!IMPORTANT]
> **Con số kỳ diệu $R_{\ln} = \dfrac{h}{2}$ (CHK 251 – Câu 8):**
> Dù hệ số mái dốc $m$ bằng bao nhiêu đi nữa:
> - Kênh **hình thang** lợi nhất về thủy lực: **$R_{\ln} = \dfrac{h}{2}$**
> - Kênh **hình chữ nhật** lợi nhất về thủy lực ($b = 2h$): $R_{\ln} = \dfrac{2h^2}{2h + 2h} =$ **$\dfrac{h}{2}$**
> - Kênh **nửa hình tròn** ($D = 2h$): $R_{\ln} = \dfrac{\pi h^2 / 2}{\pi h} =$ **$\dfrac{h}{2}$**
> *(Ngoại lệ duy nhất: kênh **tam giác** lợi nhất ứng với góc ở đỉnh vuông $m = 1$ thì $R_{\ln} = \frac{h}{2\sqrt{2}}$).*

---

## 4. Câu Hỏi Thực Chiến Trích Từ Đề Thi Thật

### Câu 1 (Trích Đề CHK 252 – Mã 504, Câu 10 – 0,2đ)
Trong các kênh dẫn lăng trụ, kênh có mặt cắt lợi nhất về thủy lực là kênh (chọn câu đúng):
- **A.** Cùng có diện tích mặt cắt ướt như những kênh khác nhưng có lưu lượng nhỏ nhất.
- **B.** Cùng có diện tích mặt cắt ướt như những kênh khác nhưng có lưu lượng lớn nhất.
- **C.** Cùng có diện tích mặt cắt ướt như những kênh khác nhưng có vận tốc nhỏ nhất.
- **D.** Cùng có diện tích mặt cắt ướt như những kênh khác nhưng có chu vi ướt lớn nhất.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: B.**
- **Giải thích:** Cùng diện tích mặt cắt ướt $A$, mặt cắt lợi nhất về thủy lực có chu vi ướt $P$ **nhỏ nhất**, dẫn đến bán kính thủy lực $R = A/P$ **lớn nhất**, vận tốc $V$ **lớn nhất** và **lưu lượng $Q$ lớn nhất**.
</details>

### Câu 2 (Trích Đề CHK 251 – Mã 5912, Câu 8 – 0,2đ)
Đối với kênh hình thang lợi nhất về mặt thủy lực, mối quan hệ giữa bán kính thủy lực $R$ và độ sâu dòng đều $h$ được xác định như thế nào?
- **A.** $R = h$ &emsp; **B.** $R = \dfrac{2h}{3}$ &emsp; **C.** $R = \dfrac{h}{3}$ &emsp; **D.** $R = \dfrac{h}{2}$

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: D ($R = \dfrac{h}{2}$).**
- **Giải thích:** Thay $\beta_{\ln} = \frac{b}{h} = 2(\sqrt{1+m^2}-m)$ vào $R = \frac{(\beta + m)h}{\beta + 2\sqrt{1+m^2}} = \frac{(2\sqrt{1+m^2}-m)h}{4\sqrt{1+m^2}-2m} = \frac{h}{2}$.
</details>

---

## 5. 📌 Công Thức Giải Bài Tập & Ghi Tờ A4 (Cheat Sheet Chương 6 — `1,0 điểm`)

> [!IMPORTANT]
> Chương 6 luôn có **01 câu Bài tập 1,0 điểm (`C6.3` – STT 14)**. Dưới đây là 4 dạng bài tập toán phủ kín toàn bộ đề thi:

1. **Dạng 6.1 — Kênh hình thang cân cho $b, h, m$ (hoặc cho $b, B, h$ như CHK 251 – Câu 19):**
   - Nếu đề cho đáy nhỏ $b$, mặt thoáng $B$, chiều sâu $h$: hệ số mái dốc $m = \dfrac{B - b}{2h}$.
   - Diện tích ướt: $A = (b + mh)h = \dfrac{b + B}{2}h$.
   - Chu vi ướt: $P = b + 2h\sqrt{1 + m^2} = b + 2\sqrt{h^2 + \left(\dfrac{B - b}{2}\right)^2}$ ; $\quad$ Bán kính thủy lực: $R = \dfrac{A}{P}$.
   - Lưu lượng Manning: $Q = \dfrac{1}{n} A R^{2/3} \sqrt{i}$.
   - **Nếu biết $Q$, hỏi độ giảm cao độ mặt thoáng / đáy kênh trên chiều dài $L$** *(CHK 251 – Câu 19, $L = 1\text{ km} = 1000\text{ m}$)*:
     $$i = \left(\frac{n Q}{A R^{2/3}}\right)^2 \qquad \Longrightarrow \qquad \Delta z = i \cdot L$$

2. **Dạng 6.2 — Kênh mặt cắt ghép (Đáy nửa tròn bán kính $r$ + Hai vách đứng cao $h_1$ như CHK 251 – Câu 18):**
   - *(Cẩn thận nhìn mũi tên bán kính $r$ từ tâm ra cung tròn: bề rộng kênh là $B = 2r$!)*
   - Diện tích ướt: $A = \dfrac{1}{2}\pi r^2 + (2r) \cdot h_1$.
   - Chu vi ướt *(chỉ tính thành rắn tiếp xúc nước, KHÔNG cộng mặt thoáng và đường chia giả ở giữa!)*: $P = \pi r + 2 h_1 \implies R = \dfrac{A}{P} \implies Q = \dfrac{1}{n} A R^{2/3}\sqrt{i}$.

3. **Dạng 6.3 — Tìm độ sâu dòng đều $h_0$ khi biết $Q, b, m, n, i$ (Bấm `SHIFT SOLVE` không cần lập bảng thử dần!):**
   Nhập thẳng ẩn $X = h_0$ vào CASIO:
   $$\frac{\left[(b + m X) X\right]^{5/3}}{\left(b + 2 X \sqrt{1 + m^2}\right)^{2/3}} - \frac{n Q}{\sqrt{i}} = 0 \xrightarrow{\text{SHIFT SOLVE (X = 1)}} h_0$$

4. **Dạng 6.4 — Thiết kế kênh hình thang lợi nhất thủy lực khi cho trước $A$ và $m$** *(CHK 252 – Câu 14)*:
   - Tính tỉ số lợi nhất: $\beta_{\ln} = \dfrac{b}{h} = 2\left(\sqrt{1 + m^2} - m\right)$ *(kênh chữ nhật $m = 0 \implies \beta_{\ln} = 2$)*.
   - Tính độ sâu & bề rộng đáy để đạt $Q_{\max}$:
     $$h_{\ln} = \sqrt{\frac{A}{\beta_{\ln} + m}} \qquad ; \qquad b_{\ln} = \beta_{\ln} \cdot h_{\ln} \qquad ; \qquad R_{\ln} = \frac{h_{\ln}}{2}$$
     *(Mẫu CHK 252 – Câu 14: $m = 1,5,\; A = 25\text{ m}^2 \implies \beta_{\ln} = 0,60555 \implies h_{\ln} = \sqrt{\frac{25}{0,60555 + 1,5}} = 3,446\text{ m} \implies b_{\ln} = \mathbf{2,09\text{ m}}$).*

---
[← Chương 5: Đường ống có áp](05-duong-ong-ton-that-va-thuy-luc.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 7: Chuyển động phẳng có thế →](07-chuyen-dong-phang-co-the.md)
