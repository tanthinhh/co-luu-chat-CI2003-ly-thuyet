# Chương 7. Chuyển Động Phẳng Có Thế (Thế Lưu)

[← Chương 6: Dòng đều trong kênh hở](06-dong-chay-deu-trong-kenh-ho.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 8: Lớp biên, Lực cản & Lực nâng →](08-lop-bien-luc-can-va-luc-nang.md)

> [!NOTE]
> - **Chuẩn đầu ra ma trận:** `LO.2.2` — Mã nội dung `C7.2` *(Lưu ý: trên đề CHK 252 ghi nhầm nhãn câu 5 là L.O.2.1 nhưng nội dung là Thế lưu Chương 7)*
> - **Trọng số Đề cuối kỳ:** **01 câu Lý thuyết (Mức 2) = 0,20 điểm** *(STT 15 trên ma trận; kèm 01 câu Bài tập 1,0đ ở STT 16)*
> - **Đề thật đã ra:** **CHK 251 – Câu 9** *(sự dịch chuyển điểm dừng của dòng đều + nguồn điểm)*, **CHK 252 – Câu 5** *(hình dạng đường dòng của lưỡng cực)*.

---

## 1. Điều Kiện Chuyển Động Có Thế, Hàm Thế $\varphi$ & Hàm Dòng $\psi$

### 1.1. Điều kiện chuyển động có thế (chuyển động không quay)
Xét dòng chảy phẳng $(x, y)$ của lưu chất lý tưởng: chuyển động là **có thế** khi và chỉ khi nó là **chuyển động không xoáy (không quay)**:

$$\vec{\omega} = \frac{1}{2}\,\text{rot}\,\vec{u} = \vec{0} \quad \Longleftrightarrow \quad \frac{\partial u_y}{\partial x} - \frac{\partial u_x}{\partial y} = 0$$

### 1.2. Bảng Đối Chiếu Hàm Thế Vận Tốc $\varphi$ vs Hàm Dòng $\psi$ *(Cẩn thận dấu trừ!)*

| Tiêu chí | **Hàm thế vận tốc $\varphi(x, y)$** | **Hàm dòng $\psi(x, y)$** |
| :--- | :--- | :--- |
| **Điều kiện tồn tại** | Chuyển động **không quay** ($\text{rot}\,\vec{u} = \vec{0}$) | Mọi dòng chảy phẳng **không nén được** ($\text{div}\,\vec{u} = 0$), **kể cả dòng có xoáy!** |
| **Vận tốc tọa độ Descartes $(x,y)$** | $u_x = \dfrac{\partial \varphi}{\partial x}$ ; &emsp; $u_y = \dfrac{\partial \varphi}{\partial y}$ | $u_x = \dfrac{\partial \psi}{\partial y}$ ; &emsp; **$u_y = -\dfrac{\partial \psi}{\partial x}$** |
| **Vận tốc tọa độ cực $(r,\theta)$** | $u_r = \dfrac{\partial \varphi}{\partial r}$ ; &emsp; $u_\theta = \dfrac{1}{r}\dfrac{\partial \varphi}{\partial \theta}$ | $u_r = \dfrac{1}{r}\dfrac{\partial \psi}{\partial \theta}$ ; &emsp; **$u_\theta = -\dfrac{\partial \psi}{\partial r}$** |
| **Họ đường mức** | $\varphi(x, y) = \text{const}$: **Đường đẳng thế** | $\psi(x, y) = \text{const}$: **Đường dòng** |
| **Phương trình Laplace** *(khi vừa không quay, vừa không nén được)* | $\nabla^2 \varphi = \dfrac{\partial^2 \varphi}{\partial x^2} + \dfrac{\partial^2 \varphi}{\partial y^2} = 0$ *(tự động thỏa nhờ $\text{div}\,\vec{u}=0$)* | $\nabla^2 \psi = \dfrac{\partial^2 \psi}{\partial x^2} + \dfrac{\partial^2 \psi}{\partial y^2} = 0$ *(chỉ thỏa Laplace khi dòng **không xoáy**!)* |
| **Ý nghĩa vật lý của hiệu 2 điểm $A, B$** | **Lưu số vận tốc:** $\Gamma_{AB} = \int_A^B \vec{u}\cdot d\vec{s} = \varphi_B - \varphi_A$ | **Lưu lượng đơn vị** (trên 1m bề dày) đi giữa 2 đường dòng: $q_{AB} = \lvert \psi_B - \psi_A \rvert$ |

