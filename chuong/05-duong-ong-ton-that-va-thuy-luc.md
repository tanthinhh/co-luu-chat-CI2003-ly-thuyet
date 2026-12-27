# Chương 5. Dòng Chảy Có Áp Trong Đường Ống

[← Chương 4: Bernoulli & Động lượng](04-dong-luc-hoc-bernoulli-dong-luong.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 6: Dòng đều trong kênh hở →](06-dong-chay-deu-trong-kenh-ho.md)

> [!IMPORTANT]
> - **Chương có TỶ TRỌNG CAO NHẤT trong Đề cuối kỳ (`LO.2.1`):** Gồm **02 câu Lý thuyết (Mức 2) = 0,40 điểm** + **02 câu Bài tập (Mức 3) = 2,00 điểm** (tổng cộng **2,40 / 10 điểm**!).
> - **Phần 1 (`C5.2.1` – STT 9, 0,20đ):** Tổn thất năng lượng trong dòng chảy, chảy tầng vs chảy rối, ứng suất tiếp $\tau$, Đồ thị Moody *(CHK 251 – Câu 6 & Câu 7)*.
> - **Phần 2 (`C5.2.2` – STT 10, 0,20đ):** Tính toán thủy lực đường ống có áp, đọc Đường năng & Đường đo áp, ống nối tiếp/song song, hệ thống 3 bồn chứa *(CHK 252 – Câu 6 & Câu 7)*.

---

## Phần 1. Tổn Thất Năng Lượng, Chảy Tầng – Chảy Rối & Đồ Thị Moody (`C5.2.1`)

### 1.1. Hai loại tổn thất năng lượng & Số Reynolds
- **Tổng tổn thất cột áp:** $h_f = h_d + \sum h_c$
  - **Tổn thất dọc đường (Darcy – Weisbach):** $h_d = \lambda \dfrac{L}{D}\dfrac{V^2}{2g}$ *(hoặc theo Chezy: $h_d = \dfrac{Q^2}{K^2}L$ với môđun lưu lượng $K = A C \sqrt{R}$)*.
  - **Tổn thất cục bộ** (tại van, cút cong, đột mở, đột thu, cửa vào/ra): $h_c = \xi_c \dfrac{V^2}{2g}$.
- **Số Reynolds** (tỉ số giữa lực quán tính và lực nhớt):
  $$Re = \frac{V D}{\nu} = \frac{\rho V D}{\mu} = \frac{V \cdot 4R}{\nu}$$
  - Trong ống tròn có áp: **Chảy tầng** khi $Re < 2320$; **Chuyển tiếp** khi $2320 \le Re \le 4000$; **Chảy rối** khi $Re > 4000$. *(Với kênh hở tính theo $R$: chảy tầng khi $Re_R = \frac{V R}{\nu} < 580$)*.

### 1.2. Phương trình cơ bản dòng chảy đều & Phân bố ứng suất tiếp $\tau$
- Phương trình cơ bản của dòng chảy đều:
  $$\tau_0 = \gamma R J \qquad \left(J = \frac{h_d}{L}: \text{độ dốc thủy lực / độ dốc đường năng}\right)$$
- Trong ống tròn bán kính $r_0 = D/2$, ứng suất tiếp **luôn phân bố bậc nhất (tuyến tính) theo bán kính $r$** *(đúng cho cả chảy tầng lẫn chảy rối!)*:
  $$\tau(r) = \gamma J \frac{r}{2} = \tau_{\max}\frac{r}{r_0}$$
  - Tại **tâm ống** ($r = 0$): $\tau = 0$.
  - Tại **sát thành ống** ($r = r_0$): $\tau = \tau_0 = \tau_{\max} = \gamma J \dfrac{r_0}{2} = \gamma J \dfrac{D}{4}$.

### 1.3. Bảng So Sánh Chảy Tầng vs Chảy Rối Trong Ống Tròn *(Đã ra CHK 251 – Câu 7)*

