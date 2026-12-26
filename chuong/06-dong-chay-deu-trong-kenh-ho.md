# Chương 6. Dòng Chảy Đều Trong Kênh Hở

[← Chương 5: Đường ống có áp](05-duong-ong-ton-that-va-thuy-luc.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 7: Chuyển động phẳng có thế →](07-chuyen-dong-phang-co-the.md)

> [!NOTE]
> - **Chuẩn đầu ra ma trận:** `LO.2.1` — Mã nội dung `C6.2`
> - **Trọng số Đề cuối kỳ:** **01 câu Lý thuyết (Mức 2) = 0,20 điểm** *(STT 13 trên ma trận; kèm 01 câu Bài tập 1,0đ ở STT 14)*
> - **Trọng tâm số 1:** Gần như **100% các đề cuối kỳ** đều hỏi phần **Mặt cắt lợi nhất về mặt thủy lực**!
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

## 3. Mặt Cắt Có Lợi Nhất Về Mặt Thủy Lực *(Trọng Tâm 100% Đề Thi!)*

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
[← Chương 5: Đường ống có áp](05-duong-ong-ton-that-va-thuy-luc.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 7: Chuyển động phẳng có thế →](07-chuyen-dong-phang-co-the.md)