- **Tính trực giao:** Trong thế lưu phẳng không nén được, họ đường đẳng thế ($\varphi = C_1$) và họ đường dòng ($\psi = C_2$) **luôn vuông góc (trực giao) với nhau** tại mọi điểm (trừ điểm dừng $\vec{u} = \vec{0}$), tạo thành lưới dòng chảy.
- **Nguyên lý chồng chập:** Vì phương trình Laplace là tuyến tính, tổng của nhiều chuyển động thế $\varphi = \varphi_1 + \varphi_2,\; \psi = \psi_1 + \psi_2$ cũng là một chuyển động thế (vận tốc cộng vectơ: $\vec{u} = \vec{u}_1 + \vec{u}_2$).

---

## 2. Bốn Chuyển Động Thế Cơ Bản *(Thuộc lòng hình dạng đường dòng & đường thế!)*

| Dạng thế lưu cơ bản | Hàm thế $\varphi$ | Hàm dòng $\psi$ | Hình dạng Đường dòng ($\psi = \text{const}$) & Đường thế ($\varphi = \text{const}$) |
| :--- | :--- | :--- | :--- |
| **1. Dòng thẳng đều ngang** vận tốc $U_0$ theo $+Ox$ | $\varphi = U_0 x = U_0 r\cos\theta$ | $\psi = U_0 y = U_0 r\sin\theta$ | • **Đường dòng:** các đường thẳng nằm ngang song song $Ox$.<br>• **Đường thế:** các đường thẳng đứng song song $Oy$. |
| **2. Nguồn điểm ($q > 0$) / Giếng hút ($q < 0$)** tại gốc $O$ *(cường độ $q$ $\text{m}^2\text{/s}$)* | $\varphi = \dfrac{q}{2\pi}\ln r$<br>$= \dfrac{q}{4\pi}\ln(x^2+y^2)$<br>*($u_r = \frac{q}{2\pi r},\; u_\theta = 0$)* | $\psi = \dfrac{q}{2\pi}\theta$<br>$= \dfrac{q}{2\pi}\arctan\dfrac{y}{x}$ | • **Đường dòng:** các **đường thẳng (tia) hướng tâm đi qua gốc $O$**.<br>• **Đường thế:** các **đường tròn đồng tâm $O$**. |
| **3. Xoáy tự do** lưu số $\Gamma$ tại gốc $O$ *(quy ước slide HCMUT: $\Gamma > 0$ ngược chiều KĐH, $u_\theta = \frac{\Gamma}{2\pi r},\; u_r = 0$)* | $\varphi = \dfrac{\Gamma}{2\pi}\theta$<br>$= \dfrac{\Gamma}{2\pi}\arctan\dfrac{y}{x}$ | $\psi = -\dfrac{\Gamma}{2\pi}\ln r$<br>$= -\dfrac{\Gamma}{4\pi}\ln(x^2+y^2)$ | *Ngược vai trò với Nguồn điểm:*<br>• **Đường dòng:** các **đường tròn đồng tâm $O$**.<br>• **Đường thế:** các **đường thẳng đi qua gốc $O$**. |
| **4. Lưỡng cực (Doublet)** moment $m_0$ dọc trục $Ox$ *(cặp nguồn + hút sát nhau)* | $\varphi = \dfrac{m_0}{2\pi}\dfrac{x}{x^2+y^2}$<br>$= \dfrac{m_0\cos\theta}{2\pi r}$ | $\psi = -\dfrac{m_0}{2\pi}\dfrac{y}{x^2+y^2}$<br>$= -\dfrac{m_0\sin\theta}{2\pi r}$ | • **Đường dòng ($\psi = C \ne 0$):** các **đường tròn đi qua $O$, tiếp xúc trục hoành $Ox$, có tâm nằm trên TRỤC TUNG $Oy$**! (Riêng $\psi = 0 \Leftrightarrow y = 0$ là **trục hoành $Ox$**!)<br>• **Đường thế ($\varphi = C \ne 0$):** các đường tròn đi qua $O$, có tâm nằm trên **trục hoành $Ox$**. |