| Tiêu chí so sánh | Dòng CHẢY TẦNG ($Re < 2320$) | Dòng CHẢY RỐI ($Re > 4000$) |
| :--- | :--- | :--- |
| **Chuyển động phần tử** | Các lớp lưu chất trượt thành từng tầng song song, không xáo trộn ngang | Xáo trộn mạnh theo phương ngang tạo ứng suất nhớt rối (ngoài lớp con chảy tầng mỏng $\delta_t$ sát thành) |
| **Dạng biểu đồ vận tốc** | **Parabol nhọn** (Hagen – Poiseuille): $u(r) = u_{\max}\left(1 - \dfrac{r^2}{r_0^2}\right)$ | **Logarit** (bầu, đầy đặn và phẳng hơn ở vùng tâm): $u = u_{\max} - \dfrac{u_*}{\kappa}\ln\dfrac{r_0}{y}$ |
| **Vận tốc tại thành ống ($r = r_0$)** | **$u = 0$** (điều kiện dính ướt / không trượt) | **$u = 0$** (vẫn bằng $0$ do điều kiện không trượt!) |
| **Tỉ số $\dfrac{V}{u_{\max}}$** *(cực hay hỏi!)* | **$\dfrac{V}{u_{\max}} = 0,5$** ($V = 0,5\,u_{\max}$) | **$\dfrac{V}{u_{\max}} \approx 0,80 \div 0,85$** (**LỚN HƠN** chảy tầng!) |
| **Hệ số hiệu chỉnh $\alpha, \alpha_0$** | $\alpha = 2,0$ ; $\alpha_0 = \frac{4}{3} \approx 1,333$ | $\alpha \approx 1,05\text{–}1,10$ ; $\alpha_0 \approx 1,02\text{–}1,05$ |
| **Ứng suất nhớt** | $\tau = \mu \frac{du}{dy}$ (phụ thuộc độ nhớt $\mu$) | Theo Prandtl: ứng suất nhớt rối **không phụ thuộc vào tính nhớt $\mu$** của lưu chất (trừ trong lớp con chảy tầng sát thành) |

> [!WARNING]
> **3 bẫy kinh điển của Câu 7 Đề CHK 251:**
> - *"Nếu dòng chảy rối, vận tốc trung bình bằng $0,5$ lần vận tốc tại tâm ống"* $\rightarrow$ **SAI** ($0,5$ là của **chảy tầng**, không phải chảy rối!).
> - *"Vận tốc lưu chất tại thành ống lớn hơn $0$ nếu chảy tầng"* $\rightarrow$ **SAI** (với mọi lưu chất thực có nhớt, vận tốc sát thành rắn cố định luôn **bằng $0$**!).
> - *"Tỉ số $V / u_{\max}$ của dòng chảy tầng nhỏ hơn của dòng chảy rối"* $\rightarrow$ **ĐÚNG** ($0,5 < 0,82$)!

### 1.4. Năm Khu Vực Hệ Số Ma Sát $\lambda$ Trên Đồ Thị Moody *(Đã ra CHK 251 – Câu 6)*

Gọi $\bar{\Delta} = \dfrac{\Delta}{D}$ là **độ nhám tương đối** của thành ống ($\Delta$: chiều cao mấu nhám tuyệt đối) và $\delta_t$ là chiều dày **lớp con chảy tầng** sát thành ống (khi $Re$ càng tăng thì $\delta_t$ càng mỏng đi):

