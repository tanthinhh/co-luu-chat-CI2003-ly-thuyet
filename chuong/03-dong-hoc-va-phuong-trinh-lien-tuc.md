# Chương 3. Động Học Lưu Chất & Phương Trình Liên Tục

[← Chương 2: Tĩnh học lưu chất](02-tinh-hoc-luu-chat.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 4: Động lực học (Bernoulli & Động lượng) →](04-dong-luc-hoc-bernoulli-dong-luong.md)

> [!NOTE]
> - **Chuẩn đầu ra ma trận:** `LO.1.3` — Mã nội dung `C3.2.2` *(kết hợp `C3.2.1`)*
> - **Trọng số Đề cuối kỳ:** **01 câu Lý thuyết (Mức 2) = 0,20 điểm** *(STT 4 trên ma trận — 2 đề gần nhất xoay quanh nhận diện trường vận tốc & Phương trình liên tục!)*
> - **Đề thật đã ra:** **CHK 251 – Câu 3** *(nhận diện trường vận tốc Euler, 2D, ổn định, không nén được)*, **CHK 252 – Câu 2** *(phương trình liên tục cho lưu chất nén được chuyển động ổn định)*.

---

## 1. Hai Phương Pháp Mô Tả Chuyển Động Lưu Chất (`C3.2.1`)

| Tiêu chí | Phương pháp LAGRANGE | Phương pháp EULER *(dùng chủ yếu)* |
| :--- | :--- | :--- |
| **Ý tưởng cốt lõi** | Đi theo **từng phần tử lưu chất riêng biệt** (đánh dấu tọa độ ban đầu $x_0, y_0, z_0$) và ghi nhận quỹ đạo của nó theo thời gian $t$. | Đứng tại **các điểm cố định trong không gian** $(x, y, z)$ và quan sát các thông số vận tốc, áp suất của lưu chất chảy qua đó theo thời gian $t$. |
| **Biến độc lập** | $(x_0, y_0, z_0, t)$ — biến Lagrange | $(x, y, z, t)$ — tọa độ không gian & thời gian |
| **Cách nhận diện nhanh trong đề** | Cho tọa độ theo thời gian: $x = f(x_0, t),\; y = g(y_0, t)$ | Cho trường vận tốc theo tọa độ: $\vec{u} = u_x(x,y,z,t)\vec{i} + u_y(x,y,z,t)\vec{j} + \dots$ |

> [!TIP]
> **Mẹo giải nhanh dạng đề CHK 251 – Câu 3:** Cứ thấy đề cho biểu thức vận tốc dạng $\vec{u} = 3(x^2 - y^2)\vec{i} - 6xy\vec{j}$ (chứa $x, y, z$) thì **đó là mô tả theo phương pháp EULER**, bất kỳ đáp án nào ghi "phương pháp Lagrange" là loại ngay!

### Gia tốc toàn phần (Đạo hàm chất điểm Euler)
Trong phương pháp Euler, gia tốc của phần tử lưu chất gồm **gia tốc cục bộ** (do thay đổi theo thời gian tại một điểm) cộng với **gia tốc đối lưu** (do di chuyển sang điểm khác có vận tốc khác):

$$\vec{a} = \frac{d\vec{u}}{dt} = \underbrace{\frac{\partial \vec{u}}{\partial t}}_{\text{cục bộ}} + \underbrace{\left(u_x \frac{\partial \vec{u}}{\partial x} + u_y \frac{\partial \vec{u}}{\partial y} + u_z \frac{\partial \vec{u}}{\partial z}\right)}_{\text{đối lưu}}$$

*(Vì có gia tốc đối lưu nên ngay cả trong **chuyển động ổn định** $\frac{\partial \vec{u}}{\partial t} = \vec{0}$, nếu dòng không đều như ống thắt hẹp thì phần tử lưu chất **vẫn có gia tốc** $\vec{a} \ne \vec{0}$!).*

---

## 2. Phân Loại Dòng Chảy & Các Khái Niệm Thông Số Dòng Chảy

### 2.1. Cách đọc nhanh tính chất từ biểu thức $\vec{u}(x, y, z, t)$
1. **Ổn định (dừng) vs Không ổn định:**
   - **Ổn định (Steady):** Biểu thức $\vec{u}$ **không chứa biến thời gian $t$** ($\frac{\partial \vec{u}}{\partial t} = \vec{0}$).
   - **Không ổn định (Unsteady):** Biểu thức $\vec{u}$ **có chứa $t$** ($\frac{\partial \vec{u}}{\partial t} \ne \vec{0}$).