> [!WARNING]
> **Bẫy cực độc của Lưỡng cực trong Đề CHK 252 – Câu 5:**
> Cho $\psi = -\dfrac{m_0}{2\pi}\dfrac{y}{x^2+y^2}$:
> - Đáp án A (*"đường tròn đồng tâm"*) $\rightarrow$ **SAI** (đồng tâm là xoáy tự do; các đường tròn của lưỡng cực không đồng tâm mà cùng đi qua gốc $O$, tâm chạy dọc trục $Oy$: $(0, -\frac{m_0}{4\pi C})$!).
> - Đáp án B (*"Đường dòng không $\psi = 0$ trùng với trục tung"*) $\rightarrow$ **SAI** ($\psi = 0 \Rightarrow y = 0$, mà $y = 0$ là **trục hoành $Ox$**, không phải trục tung!).
> - Đáp án C (*"Các đường dòng là những đường tròn có tâm nằm trên trục tung"*) $\rightarrow$ **ĐÚNG 100%**!

---

## 3. Ba Bài Toán Chồng Chập Thế Lưu Kinh Điển

### 3.1. Dòng đều ngang ($U > 0$) + Nguồn điểm tại gốc $O$ ($q > 0$) $\to$ Bao quanh Nửa Cố Thể Rankine *(Đã ra CHK 251 – Câu 9)*
- Hàm thế & hàm dòng: $\varphi = U r\cos\theta + \dfrac{q}{2\pi}\ln r$ ; $\quad \psi = U r\sin\theta + \dfrac{q}{2\pi}\theta$.
- **Vị trí Điểm dừng $S$** (nơi vận tốc tổng bằng $0$: $u_r = U\cos\theta + \frac{q}{2\pi r} = 0$ và $u_\theta = -U\sin\theta = 0$):
  - Vì $U > 0, q > 0$ nên $\cos\theta = -1 \implies \theta_s = \pi$ (điểm dừng nằm ở **phía thượng lưu nguồn, trên tia âm trục $Ox$**):
    $$r_s = \frac{q}{2\pi U} \quad \Longleftrightarrow \quad \mathbf{x_s = -\frac{q}{2\pi U}}, \quad y_s = 0$$
  - **Quy luật dịch chuyển điểm dừng $S$ (CHK 251 – Câu 9):**
    - Giữ $q$ không đổi, **giảm $U$** (hoặc giữ $U$ không đổi, **tăng $q$**) $\implies$ khoảng cách $r_s = \dfrac{q}{2\pi U}$ **TĂNG** $\implies$ điểm dừng **$x_s$ dịch ra xa nguồn** (về phía thượng lưu)!
    - Ngược lại, **tăng $U$** (hoặc **giảm $q$**) $\implies r_s$ giảm $\implies$ điểm dừng **$x_s$ tiến lại gần nguồn**!
- Đường dòng đi qua điểm dừng ($\psi_S = \frac{q}{2}$) tách đôi dòng nguồn và dòng tới, tạo thành biên của **nửa cố thể Rankine** có nửa bề dày tiệm cận ở hạ lưu ($x \to +\infty$) là $a = \dfrac{q}{2U}$ (tổng bề dày $2a = \dfrac{q}{U}$).