| Khu vực trên Đồ thị Moody | Điều kiện vật lý | Hệ số ma sát $\lambda$ phụ thuộc vào gì? | Quy luật biến thiên của $\lambda$ |
| :--- | :--- | :---: | :--- |
| **1. Khu chảy tầng** | $Re < 2320$ | **Chỉ phụ thuộc $Re$** *(không phụ thuộc $\Delta/D$!)* | $\lambda = \dfrac{64}{Re} \implies Re \uparrow$ thì $\lambda \downarrow$ ($h_d \propto V^1$) |
| **2. Khu chuyển tiếp** | $2320 < Re < 4000$ | Chuyển tiếp tầng – rối | $\lambda$ tăng vọt không ổn định |
| **3. Khu chảy rối thành trơn thủy lực** | $\delta_t > \Delta$ (mấu nhám nằm lọt trong lớp con chảy tầng; $4000 < Re < 10^5$) | **Chỉ phụ thuộc $Re$** *(chưa phụ thuộc $\Delta/D$!)* | Blasius: $\lambda = \dfrac{0,3164}{Re^{0,25}} \implies Re \uparrow$ thì $\lambda \downarrow$ ($h_d \propto V^{1,75}$) |
| **4. Khu chảy rối quá độ thành nhám** | $\delta_t \approx \Delta$ (mấu nhám bắt đầu nhô ra khỏi $\delta_t$) | **Phụ thuộc CẢ $Re$ VÀ $\Delta/D$** | $Re \uparrow \Rightarrow \lambda \downarrow$ nhẹ; $\Delta/D \uparrow \Rightarrow \lambda \uparrow$ |
| **5. Khu chảy rối thành nhám hoàn toàn** *(Khu sức cản bình phương)* | $\delta_t \ll \Delta$ ($Re$ rất lớn, các đường Moody **nằm ngang**) | **CHỈ phụ thuộc $\Delta/D$** *(KHÔNG phụ thuộc $Re$!)* | **Khi $\Delta/D$ tăng thì $\lambda$ tăng**; $Re$ thay đổi thì $\lambda = \text{const}$ ($h_d \propto V^2$) |

---

<a id="phan-2-tinh-toan-thuy-luc-duong-ong-co-ap-c522"></a>
## Phần 2. Tính Toán Thủy Lực Đường Ống Có Áp (`C5.2.2`)

### 2.1. Cách Đọc Đường Năng (EGL) & Đường Đo Áp (HGL) *(Đã ra CHK 252 – Câu 7)*

Tại mỗi mặt cắt ướt của đường ống:
- **Cao độ Đường năng (EGL):** $E = z + \dfrac{p}{\gamma} + \dfrac{\alpha V^2}{2g}$
- **Cao độ Đường cột nước đo áp (HGL):** $H_p = z + \dfrac{p}{\gamma}$
- **Khoảng cách thẳng đứng giữa Đường năng và Đường đo áp:**
  $$E - H_p = \frac{\alpha V^2}{2g} \ge 0$$

> [!IMPORTANT]
> **4 quy tắc đọc hình Đường năng – Đường đo áp trong 5 giây:**
> 1. **Khoảng cách từ Đường năng xuống Đường đo áp chính là cột áp vận tốc $\dfrac{\alpha V^2}{2g}$!** Chỗ nào hai đường **càng gần nhau** $\Rightarrow$ vận tốc trung bình $V$ tại đó **càng NHỎ** (ống phình to). Chỗ nào hai đường **càng cách xa nhau** $\Rightarrow$ vận tốc $V$ tại đó **càng LỚN** (ống thắt hẹp)! *(Áp dụng trực tiếp cho CHK 252 – Câu 7)*.
> 2. Với lưu chất lý tưởng (không tổn thất, không bơm): Đường năng **nằm ngang** ($E = \text{const}$). Với lưu chất thực (không có bơm/tuabin): Đường năng **luôn dốc xuống** theo chiều dòng chảy!
> 3. **Đường đo áp có thể dốc xuống hoặc đi lên** (đi lên tại đoạn ống mở rộng làm giảm vận tốc $V$).
> 4. Vị trí nào **Đường đo áp nằm cao hơn trục ống** $\Rightarrow p > p_a$ ($p_{\text{dư}} > 0$). Vị trí nào **Đường đo áp tụt xuống thấp hơn trục ống** $\Rightarrow p < p_a$ (**xuất hiện áp suất chân không**, ví dụ đỉnh ống xi-phông; để không xảy ra hiện tượng **khí thực / sủi bọt** thì áp suất tuyệt đối nhỏ nhất phải lớn hơn áp suất hơi bão hòa: $p_{tđ,\min} > p_{bh}$).