2. **Số chiều chuyển động (1D, 2D, 3D):** Đếm số tọa độ không gian độc lập mà trường vận tốc phụ thuộc (ví dụ $\vec{u} = u(x,y)\vec{i} + v(x,y)\vec{j}$ là chuyển động **phẳng / 2 chiều**).
3. **Đều vs Không đều:** Chuyển động đều có vận tốc không đổi dọc theo đường dòng ($\vec{u}$ như nhau tại các mặt cắt dọc dòng chảy).
4. **Đường dòng vs Quỹ đạo:**
   - **Đường dòng (Streamline):** Đường cong tại một thời điểm cố định nhận vectơ vận tốc tại mọi điểm làm tiếp tuyến:
     $$\frac{dx}{u_x} = \frac{dy}{u_y} = \frac{dz}{u_z}$$
   - **Quỹ đạo (Pathline):** Vết đi thực tế của một phần tử lưu chất theo thời gian.
   - **Khi chuyển động ổn định:** Đường dòng **không thay đổi theo thời gian** và **trùng khít với quỹ đạo** (và đường dòng khói/vết). Các đường dòng không cắt nhau (trừ điểm dừng $\vec{u} = \vec{0}$ hoặc điểm kỳ dị nguồn/giếng).

### 2.2. Định lý Helmholtz về 3 thành phần chuyển động của vi phân lưu chất
Chuyển động tổng quát của một phần tử lưu chất gồm: **(1) Tịnh tiến** + **(2) Biến dạng (biến dạng dài + biến dạng góc)** + **(3) Quay**:
- Suất biến dạng dài: $\varepsilon_{xx} = \frac{\partial u_x}{\partial x},\; \varepsilon_{yy} = \frac{\partial u_y}{\partial y},\; \varepsilon_{zz} = \frac{\partial u_z}{\partial z}$.
- Suất biến dạng góc: $\varepsilon_{xy} = \frac{1}{2}\left(\frac{\partial u_y}{\partial x} + \frac{\partial u_x}{\partial y}\right)$ (tương tự cho $yz, zx$).
- **Vectơ vận tốc góc (vận tốc quay) $\vec{\omega}$:**
  $$\vec{\omega} = \frac{1}{2}\,\text{rot}\,\vec{u} \implies \omega_z = \frac{1}{2}\left(\frac{\partial u_y}{\partial x} - \frac{\partial u_x}{\partial y}\right)$$
  *(Chú ý hệ số **$\frac{1}{2}$** trước $\text{rot}\,\vec{u}$! Khi $\vec{\omega} = \vec{0} \Leftrightarrow \text{rot}\,\vec{u} = \vec{0}$ thì chuyển động là **không quay / chuyển động có thế**).*

### 2.3. Các thông số thủy lực của dòng chảy
- **Diện tích mặt cắt ướt $A$:** Diện tích mặt cắt vuông góc với các đường dòng và chứa lưu chất chảy qua.
- **Chu vi ướt $P$:** Phần chu vi mặt cắt ướt **tiếp xúc trực tiếp với thành rắn** *(không tính phần mặt thoáng tiếp xúc không khí ở kênh hở!)*.
- **Bán kính thủy lực $R$:**
  $$R = \frac{A}{P}$$
  *(Cẩn thận: Với ống tròn đường kính $D$ chảy đầy, $A = \frac{\pi D^2}{4}$ và $P = \pi D \implies \mathbf{R = \frac{D}{4}}$, không phải $\frac{D}{2}$!).*
- **Lưu lượng thể tích $Q$ ($\text{m}^3\text{/s}$):** $Q = \int_A u\,dA = V \cdot A$ (chính là thể tích của biểu đồ phân bố vận tốc), suy ra vận tốc trung bình mặt cắt $V = \dfrac{Q}{A}$.
- **Lưu lượng khối lượng $Q_m$ ($\text{kg/s}$):** $Q_m = \int_A \rho u\,dA = \rho Q$ (khi $\rho = \text{const}$).

---

## 3. Phương Trình Liên Tục (Bảo Toàn Khối Lượng) (`C3.2.2` — *trọng tâm*)

Xuất phát từ định luật bảo toàn khối lượng $\frac{dm}{dt} = 0$, dạng vi phân tổng quát nhất của phương trình liên tục (cho lưu chất bất kỳ, nén được, không ổn định) là:

$$\frac{\partial \rho}{\partial t} + \text{div}(\rho \vec{u}) = 0 \quad \Longleftrightarrow \quad \frac{\partial \rho}{\partial t} + \frac{\partial (\rho u)}{\partial x} + \frac{\partial (\rho v)}{\partial y} + \frac{\partial (\rho w)}{\partial z} = 0$$

*(với $u, v, w$ là 3 thành phần vận tốc trên trục $x, y, z$)*.

### Bảng Phân Biệt 4 Trường Hợp Hay Hỏi Nhất Trong Đề Thi