### 3.2. Dòng đều ngang ($U_0$) + Lưỡng cực ($m_0$) $\to$ Bao quanh Trụ Tròn Bán Kính $r_0$ (Không Quay)
- Bán kính trụ tròn tương đương (ứng với đường dòng $\psi = 0$): $r_0 = \sqrt{\dfrac{m_0}{2\pi U_0}} \Longleftrightarrow m_0 = 2\pi U_0 r_0^2$.
- Hàm thế & hàm dòng ngoài mặt trụ ($r \ge r_0$):
  $$\varphi = U_0 r\cos\theta\left(1 + \frac{r_0^2}{r^2}\right) \qquad ; \qquad \psi = U_0 r\sin\theta\left(1 - \frac{r_0^2}{r^2}\right)$$
- **Phân bố vận tốc & áp suất ngay trên mặt trụ ($r = r_0$):**
  - Vận tốc pháp tuyến $u_r = 0$, vận tốc tiếp tuyến $u_\theta = -2 U_0 \sin\theta$.
  - **Hai điểm dừng** trước và sau trụ ($\theta = 0$ và $\theta = \pi$): $u_\theta = 0$, áp suất đạt **cực đại** $p_{\max} = p_0 + \frac{1}{2}\rho U_0^2$ ($C_p = +1$).
  - **Đỉnh trên và đáy dưới trụ** ($\theta = \pm\frac{\pi}{2}$): tốc độ đạt **cực đại** $\lvert u_\theta \rvert_{\max} = \mathbf{2 U_0}$, áp suất đạt **cực tiểu** $p_{\min} = p_0 - \frac{3}{2}\rho U_0^2$ ($C_p = -3$).
  - Hệ số áp suất $C_p = \dfrac{p_s - p_0}{\frac{1}{2}\rho U_0^2} = 1 - 4\sin^2\theta$ **đối xứng hoàn toàn** cả trước–sau lẫn trên–dưới $\implies$ **Lực cản $F_x = 0$ và Lực nâng $F_y = 0$** (*Nghịch lý D'Alembert* của lưu chất lý tưởng!).

### 3.3. Dòng chảy bao quanh Trụ Tròn kết hợp Xoáy Tự Do lưu số $\Gamma$
- Vận tốc tiếp tuyến trên bề mặt trụ ($r = r_0$):
  $$u_\theta = -2 U_0 \sin\theta + \frac{\Gamma}{2\pi r_0}$$
- **Số điểm dừng trên mặt trụ** ($\sin\theta_s = \dfrac{\Gamma}{4\pi r_0 U_0}$):
  - $\lvert \Gamma \rvert < 4\pi r_0 U_0$: có **2 điểm dừng** trên mặt trụ (dịch chuyển cùng về nửa trên hoặc nửa dưới).
  - $\lvert \Gamma \rvert = 4\pi r_0 U_0$: chập lại còn **1 điểm dừng duy nhất** tại $\theta = \pi/2$ (hoặc $-\pi/2$).
  - $\lvert \Gamma \rvert > 4\pi r_0 U_0$: **không có điểm dừng trên mặt trụ** (điểm dừng tách ra nằm ngoài dòng chảy!).
- **Định lý Kutta – Joukowski (Lực tác dụng lên trụ dài $L$):**
  - Lực cản theo phương dòng tới vẫn bằng không: **$F_x = 0$**.
  - Xuất hiện **lực nâng vuông góc với dòng tới** (theo quy ước $\Gamma > 0$ ngược chiều kim đồng hồ thì mặt dưới nhanh hơn mặt trên nên lực hướng xuống $F_y = -\rho U_0 \Gamma L$; nếu quay cùng chiều kim đồng hồ $\Gamma < 0$ thì mặt trên nhanh hơn mặt dưới nên lực nâng hướng lên!):
    $$\lvert F_y \rvert = \rho U_0 \lvert \Gamma \rvert L$$

---

## 4. Câu Hỏi Thực Chiến Trích Từ Đề Thi Thật

### Câu 1 (Trích Đề CHK 252 – Mã 504, Câu 5 – 0,2đ)
Hàm dòng của một lưỡng cực có phương trình $\psi = -\dfrac{m_0}{2\pi}\dfrac{y}{x^2 + y^2}$ với $m_0$ là moment lưỡng cực. Lựa chọn phát biểu đúng:
- **A.** Các đường dòng là những đường tròn đồng tâm.
- **B.** Đường dòng không ($\psi = 0$) trùng với trục tung.
- **C.** Các đường dòng là những đường tròn có tâm nằm trên trục tung.
- **D.** Các đường dòng là những đường thẳng đi qua tâm.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: C.**
- **Giải thích:** Với $\psi = C \ne 0$, biến đổi $x^2 + y^2 + \frac{m_0}{2\pi C}y = 0 \Leftrightarrow x^2 + \left(y + \frac{m_0}{4\pi C}\right)^2 = \left(\frac{m_0}{4\pi C}\right)^2$ là họ các đường tròn đi qua gốc tọa độ có tâm $\left(0, -\frac{m_0}{4\pi C}\right)$ nằm trên **trục tung $Oy$**. (Riêng $\psi = 0 \Rightarrow y = 0$ là trục hoành $Ox$ nên B sai).
</details>

### Câu 2 (Trích Đề CHK 251 – Mã 5912, Câu 9 – 0,2đ)
Xét một thế lưu là tổng của dòng đều có vận tốc $U > 0$ theo trục $+x$ và nguồn điểm cường độ $q > 0$ đặt tại gốc tọa độ $O$. Gọi tọa độ điểm dừng là $(x_s, y_s)$. Giữ $q$ không đổi và giảm $U$ (hướng và hệ trục giữ nguyên). Nhận định nào đúng về sự dịch chuyển của điểm dừng?
- **A.** Vị trí $x_s$ không đổi.
- **B.** Vị trí $x_s$ phụ thuộc góc $\theta$ nên không kết luận được.
- **C.** $x_s$ tiến về phía nguồn.
- **D.** $x_s$ dịch ra xa nguồn.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: D.**
- **Giải thích:** Điểm dừng nằm trên tia $-Ox$ tại $x_s = -\frac{q}{2\pi U}$ (cách nguồn một khoảng $r_s = \frac{q}{2\pi U}$). Khi giữ $q$ không đổi và giảm $U$ thì $r_s$ tăng lên, nghĩa là điểm dừng $x_s$ dịch chuyển ra xa nguồn về phía thượng lưu.
</details>

---

## 5. 📌 Công Thức Giải Bài Tập & Ghi Tờ A4 (Cheat Sheet Chương 7 — `1,0 điểm`)

> [!IMPORTANT]
> Chương 7 luôn có **01 câu Bài tập 1,0 điểm (`C7.3` – STT 16)**. Ghi gọn 3 công thức tính toán dưới đây vào tờ A4 để bấm máy không bao giờ sai dấu:

1. **Dạng 7.1 — Tính Lưu lượng đơn vị $q$ ($\text{m}^3\text{/s/m}$) từ $\varphi$ hoặc $\psi$** *(CHK 251 – Câu 20)*:
   - Nếu biết hàm dòng $\psi$ tại 2 biên vách / 2 điểm $A, B$: **$q = \lvert \psi_B - \psi_A \rvert$**.
   - Nếu cho hàm thế $\varphi(r, \theta)$ chảy qua góc mở $\alpha$ (rad): tính $u_r = \dfrac{\partial \varphi}{\partial r}$, lưu lượng qua cung tròn bán kính $r$ là:
     $$q = \int_{\theta_1}^{\theta_2} \lvert u_r \rvert \cdot r\,d\theta$$
     *(Mẫu CHK 251 – Câu 20: khe nêm góc $\alpha = \frac{\pi}{6}$, $\varphi(r) = -2\ln r \implies u_r = -\frac{2}{r} \implies q = \int_0^{\pi/6} \frac{2}{r} \cdot r\,d\theta = 2 \cdot \frac{\pi}{6} = \mathbf{\frac{\pi}{3}\text{ m}^3\text{/s/m}}$).*

2. **Dạng 7.2 — Cộng Vận Tốc Chồng Chập Tại Điểm $M(x, y)$ Bất Kỳ (Dùng Descartes khỏi lo nhầm góc!)** *(CHK 252 – Câu 17)*:
   Với tâm nguồn / giếng / xoáy đặt tại $(x_0, y_0)$, đặt $\Delta x = x - x_0,\; \Delta y = y - y_0,\; r^2 = \Delta x^2 + \Delta y^2$:
   - **Dòng đều** vận tốc $U_0$ theo trục $+Ox$: $\quad u_x = U_0$ ; $\quad u_y = 0$ *(nếu nghiêng góc $\alpha$: $u_x = U_0\cos\alpha,\; u_y = U_0\sin\alpha$)*.
   - **Nguồn điểm ($q > 0$) / Giếng hút ($q < 0$):** $\quad u_x = \dfrac{q}{2\pi}\dfrac{\Delta x}{r^2}$ ; $\quad u_y = \dfrac{q}{2\pi}\dfrac{\Delta y}{r^2}$.
   - **Xoáy tự do $\Gamma$** *(quy ước ĐHBK: xoáy dương $\Gamma > 0$ quay ngược chiều kim đồng hồ)*:
     $$u_x = -\frac{\Gamma}{2\pi}\frac{\Delta y}{r^2} \qquad ; \qquad u_y = +\frac{\Gamma}{2\pi}\frac{\Delta x}{r^2}$$
   - **Lưỡng cực $m_0$** dọc $+Ox$: $\quad u_x = -\dfrac{m_0}{2\pi}\dfrac{\Delta x^2 - \Delta y^2}{r^4}$ ; $\quad u_y = -\dfrac{m_0}{2\pi}\dfrac{2\Delta x \Delta y}{r^4}$.
   - Cộng đại số $U_x = \sum u_x,\; U_y = \sum u_y \implies$ độ lớn vận tốc **$V_M = \sqrt{U_x^2 + U_y^2}$**.
   - *(Mẫu CHK 252 – Câu 17: dòng đều $U_0 = 1\text{ m/s}$ + xoáy dương $\Gamma = 6\pi$ tại $(0,0)$, xét điểm $M(0, 2) \implies \Delta x = 0,\; \Delta y = 2,\; r^2 = 4 \implies U_x = 1 - \frac{6\pi}{2\pi}\cdot\frac{2}{4} = -0,5\text{ m/s},\; U_y = 0 \implies V_M = \mathbf{0,50\text{ m/s}}$).*

3. **Dạng 7.3 — Tìm Áp suất trong Thế lưu & Lực trên Trụ tròn:**
   - Vì thế lưu ổn định không xoáy nên **Bernoulli áp dụng giữa 2 điểm bất kỳ toàn miền** (bỏ qua trọng lực khí/mặt ngang):
     $$p_M + \frac{1}{2}\rho V_M^2 = p_\infty + \frac{1}{2}\rho U_0^2 \implies p_M - p_\infty = \frac{1}{2}\rho\left(U_0^2 - V_M^2\right)$$
   - Trên mặt trụ tròn bán kính $r_0$ có xoáy $\Gamma$: $V_s = \left\lvert -2U_0\sin\theta + \dfrac{\Gamma}{2\pi r_0} \right\rvert$ ; lực cản $F_x = 0$, lực nâng Kutta – Joukowski $\lvert F_y \rvert = \rho U_0 \lvert\Gamma\rvert L$.

---
[← Chương 6: Dòng đều trong kênh hở](06-dong-chay-deu-trong-kenh-ho.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 8: Lớp biên, Lực cản & Lực nâng →](08-lop-bien-luc-can-va-luc-nang.md)