### 2.2. Đường ống ngắn vs Đường ống dài; Ống nối tiếp vs Ống song song
- **Ống ngắn về mặt thủy lực:** Tổn thất cục bộ $\sum h_c$ và cột áp vận tốc $\frac{V^2}{2g}$ đáng kể ($\ge 5\text{–}10\%\, h_d$), phải tính đầy đủ cả $h_d, h_c, \frac{V^2}{2g}$ (như ống hút máy bơm, xi-phông, vòi phun).
- **Ống dài về mặt thủy lực:** Chiều dài rất lớn ($\frac{L}{D} \gg 1000$) nên bỏ qua $h_c$ và $\frac{V^2}{2g}$, chỉ tính $h_f \approx h_d = \frac{Q^2}{K^2}L$ (đường năng trùng đường đo áp).
- **Ống mắc nối tiếp:**
  $$Q = Q_1 = Q_2 = Q_3 \qquad \text{và} \qquad H = h_{f1} + h_{f2} + h_{f3}$$
- **Ống mắc song song** (tách ra tại nút $A$ và chập lại tại nút $B$):
  $$Q = Q_1 + Q_2 + Q_3 \qquad \text{và} \qquad H_{AB} = E_A - E_B = h_{f1} = h_{f2} = h_{f3}$$
  *(Bẫy hay hỏi: Hai nhánh ống song song có đường kính, chiều dài khác nhau thì **tổn thất cột áp giữa hai đầu $A, B$ vẫn BẰNG NHAU**, còn lưu lượng phân bổ tỉ lệ thuận với khả năng dẫn nước của từng nhánh!).*

### 2.3. Quy Tắc Vàng Bài Toán 3 Bồn Chứa Giao Tại Nút $J$ *(Đã ra CHK 252 – Câu 6)*

Xét 3 bồn chứa có cao độ mặt thoáng sắp xếp từ cao xuống thấp: **$z_{\text{cao}} > z_{\text{giữa}} > z_{\text{thấp}}$**, nối chung vào nút $J$. Tại nút $J$ gắn ống đo áp thông khí trời để quan sát cột nước năng lượng $E_J \approx z_J + \frac{p_J}{\gamma}$ (bỏ qua cột áp vận tốc và tổn thất cục bộ):

- Vì nước luôn chảy từ nơi có năng lượng cao đến nơi có năng lượng thấp, cột nước $E_J$ tại nút **bắt buộc nằm kẹp giữa bồn cao nhất và bồn thấp nhất**:
  $$z_{\text{thấp}} < E_J < z_{\text{cao}}$$
- Từ đó suy ra **3 định luật bất biến**:
  1. **Bồn cao nhất ($z_{\text{cao}}$):** Luôn có $z_{\text{cao}} > E_J \implies$ Nước **LUÔN chảy từ bồn cao nhất VÀO nút $J$** *(không bao giờ chảy ngược vào bồn cao nhất!)*.
  2. **Bồn thấp nhất ($z_{\text{thấp}}$):** Luôn có $E_J > z_{\text{thấp}} \implies$ Nước **LUÔN chảy từ nút $J$ VÀO bồn thấp nhất** *(không bao giờ chảy từ bồn thấp nhất ra $J$!)*.
  3. **Bồn ở giữa ($z_{\text{giữa}}$):** Chiều chảy **TÙY THUỘC** vào tương quan sức cản các ống (tức so sánh $E_J$ với $z_{\text{giữa}}$):
     - Nếu $E_J > z_{\text{giữa}} \implies$ Nước **có thể chảy từ $J$ vào bồn giữa** ($Q_{\text{cao}} = Q_{\text{giữa}} + Q_{\text{thấp}}$).
     - Nếu $E_J < z_{\text{giữa}} \implies$ Nước **có thể chảy từ bồn giữa vào $J$** ($Q_{\text{cao}} + Q_{\text{giữa}} = Q_{\text{thấp}}$).
     - Nếu $E_J = z_{\text{giữa}} \implies$ Không có dòng chảy trong nhánh giữa ($Q_{\text{giữa}} = 0$).