| Trường hợp bài toán | Điều kiện vật lý | Phương trình liên tục (3D) | Dạng phẳng 2D $(u, v)$ |
| :--- | :--- | :--- | :--- |
| **1. Tổng quát nhất** *(nén được, không ổn định)* | $\rho = \rho(x,y,z,t)$ | $\dfrac{\partial \rho}{\partial t} + \dfrac{\partial (\rho u)}{\partial x} + \dfrac{\partial (\rho v)}{\partial y} + \dfrac{\partial (\rho w)}{\partial z} = 0$ | $\dfrac{\partial \rho}{\partial t} + \dfrac{\partial (\rho u)}{\partial x} + \dfrac{\partial (\rho v)}{\partial y} = 0$ |
| **2. Lưu chất NÉN ĐƯỢC, chuyển động ỔN ĐỊNH** *(Đề CHK 252 – Câu 2)* | $\dfrac{\partial \rho}{\partial t} = 0$, nhưng $\rho = \rho(x,y,z)$ **vẫn thay đổi theo tọa độ!** | $\dfrac{\partial (\rho u)}{\partial x} + \dfrac{\partial (\rho v)}{\partial y} + \dfrac{\partial (\rho w)}{\partial z} = 0$ | **$\dfrac{\partial (\rho u)}{\partial x} + \dfrac{\partial (\rho v)}{\partial y} = 0$** |
| **3. Lưu chất KHÔNG NÉN ĐƯỢC** *(đúng cho **cả ổn định lẫn không ổn định**!)* | $\rho = \text{const} \implies$ mọi đạo hàm của $\rho$ bằng $0$, rút gọn $\rho$ | $\text{div}\,\vec{u} = \dfrac{\partial u}{\partial x} + \dfrac{\partial v}{\partial y} + \dfrac{\partial w}{\partial z} = 0$ | **$\dfrac{\partial u}{\partial x} + \dfrac{\partial v}{\partial y} = 0$** |
| **4. Toàn dòng chảy 1D ổn định** | Trên hai mặt cắt ướt (1) và (2) | Nén được: $\rho_1 V_1 A_1 = \rho_2 V_2 A_2$ | Không nén được: $Q_1 = Q_2 \Leftrightarrow V_1 A_1 = V_2 A_2$ *(tại nút: $\sum Q_{\text{đến}} = \sum Q_{\text{đi}}$)* |

> [!WARNING]
> **Hai cái bẫy chết người của Phương trình liên tục:**
> 1. **Bẫy thứ nguyên:** Phương án kiểu $\frac{\partial \rho}{\partial t} + \frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0$ **LUÔN LUÔN SAI** vì vế đầu có thứ nguyên $\text{kg/(m}^3\cdot\text{s)}$ còn hai số hạng sau có thứ nguyên $\text{s}^{-1}$ (thiếu $\rho$)!
> 2. **Bẫy nén được + ổn định:** "Ổn định" chỉ làm $\frac{\partial \rho}{\partial t} = 0$, còn $\rho(x,y)$ vẫn biến thiên theo không gian nên **tuyệt đối không được rút gọn $\rho$** thành $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0$! Phải giữ nguyên $\frac{\partial (\rho u)}{\partial x} + \frac{\partial (\rho v)}{\partial y} = 0$.

---

## 4. Câu Hỏi Thực Chiến Trích Từ Đề Thi Thật

### Câu 1 (Trích Đề CHK 252 – Mã 504, Câu 2 – 0,2đ)
Lưu chất chuyển động phẳng với 2 thành phần vận tốc là $u$ và $v$. Hãy cho biết trong 4 phương trình sau đâu là phương trình liên tục áp dụng cho trường hợp **lưu chất nén được chuyển động ổn định**:
- **A.** $\dfrac{\partial (\rho u)}{\partial y} + \dfrac{\partial (\rho v)}{\partial x} = 0$
- **B.** $\dfrac{\partial u}{\partial x} + \dfrac{\partial v}{\partial y} = 0$
- **C.** $\dfrac{\partial (\rho u)}{\partial x} + \dfrac{\partial (\rho v)}{\partial y} = 0$
- **D.** $\dfrac{\partial \rho}{\partial t} + \dfrac{\partial u}{\partial x} + \dfrac{\partial v}{\partial y} = 0$

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: C.**
- **Giải thích:** Xuất phát từ $\frac{\partial \rho}{\partial t} + \frac{\partial (\rho u)}{\partial x} + \frac{\partial (\rho v)}{\partial y} = 0$. Do chuyển động ổn định nên $\frac{\partial \rho}{\partial t} = 0$, nhưng vì lưu chất nén được ($\rho$ phụ thuộc $x, y$) nên $\rho$ vẫn phải nằm trong dấu đạo hàm riêng theo $x$ và $y$ $\Rightarrow$ **C**. (B là cho không nén được; A tráo nhầm đạo hàm $x, y$; D sai cả thứ nguyên).
</details>

