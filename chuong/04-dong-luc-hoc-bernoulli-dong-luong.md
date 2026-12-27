# Chương 4. Động Lực Học Lưu Chất: Bernoulli & Động Lượng

[← Chương 3: Động học & PT Liên tục](03-dong-hoc-va-phuong-trinh-lien-tuc.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 5: Đường ống có áp →](05-duong-ong-ton-that-va-thuy-luc.md)

> [!IMPORTANT]
> - **Chương có TỶ TRỌNG CAO trong Đề cuối kỳ (`LO.1.3`):** Gồm **02 câu Lý thuyết (Mức 2) = 0,40 điểm** + **02 câu Bài tập (Mức 3) = 2,00 điểm** (tổng cộng **2,40 / 10 điểm**!).
> - **Phần 1 (`C4.2.1` – STT 5, 0,20đ):** Phương trình vi phân chuyển động; Tích phân PT Euler; Phương trình Bernoulli cho dòng chảy *(CHK 251 – Câu 4, CHK 252 – Câu 1)*.
> - **Phần 2 (`C4.2.2` – STT 7, 0,20đ):** Phương trình biến thiên động lượng & hệ số hiệu chỉnh động lượng $\alpha_0$ *(CHK 251 – Câu 5, CHK 252 – Câu 9)*.

---

## Phần 1. Phương Trình Euler & Phương Trình Bernoulli (`C4.2.1`)

### 1.1. Phương trình vi phân chuyển động của lưu chất
- **Lưu chất thực không nén được (Phương trình Navier–Stokes):**
  $$\vec{F}_k - \frac{1}{\rho}\,\text{grad}\,p + \nu \nabla^2 \vec{u} = \frac{d\vec{u}}{dt}$$
- **Lưu chất lý tưởng ($\mu = 0 \Rightarrow \nu = 0$, Phương trình vi phân Euler):**
  $$\vec{F}_k - \frac{1}{\rho}\,\text{grad}\,p = \frac{d\vec{u}}{dt}$$

### 1.2. Tích phân PT Euler $\to$ Phương trình Bernoulli cho đường dòng (Lưu chất lý tưởng)
Dọc theo một đường dòng từ điểm $1$ đến điểm $2$:

$$z_1 + \frac{p_1}{\gamma} + \frac{u_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{u_2^2}{2g} = H = \text{const}$$

**Ý nghĩa năng lượng & hình học của 3 số hạng (đơn vị: mét cột chất lỏng `m`):**
- $z$: **Vị năng đơn vị** (độ cao hình học so với mặt chuẩn).
- $\dfrac{p}{\gamma}$: **Áp năng đơn vị** (chiều cao cột áp tĩnh). Tổng $\left(z + \dfrac{p}{\gamma}\right)$ gọi là **thế năng đơn vị** hay **cột nước đo áp** (chiều cao mực chất lỏng dâng lên trong ống Pitot tĩnh / ống đo áp piezometer).
- $\dfrac{u^2}{2g}$: **Động năng đơn vị** (cột áp vận tốc). Tổng $H = z + \dfrac{p}{\gamma} + \dfrac{u^2}{2g}$ là **năng lượng toàn phần đơn vị** (chiều cao cột nước trong ống Pitot tổng).

### 1.3. Năm Điều Kiện Bắt Buộc Để Áp Dụng PT Bernoulli Lưu Chất Lý Tưởng *(Hay bẫy nhất!)*

1. **Lưu chất lý tưởng** ($\mu = 0$, không có tổn thất ma sát).
2. **Lưu chất không nén được** ($\rho = \text{const}$).
3. **Chuyển động ỔN ĐỊNH** ($\dfrac{\partial \vec{u}}{\partial t} = \vec{0}$).
4. **Lực khối chỉ có trọng lực** ($\vec{F}_k = \vec{g}$).
5. **Áp dụng cho 2 điểm nằm trên CÙNG MỘT ĐƯỜNG DÒNG** *(ngoại trừ trường hợp dòng chảy có thế / không xoáy toàn miền thì hằng số $H$ mới bằng nhau giữa mọi đường dòng)*.

> [!WARNING]
> **Hai hệ quả cực kỳ hay ra thi từ 5 điều kiện trên:**
> - **Bẫy 1 – Chọn hệ quy chiếu (CHK 251 – Câu 4):** Khi một vật (người đạp xe, ô tô, tàu thủy, máy bay) chuyển động thẳng đều với vận tốc $V_0$ trong môi trường không khí/nước đứng yên: nếu gắn hệ quy chiếu với **mặt đất**, dòng khí quanh vật thay đổi theo thời gian tại một điểm cố định $\to$ **không ổn định**, không dùng Bernoulli chuẩn được! Phải **gắn hệ quy chiếu vào vật chuyển động** để trong hệ đó vật đứng yên và dòng lưu chất chuyển động đều, **ổn định** qua vật với vận tốc tới $V_0$.
> - **Bẫy 2 – Quan hệ áp suất trên mặt cắt vuông góc với các đường dòng thẳng, song song (CHK 252 – Câu 1):**
>   Khi các đường dòng là **các đường thẳng song song** (dòng chảy đều hoặc dòng biến đổi chậm, bán kính cong $R = \infty \Rightarrow$ gia tốc pháp tuyến $\frac{u^2}{R} = 0$), chiếu phương trình Euler lên phương pháp tuyến $n$ vuông góc với các đường dòng ta luôn có:
>   $$z_A + \frac{p_A}{\gamma} = z_B + \frac{p_B}{\gamma}$$
>   với $A, B$ là **hai điểm nằm trên cùng một mặt cắt vuông góc với các đường dòng**! Kết quả này đúng **ngay cả khi vận tốc $u_A \ne u_B$ trên hai đường dòng khác nhau** và **ngay cả khi đề chưa cho dòng ổn định**! Đừng nhầm viết công thức có cộng thêm $\frac{u^2}{2g}$ cho hai điểm nằm ở hai đường dòng khác nhau!

### 1.4. Phương trình Năng lượng (Bernoulli mở rộng) cho Toàn Dòng Lưu Chất Thực
Xét dòng chảy ổn định, không nén được giữa mặt cắt ướt (1) và mặt cắt ướt (2) (nơi dòng chảy biến đổi chậm để áp suất trên mặt cắt phân bố thủy tĩnh):

$$z_1 + \frac{p_1}{\gamma} + \frac{\alpha_1 V_1^2}{2g} + H_B = z_2 + \frac{p_2}{\gamma} + \frac{\alpha_2 V_2^2}{2g} + H_T + h_{f(1-2)}$$

- $V = Q/A$: vận tốc trung bình mặt cắt.
- $\alpha$: **hệ số hiệu chỉnh động năng (Coriolis)**: $\alpha = \dfrac{\int_A u^3\,dA}{V^3 A} \ge 1$ *(chảy tầng trong ống tròn $\alpha = 2,0$; chảy rối $\alpha \approx 1,05\text{–}1,10$, tính kỹ thuật thường lấy $\alpha \approx 1$)*.
- $H_B$: cột áp máy bơm cấp thêm cho một đơn vị trọng lượng lưu chất ($\text{m}$); công suất hữu ích của bơm $N_{hi} = \gamma Q H_B$, hiệu suất bơm $\eta = \dfrac{\gamma Q H_B}{N_{\text{trục}}}$.
- $H_T$: cột áp tuabin lấy đi; $h_{f(1-2)} = h_d + \sum h_c > 0$: tổng tổn thất năng lượng từ (1) đến (2) (dòng luôn chảy từ nơi có năng lượng cao sang nơi có năng lượng thấp khi không có bơm!).

---

<a id="phan-2-phuong-trinh-bien-thien-dong-luong-c422"></a>
## Phần 2. Phương Trình Biến Thiên Động Lượng (`C4.2.2`)

### 2.1. Công thức và Ý nghĩa từng vế *(Đã ra CHK 251 – Câu 5)*
Xét một **thể tích kiểm soát (Control Volume – CV)** cố định trong dòng chảy ổn định của lưu chất không nén được (1 cửa vào, 1 cửa ra):

$$\sum \vec{F}_{\text{ngoại lực}} = \rho Q \left(\alpha_{02}\vec{V}_2 - \alpha_{01}\vec{V}_1\right)$$

*(Tổng quát nhiều cửa: $\sum \vec{F} = \sum_{\text{ra}} \rho Q_i \alpha_{0i} \vec{V}_i - \sum_{\text{vào}} \rho Q_j \alpha_{0j} \vec{V}_j$)*.

**Ý nghĩa chính xác của từng đại lượng (bắt buộc nhớ từng chữ!):**
- $\sum \vec{F}_{\text{ngoại lực}}$: **Tổng vectơ các ngoại lực** tác dụng lên khối lưu chất nằm trong thể tích kiểm soát, bao gồm:
  1. **Lực khối** (trọng lực $\vec{G}$ của khối lưu chất trong CV).
  2. **Lực mặt** gồm: **áp lực thủy tĩnh** $\vec{P}_1, \vec{P}_2$ tại các mặt cắt vào/ra (luôn hướng **vào** CV, tính theo **áp suất dư** nếu đã trừ áp suất khí quyển bao quanh toàn bộ vật) và **phản lực $\vec{R}$ từ thành rắn tác dụng lên lưu chất** (gộp cả phản lực pháp tuyến $\vec{N}$ và lực ma sát $\vec{F}_{ms}$). *(Lưu ý: Lực do dòng chảy tác dụng lên thành ống/vòi là $\vec{F}_{\text{lưu chất} \to \text{ống}} = -\vec{R}$ theo định luật III Newton!).*
- $\rho Q \left(\alpha_{01}\vec{V}_1\right)$: **Động lượng của dòng lưu chất đi vào thể tích kiểm soát trong một đơn vị thời gian** *(thứ nguyên: $\frac{\text{kg}}{\text{s}} \cdot \frac{\text{m}}{\text{s}} = \text{kg}\cdot\text{m/s}^2 = \text{N}$ — cùng thứ nguyên với Lực!)*.
- $\rho Q \left(\alpha_{02}\vec{V}_2\right)$: **Động lượng của dòng lưu chất đi ra khỏi thể tích kiểm soát trong một đơn vị thời gian**.

### 2.2. Hệ Số Hiệu Chỉnh Động Lượng $\alpha_0$ (hay $\beta$) Theo Phân Bố Vận Tốc *(Đã ra CHK 252 – Câu 9)*

Định nghĩa hệ số hiệu chỉnh động lượng (hệ số Boussinesq, đề thi HCMUT ký hiệu là $\alpha_0$, slide đôi khi ký hiệu $\beta$):

$$\alpha_0 = \frac{\int_A u^2\,dA}{V^2 A} \ge 1$$

> [!IMPORTANT]
> **Quy tắc vàng để nhìn hình so sánh $\alpha_0$ (và cả $\alpha$) trong 3 giây (CHK 252 – Câu 9):**
> - Biểu đồ phân bố vận tốc trên mặt cắt **càng ĐỀU (phẳng như hình chữ nhật)** thì $\alpha_0$ **càng NHỎ** và đạt giá trị nhỏ nhất **$\alpha_0 = 1$** (khi mọi mũi tên vận tốc dài bằng nhau $u \equiv V$).
> - Biểu đồ phân bố vận tốc **càng KHÔNG ĐỀU (càng nhọn ở tâm, chênh lệch lớn giữa tâm và thành)** thì $\alpha_0$ **càng LỚN**!
>
> **Thứ tự chuẩn trong ống tròn:**
> $$\underbrace{\alpha_{0,\text{chảy tầng (parabol nhọn)}}}_{= \frac{4}{3} \approx 1,333} \;>\; \underbrace{\alpha_{0,\text{chảy rối (cong tù/đầy đặn)}}}_{\approx 1,02\text{–}1,05} \;>\; \underbrace{\alpha_{0,\text{phân bố đều (chữ nhật)}}}_{= 1,000}$$
> *(Tương tự với hệ số động năng Coriolis $\alpha$: chảy tầng $\alpha = 2,0 >$ chảy rối $\alpha \approx 1,05\text{–}1,10 >$ phân bố đều $\alpha = 1,0$; và trên cùng một dòng chảy không đều thì luôn có $\alpha > \alpha_0 > 1$).*

---

## 3. Câu Hỏi Thực Chiến Trích Từ Đề Thi Thật

### Câu 1 (Trích Đề CHK 252 – Mã 504, Câu 1 – 0,2đ)
Cho các điểm $A, B, C, D$ và các đường dòng của một dòng chảy như hình bên. Giả sử lưu chất lý tưởng. Lựa chọn câu đúng:

![Hình câu 1 đề CHK 252](../assets/de/252-1.png)

- **A.** $z_A + \dfrac{p_A}{\gamma} = z_B + \dfrac{p_B}{\gamma}$
- **B.** $z_A + \dfrac{p_A}{\gamma} + \dfrac{u_A^2}{2g} = z_C + \dfrac{p_C}{\gamma} + \dfrac{u_C^2}{2g}$
- **C.** $z_A + \dfrac{p_A}{\gamma} = z_C + \dfrac{p_C}{\gamma}$
- **D.** $z_A + \dfrac{p_A}{\gamma} + \dfrac{u_A^2}{2g} = z_D + \dfrac{p_D}{\gamma} + \dfrac{u_D^2}{2g}$

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: A.**
- **Giải thích:** $AB$ vuông góc với các đường dòng thẳng song song nên áp suất trên đó phân bố theo thủy tĩnh (A đúng). B, D sai: $A$ khác đường dòng với $C$ và $D$ nên không viết Bernoulli được. C: $A$ và $C$ khác cả mặt cắt lẫn đường dòng; nó chỉ đúng khi có thêm giả thiết ổn định và không nén được, mà đề không cho.
</details>

### Câu 2 (Trích Đề CHK 251 – Mã 5912, Câu 4 – 0,2đ)
Một người đạp xe chuyển động đều với vận tốc $V_0$ trong không khí tĩnh. Để áp dụng phương trình Bernoulli hợp lý, ta chọn:
- **A.** Hệ quy chiếu gắn với mặt đất, vì không khí đứng yên và dòng khí quanh người chuyển động là không ổn định.
- **B.** Hệ quy chiếu gắn với người đạp xe, vì trong hệ này không khí được xem như chuyển động đều và ổn định quanh người.
- **C.** Hệ quy chiếu gắn với không khí, vì phương trình Bernoulli áp dụng với lưu chất tĩnh.
- **D.** Hệ quy chiếu gắn với cả không khí và người, vì khi đó tốc độ tương đối giữa hai vật là bằng $0$.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: B.**
- **Giải thích:** Phương trình Bernoulli đòi hỏi dòng chảy phải **ổn định**. Gắn hệ quy chiếu vào người đạp xe (chuyển động thẳng đều $V_0$ — vẫn là hệ quy chiếu quán tính!) sẽ biến bài toán thành dòng không khí chảy ổn định qua người đứng yên với vận tốc tới $V_0$.
</details>

### Câu 3 (Trích Đề CHK 251 – Mã 5912, Câu 5 – 0,2đ)
Phương trình động lượng $\sum \vec{F} = \rho Q(\alpha_{02}\vec{V}_2 - \alpha_{01}\vec{V}_1)$, trong đó $\rho Q(\alpha_{01}\vec{V}_1)$ là:
- **A.** Tổng các ngoại lực gồm lực khối và lực mặt tác dụng lên khối lưu chất.
- **B.** Tổng các lực khối tác dụng lên khối lưu chất.
- **C.** Động lượng của dòng lưu chất đi vào thể tích kiểm soát trong một đơn vị thời gian.
- **D.** Tổng các ngoại lực gồm lực khối và lực mặt tác dụng lên một đơn vị khối lượng lưu chất.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: C.**
- **Giải thích:** $\rho Q = \frac{dm}{dt}$ là khối lượng lưu chất đi vào thể tích kiểm soát trong 1 đơn vị thời gian ($\text{kg/s}$), nhân với vận tốc $\vec{V}_1$ (và hệ số hiệu chỉnh $\alpha_{01}$) chính là **động lượng của dòng lưu chất đi vào thể tích kiểm soát trong một đơn vị thời gian**. (Phương án A là ý nghĩa của vế trái $\sum \vec{F}$).
</details>

### Câu 4 (Trích Đề CHK 252 – Mã 504, Câu 9 – 0,2đ)
Hãy so sánh hệ số hiệu chỉnh động lượng $\alpha_0$ của ba phân bố vận tốc tương ứng trên hình:

![Hình câu 9 đề CHK 252](../assets/de/252-9.png)

- **A.** $\alpha_{0,1} > \alpha_{0,2}$ &emsp; **B.** $\alpha_{0,2} > \alpha_{0,3}$ &emsp; **C.** $\alpha_{0,1} > \alpha_{0,3}$ &emsp; **D.** $\alpha_{0,3} > \alpha_{0,2}$

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: B.**
- **Giải thích:** Càng không đều thì $\alpha_0$ càng lớn. (1) đều: $\alpha_0 = 1$. (2) dạng tam giác, $u$ tăng bậc nhất từ khoảng 0: $\alpha_0 \approx \frac{4}{3}$. (3) đầy đặn: chỉ lớn hơn 1 một chút. Vậy $\alpha_{0,2} > \alpha_{0,3} > \alpha_{0,1}$ (B đúng).
</details>

---

## 4. 📌 Công Thức Giải Bài Tập & Ghi Tờ A4 (Cheat Sheet Chương 4 — `2,0 điểm`)

> [!IMPORTANT]
> Chương 4 luôn chiếm **02 câu Bài tập 1,0 điểm = 2,0 điểm**: **01 câu Phương trình Năng lượng / Bernoulli (`C4.3.1` – STT 6)** và **01 câu Phương trình Động lượng tính Lực (`C4.3.2` – STT 8)**.

### Cụm 1 (`C4.3.1` – 1,0đ): 4 Công Thức Giải Nhanh Bài Toán Bernoulli & Năng Lượng

1. **Gió bão thổi qua mái nhà / luồng khí ngang ($z_1 \approx z_2$, lưu chất lý tưởng)** *(Đề CHK 251 – Câu 13)*:
   *(Nhớ đổi $V$ từ $\text{km/h}$ chia $3,6$ ra $\text{m/s}$, kết quả $\rho V^2$ ra đơn vị $\text{Pa}$, chia $1000$ nếu đổi sang $\text{kPa}$!)*
   $$p_2 = p_1 + \frac{1}{2}\rho\left(V_1^2 - V_2^2\right)$$
   *(Mẫu CHK 251 – Câu 13: $p_1 = 88\text{ kPa},\; \rho = 1,228,\; V_1 = \frac{100}{3,6},\; V_2 = \frac{120}{3,6} \implies p_A = 88 + \frac{0,5 \times 1,228 \times (27,78^2 - 33,33^2)}{1000} = \mathbf{87,79\text{ kPa}}$).*

2. **Bình phun qua lỗ / vòi có Piston hoặc khí nén** *(Đề CHK 252 – Câu 16)*:
   - Nếu trên mặt thoáng diện tích $A_p = \frac{\pi D^2}{4}$ đậy Piston nặng $M$: áp suất dư do piston đè là $p_{0,d} = \dfrac{M g}{A_p}$.
   - Bỏ qua vận tốc hạ mặt thoáng ($D \gg d_{\text{vòi}}$), lưu lượng thực tế phun ra khí trời với hệ số lưu lượng $C_d$ (hay $\mu$):
     $$Q = C_d \cdot Q_{LT} = C_d \cdot \left(\frac{\pi d_{\text{vòi}}^2}{4}\right) \sqrt{2g\left(H + \frac{p_{0,d}}{\gamma}\right)}$$
     *(Mẫu CHK 252 – Câu 16: $M=50\text{ kg},\; D=0,5\text{ m} \implies p_{0,d} = 2498,1\text{ Pa}$; $H=0,5\text{ m},\; d=0,04\text{ m},\; C_d=0,7 \implies Q = \mathbf{3,38\text{ l/s}}$).*

3. **Lưu lượng kế ống thắt Venturi** ($A_1 > A_2$) gắn áp kế chữ U thủy ngân chênh $\Delta h$:
   $$Q = \frac{A_1 A_2}{\sqrt{A_1^2 - A_2^2}} \sqrt{2g \left(\frac{\gamma_{\text{áp kế}}}{\gamma} - 1\right)\Delta h} \qquad \left(\text{nước – thủy ngân: } \frac{\gamma_{Hg}}{\gamma} - 1 = \mathbf{12,6}\right)$$

4. **Máy bơm trong hệ thống ống** *(Đề CHK 251 – Câu 14)*:
   $$H_B = \left(z_2 + \frac{p_2}{\gamma}\right) - \left(z_1 + \frac{p_1}{\gamma}\right) + \frac{\alpha_2 V_2^2 - \alpha_1 V_1^2}{2g} + h_{f(1-2)}$$
   - Nếu nối ống chữ U thủy ngân ngay trước $(1)$ và sau bơm $(2)$: cụm $\left(z_2 + \frac{p_2}{\gamma}\right) - \left(z_1 + \frac{p_1}{\gamma}\right) = \mathbf{12,6\,h_{Hg}}$ *(nhớ cộng thêm $\frac{V_2^2 - V_1^2}{2g}$ khi $D_1 \ne D_2$!)*.
   - Công suất hữu ích: $N_B = \gamma Q H_B\text{ (W)}$ ; $\quad$ Công suất trục động cơ: $N_{\text{trục}} = \dfrac{\gamma Q H_B}{\eta}\text{ (W)}$.

---

### Cụm 2 (`C4.3.2` – 1,0đ): Quy Trình 4 Bước Giải Bài Toán Động Lượng Không Bao Giờ Sai Dấu

*(Áp dụng cho cút cong góc $\theta$, vòi phun uốn $180^\circ$ như **Đề CHK 252 – Câu 13**, ống chữ S như **Đề CHK 251 – Câu 15**)*

1. **Bước 1 (Áp lực mặt cắt luôn dùng ÁP SUẤT DƯ và HƯỚNG VÀO đoạn ống!):**
   - Tại mặt cắt $(1)$: $P_1 = p_{1,\text{dư}} \cdot A_1$ hướng **vào** mặt cắt $(1)$.
   - Tại mặt cắt $(2)$: $P_2 = p_{2,\text{dư}} \cdot A_2$ hướng **vào** mặt cắt $(2)$ *(nếu mặt cắt $(2)$ phun tự do ra không khí thì **$p_{2,\text{dư}} = 0 \implies P_2 = 0$**!)*.
2. **Bước 2 (Giả sử lực thành ống tác dụng lên nước):** Đặt $\vec{R} = (R_x, R_y)$ hướng theo chiều dương trục $Ox, Oy$.
3. **Bước 3 (Chiếu phương trình động lượng — chú ý dấu của vectơ vận tốc!):**
   $$\begin{cases} P_{1x} + P_{2x} + R_x = \rho Q \left(\alpha_{02} V_{2x} - \alpha_{01} V_{1x}\right) \\ P_{1y} + P_{2y} + G_y + R_y = \rho Q \left(\alpha_{02} V_{2y} - \alpha_{01} V_{1y}\right) \end{cases}$$
4. **Bước 4 (ĐỔI DẤU KẾT LUẬN — Bẫy mất 1,0đ nhiều nhất!):**
   Lực do **dòng chảy (nước) tác dụng lên thành ống / vòi** là phản lực ngược chiều với $\vec{R}$:
   $$\mathbf{\vec{F}_{\text{nước} \to \text{ống}} = -\vec{R} = (-R_x,\; -R_y)}$$
   - *Mẫu 1 – Vòi uốn cong $180^\circ$ phun ra khí trời (CHK 252 – Câu 13):* Dòng vào hướng sang phải $+Ox$ ($V_{1x} = +V_1,\; P_{1x} = +p_{1d}A_1$), dòng ra quay ngược sang trái $-Ox$ ($V_{2x} = -V_2,\; P_{2x} = 0$):
     $$p_{1d}A_1 + R_x = \rho Q (-V_2 - V_1) \implies F_x = -R_x = \mathbf{p_{1d}A_1 + \rho Q (V_1 + V_2)} > 0 \quad (\text{hướng sang phải!})$$
     *(Thay số: $d_1=0,3\text{ m},\; d_2=0,16\text{ m},\; p_{1d}=110\text{ kPa},\; V_1=3\text{ m/s} \implies Q=0,2121\text{ m}^3\text{/s},\; V_2=10,55\text{ m/s} \implies F_x = 7775,4 + 2872,7 = \mathbf{10\,648,2\text{ N}}$ hướng sang phải!).*
   - *Mẫu 2 – Ống chữ S cùng đường kính $D$, đầu vào và đầu ra cùng hướng $+Ox$ (CHK 251 – Câu 15):* Vì $A_1 = A_2 = A$ và $\vec{V}_1 = \vec{V}_2$ nên vế phải $\rho Q(\vec{V}_2 - \vec{V}_1) = \vec{0}$! Khi đó $p_{1d}A - p_{2d}A + R_x = 0 \implies F_x = -R_x = \mathbf{(p_{1d} - p_{2d})A}$ *(thay $p_1 - p_2 = 7\text{ m nước} = 7 \times 9810\text{ Pa},\; D = 0,1\text{ m} \implies F = \mathbf{539,33\text{ N}}$)*.

---
[← Chương 3: Động học & PT Liên tục](03-dong-hoc-va-phuong-trinh-lien-tuc.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 5: Đường ống có áp →](05-duong-ong-ton-that-va-thuy-luc.md)