---

## 3. Câu Hỏi Thực Chiến Trích Từ Đề Thi Thật

### Câu 1 (Trích Đề CHK 251 – Mã 5912, Câu 6 – 0,2đ)
Lưu chất chuyển động trong một đường ống ở chế độ **chảy rối thành nhám thủy lực**. Gọi $\lambda$ là hệ số ma sát đường ống, $Re$ là số Reynolds của dòng chảy trong ống, $\Delta/D$ là độ nhám tương đối của thành ống, ta có:
- **A.** Khi $Re$ giảm thì $\lambda$ giảm.
- **B.** $\lambda$ không phụ thuộc vào $\Delta/D$.
- **C.** Khi $\Delta/D$ tăng thì $\lambda$ giảm.
- **D.** Khi $\Delta/D$ tăng thì $\lambda$ tăng.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: D.**
- **Giải thích:** Ở khu chảy rối thành nhám hoàn toàn (khu sức cản bình phương), các đường trên đồ thị Moody nằm ngang nên $\lambda$ không phụ thuộc vào $Re$, chỉ phụ thuộc vào độ nhám tương đối $\Delta/D$: thành ống càng nhám ($\Delta/D$ tăng) thì sức cản ma sát càng lớn ($\lambda$ tăng).
</details>

### Câu 2 (Trích Đề CHK 251 – Mã 5912, Câu 7 – 0,2đ)
Chọn phát biểu đúng về dòng chảy trong ống tròn thẳng, đều:
- **A.** Nếu dòng chảy trong ống là dòng chảy rối, vận tốc trung bình bằng $0,5$ lần vận tốc tại tâm ống.
- **B.** Tỉ số giữa vận tốc trung bình và vận tốc lớn nhất trong ống của dòng chảy tầng nhỏ hơn của dòng chảy rối.
- **C.** Vận tốc của lưu chất tại thành ống lớn hơn $0$ nếu dòng chảy là dòng chảy tầng.
- **D.** Tất cả các đáp án đều đúng.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: B.**
- **Giải thích:** Chảy tầng có $\frac{V}{u_{\max}} = 0,5$, còn chảy rối có biểu đồ vận tốc đầy đặn hơn nên $\frac{V}{u_{\max}} \approx 0,80\text{–}0,85 > 0,5$ (**B đúng**, A sai). Tại thành ống vận tốc luôn bằng $0$ do điều kiện không trượt (C sai).
</details>

### Câu 3 (Trích Đề CHK 252 – Mã 504, Câu 6 – 0,2đ)
Một hệ thống 3 bồn chứa như hình vẽ có các tổn thất cục bộ nhỏ không đáng kể. Tại $J$ gắn một ống thông với khí trời để quan sát mực nước $E_J$. Hãy chọn câu đúng nhất:

![Hình câu 6 đề CHK 252](../assets/de/252-6.png)

- **A.** Nước có thể chảy từ bồn 3 vào $J$.
- **B.** Nước luôn chảy từ $J$ vào bồn 2 và 3.
- **C.** Nước luôn chảy từ $J$ vào bồn 2.
- **D.** Nước có thể chảy từ $J$ vào bồn 1.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: D.**
- **Giải thích:** Vì $z_2$ cao nhất và $z_3$ thấp nhất nên luôn có $z_3 < E_J < z_2$: nước **luôn** chảy từ bồn 2 vào $J$ (loại B, C) và **luôn** chảy từ $J$ vào bồn 3 (loại A). Bồn 1 nằm ở cao độ trung gian nên tùy sức cản các nhánh mà có thể xảy ra $E_J > z_1$, tức nước **có thể chảy từ $J$ vào bồn 1** (**D đúng**).
</details>