### Câu 2 (Trích Đề CHK 251 – Mã 5912, Câu 3 – 0,2đ)
Một chuyển động với vận tốc được mô tả như sau: $\vec{u} = 3(x^2 - y^2)\vec{i} - 6xy\vec{j}$, trong đó $\vec{i}, \vec{j}$ là các vectơ đơn vị trên các phương $x$ và $y$. Hãy chọn câu đúng:
- **A.** Đây là chuyển động của lưu chất nén được.
- **B.** Đây là chuyển động của lưu chất, mô tả theo phương pháp Lagrange.
- **C.** Đây là chuyển động của lưu chất, 2 chiều, không ổn định, không nén được.
- **D.** Cả 3 đều sai.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: D (Cả 3 đều sai).**
- **Giải thích kiểm tra từng ý:**
  1. Cho $\vec{u}$ theo tọa độ $(x, y)$ $\Rightarrow$ mô tả theo **Euler** (nên B sai).
  2. Phụ thuộc 2 biến không gian $(x, y)$ $\Rightarrow$ **2 chiều**.
  3. Không chứa thời gian $t$ ($\frac{\partial \vec{u}}{\partial t} = \vec{0}$) $\Rightarrow$ chuyển động **ổn định** (nên C sai ở chữ *"không ổn định"*).
  4. Tính $\text{div}\,\vec{u} = \frac{\partial u_x}{\partial x} + \frac{\partial u_y}{\partial y} = \frac{\partial}{\partial x}[3(x^2-y^2)] + \frac{\partial}{\partial y}(-6xy) = 6x - 6x = 0 \Rightarrow$ thỏa mãn điều kiện lưu chất **không nén được** (nên A khẳng định nén được là sai).
  Vậy A, B, C đều sai $\Rightarrow$ chọn **D**!
</details>

---

## 5. 📌 Công Thức Giải Bài Tập & Ghi Tờ A4 (Cheat Sheet Chương 3)

1. **Tìm phương trình đường dòng tại thời điểm $t_0$ đi qua điểm $M(x_0, y_0)$:**
   $$\frac{dx}{u_x(x, y, t_0)} = \frac{dy}{u_y(x, y, t_0)} \xrightarrow{\text{Tích phân 2 vế}} F(x, y) = C \quad (\text{thay } x_0, y_0 \text{ tìm } C)$$

2. **Tính lưu lượng $Q$ và vận tốc trung bình $V$ từ biểu đồ phân bố vận tốc $u$:**
   - **Trong ống tròn bán kính $r_0 = D/2$** *(vi phân diện tích vành khăn $dA = 2\pi r\,dr$)*:
     $$Q = \int_0^{r_0} u(r) \cdot 2\pi r\,dr \qquad ; \qquad V = \frac{Q}{\pi r_0^2}$$
     *(Ghi nhớ nhanh kết quả tích phân sẵn: nếu $u = u_{\max}\left(1 - \frac{r^2}{r_0^2}\right)$ thì $V = \frac{1}{2}u_{\max}$; nếu $u = u_{\max}\left(1 - \frac{r}{r_0}\right)^{1/n}$ thì $V = \frac{2n^2}{(n+1)(2n+1)}u_{\max}$, ví dụ $n = 7 \implies V = \frac{49}{60}u_{\max} \approx 0,817\,u_{\max}$!).*
   - **Trong khe phẳng / kênh rộng $b$, chiều sâu $h$** ($dA = b\,dy$):
     $$Q = b \int_0^h u(y)\,dy \qquad ; \qquad V = \frac{Q}{b h}$$

3. **Tính Gia tốc, Vận tốc góc quay & Khôi phục thành phần vận tốc còn thiếu:**
   - Gia tốc phẳng: $a_x = \dfrac{\partial u}{\partial t} + u\dfrac{\partial u}{\partial x} + v\dfrac{\partial u}{\partial y}$ ; $\quad a_y = \dfrac{\partial v}{\partial t} + u\dfrac{\partial v}{\partial x} + v\dfrac{\partial v}{\partial y}$ ; $\quad a = \sqrt{a_x^2 + a_y^2}$.
   - Vận tốc góc quay quanh trục $Oz$: $\omega_z = \dfrac{1}{2}\left(\dfrac{\partial v}{\partial x} - \dfrac{\partial u}{\partial y}\right)$.
   - Biết $u(x,y)$ của dòng phẳng không nén được, tìm $v(x,y)$:
     $$\frac{\partial v}{\partial y} = -\frac{\partial u}{\partial x} \implies v(x, y) = -\int \frac{\partial u}{\partial x}\,dy + f(x)$$

---
[← Chương 2: Tĩnh học lưu chất](02-tinh-hoc-luu-chat.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 4: Động lực học (Bernoulli & Động lượng) →](04-dong-luc-hoc-bernoulli-dong-luong.md)