### Câu 4 (Trích Đề CHK 252 – Mã 504, Câu 7 – 0,2đ)
Xét dòng chảy ổn định của lưu chất không nén được trong ống nằm ngang dưới tác dụng của trọng lực. Giả sử đường năng nằm ngang như trong hình vẽ và $V$ là vận tốc trung bình. Hãy chọn phát biểu đúng:

![Hình câu 7 đề CHK 252](../assets/de/252-7.png)

- **A.** $V_B < V_C$ &emsp; **B.** $V_B > V_C$ &emsp; **C.** $V_A = V_B$ &emsp; **D.** $V_A < V_B$

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: A.**
- **Giải thích:** Khoảng cách thẳng đứng từ Đường năng xuống Đường cột nước đo áp bằng cột áp vận tốc $\frac{\alpha V^2}{2g}$. Tại $B$, đường đo áp nằm gần đường năng hơn tại $C$ (và $A$) nên $\frac{V_B^2}{2g} < \frac{V_C^2}{2g} \implies V_B < V_C$ (và $V_B < V_A$).
</details>

---

## 4. 📌 Công Thức Giải Bài Tập & Ghi Tờ A4 (Cheat Sheet Chương 5 — `2,0 điểm`)

> [!IMPORTANT]
> Chương 5 luôn có **02 câu Bài tập 1,0 điểm = 2,0 điểm**: **01 câu Ống ngắn (`C5.3.1` – STT 11)** và **01 câu Ống dài / Mạng ống (`C5.3.2` – STT 12)**.

### Cụm 1: Quy đổi cơ bản & Chế độ chảy
- $A = \dfrac{\pi d^2}{4} \implies V = \dfrac{4Q}{\pi d^2}$ ; $\quad Re = \dfrac{V d}{\nu}$ *(chảy tầng $Re < 2320 \implies \lambda = \dfrac{64}{Re}$; chảy rối thành trơn $4000 < Re < 10^5 \implies \lambda = \dfrac{0,3164}{Re^{0,25}}$)*.
- **Tổn thất theo $V$ (dùng cho Ống ngắn):** $h_f = \left(\lambda \dfrac{L}{d} + \sum \xi_c\right)\dfrac{V^2}{2g}$.
- **Tổn thất theo $Q^2$ (dùng cho Ống dài):** $h_d = S \cdot Q^2$ với:
  - Cho $\lambda$ (Darcy): $S = \dfrac{8 \lambda L}{\pi^2 g d^5} \approx 0,082627 \dfrac{\lambda L}{d^5}$.
  - Cho nhám $n$ (Manning, $R = \frac{d}{4}$): $K = \dfrac{1}{n}\dfrac{\pi d^2}{4}\left(\dfrac{d}{4}\right)^{2/3} \approx \dfrac{0,3117}{n} d^{8/3} \implies S = \dfrac{L}{K^2} \Longleftrightarrow Q = K\sqrt{\dfrac{h_d}{L}}$.

### Cụm 2 (`C5.3.1` – 1,0đ): Ba Dạng Bài Tập Ống Ngắn
1. **Ống đơn nghiêng tìm chiều chảy & $Q$** *(CHK 251 – Câu 16)*:
   - Tính cột nước đo áp hai đầu ($\gamma = \rho_{\text{lỏng}} g$!): $E_A^* = z_A + \dfrac{p_A}{\gamma}$ và $E_B^* = z_B + \dfrac{p_B}{\gamma}$. Bên nào **lớn hơn** thì chảy từ bên đó sang bên kia!
   - Giải $\lvert E_A^* - E_B^* \rvert = \left(\lambda \dfrac{L}{d} + \sum \xi_c\right)\dfrac{V^2}{2g} \implies V \implies Q = \dfrac{\pi d^2}{4} V$.
2. **Ống Xi-phông & Điều kiện không sủi bọt tại đỉnh cao nhất $K$ ($p_{K,\min} = p_{bh}$)** *(CHK 251 – Câu 17)*:
   - Chọn mặt chuẩn $(0-0)$ rõ ràng theo gốc mũi tên hình vẽ (mặt bể $z_0$, đỉnh ống $z_K$, cửa ra tự do $z_2$).
   - PTNL từ mặt bể $(0) \to$ đỉnh $(K)$ (nhánh lên dài $L_1$, **nhớ số `1` động năng!**):
     $$\frac{p_a - p_{bh}}{\gamma} - (z_K - z_0) = \frac{V^2}{2g}\left(\mathbf{1} + \lambda\frac{L_1}{d} + \sum \xi_{0\to K}\right) \implies \text{Tìm được } \left(\frac{V^2}{2g}\right)_{\max}$$
   - PTNL từ mặt bể $(0) \to$ cửa ra khí trời $(2)$ (tổng chiều dài $L_{\text{tổng}}$):
     $$z_0 - z_2 = \left(\frac{V^2}{2g}\right)_{\max}\left(\mathbf{1} + \lambda\frac{L_{\text{tổng}}}{d} + \sum \xi_{\text{tổng}}\right)$$
3. **Ống ngắn có Máy bơm & Van cục bộ $\xi$** *(CHK 252 – Câu 18)*:
   - Trên ống ngang cùng đường kính ($z_1 = z_2,\; V_1 = V_2$): $\dfrac{p_2 - p_1}{\gamma} = H_B - \left(\lambda\dfrac{L_{12}}{d} + \sum \xi\right)\dfrac{V^2}{2g}$.

### Cụm 3 (`C5.3.2` – 1,0đ): Ba Dạng Bài Tập Ống Dài & 3 Bể Chứa
1. **Mắc nối tiếp:** $Q_1 = Q_2 = Q$ và $H = (S_1 + S_2 + \dots) Q^2 \implies Q = \sqrt{\dfrac{H}{\sum S_i}}$.
2. **Mắc song song:** $Q = Q_1 + Q_2$ và $H_{AB} = h_{d1} = h_{d2} \implies \dfrac{Q_1}{Q_2} = \sqrt{\dfrac{S_2}{S_1}} = \sqrt{\dfrac{\lambda_2 L_2}{\lambda_1 L_1}}\left(\dfrac{d_1}{d_2}\right)^{2,5} = \dfrac{K_1}{K_2}\sqrt{\dfrac{L_2}{L_1}}$.
3. **Hệ thống 3 bể chứa ($z_A \ge z_B \ge z_C$) giao tại nút $J$:**
   - *Nếu 2 bể hạ lưu cùng cao độ ($z_B = z_C$, như CHK 252 – Câu 11):* Chính là ống 1 nối tiếp với cụm (2 // 3) $\implies Q_C = Q_B\sqrt{\frac{S_2}{S_3}}$, $Q_A = Q_B + Q_C$, thế vào $z_A - z_B = S_1 Q_A^2 + S_2 Q_B^2$ tìm ngay $Q_B$.
   - *Nếu $z_A > z_B > z_C$ tổng quát:* Thử đặt $X = E_J = z_B$: so sánh $Q'_A = \sqrt{\frac{z_A - z_B}{S_1}}$ với $Q'_C = \sqrt{\frac{z_B - z_C}{S_3}}$:
     - $Q'_A > Q'_C \implies E_J > z_B$ (chảy vào $B$): bấm `SHIFT SOLVE` phương trình $\sqrt{\frac{z_A - X}{S_1}} - \sqrt{\frac{X - z_B}{S_2}} - \sqrt{\frac{X - z_C}{S_3}} = 0$.
     - $Q'_A < Q'_C \implies E_J < z_B$ (chảy ra từ $B$): bấm `SHIFT SOLVE` phương trình $\sqrt{\frac{z_A - X}{S_1}} + \sqrt{\frac{z_B - X}{S_2}} - \sqrt{\frac{X - z_C}{S_3}} = 0$.

---
[← Chương 4: Bernoulli & Động lượng](04-dong-luc-hoc-bernoulli-dong-luong.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 6: Dòng đều trong kênh hở →](06-dong-chay-deu-trong-kenh-ho.md)
