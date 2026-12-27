# Chương 2. Tĩnh Học Lưu Chất

[← Chương 1: Mở đầu](01-mo-dau-tinh-chat-luu-chat.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 3: Động học & PT Liên tục →](03-dong-hoc-va-phuong-trinh-lien-tuc.md)

> [!NOTE]
> - **Chuẩn đầu ra ma trận:** `LO.1.2` — Mã nội dung `C2.2.1` *(kết hợp `C2.2.2`)*
> - **Trọng số Đề cuối kỳ:** **01 câu Lý thuyết (Mức 2) = 0,20 điểm** *(STT 2 trên ma trận; ngoài ra còn 01 câu Bài tập 1,0đ ở STT 3)*
> - **Nội dung theo ma trận:** Áp suất thủy tĩnh; PT cơ bản của áp suất thủy tĩnh, PT khí tĩnh, PT áp suất trong đại dương; Áp lực thủy tĩnh trên diện tích phẳng & diện tích cong; Lực đẩy Archimedes, cân bằng vật nổi/chìm.
> - **Đề thật đã ra:** **CHK 251 – Câu 2** *(áp lực thủy tĩnh lên mặt cong)*, **CHK 252 – Câu 3** *(mực chất lỏng trong ống đo áp bình 2 chất lỏng tĩnh)*.

---

## 1. Tính Chất Của Áp Suất Thủy Tĩnh & Các Loại Áp Suất

### 1.1. Hai tính chất cơ bản của áp suất thủy tĩnh $p$
1. **Phương chiều:** Luôn **vuông góc** với diện tích chịu lực và **hướng vào trong** mặt tiếp xúc (áp suất nén; lưu chất tĩnh không có ứng suất tiếp $\tau = 0$).
2. **Độ lớn tại một điểm:** Không phụ thuộc vào hướng đặt của diện tích vi phân đi qua điểm đó ($p_x = p_y = p_z = p(x,y,z)$ — định luật Pascal tại một điểm).

### 1.2. Áp suất tuyệt đối – Áp suất dư – Áp suất chân không
Lấy áp suất khí quyển địa phương $p_a$ làm mốc so sánh:
- **Áp suất dư** (khi $p_{tđ} \ge p_a$):
  $$p_d = p_{tđ} - p_a$$
- **Áp suất chân không** (khi $p_{tđ} < p_a$, luôn lấy giá trị dương khi hỏi "độ chân không"):
  $$p_{ck} = p_a - p_{tđ} = -p_d$$

**Hệ đơn vị quy đổi cần nhớ:**
- $1\text{ Pa} = 1\text{ N/m}^2$; $1\text{ bar} = 10^5\text{ Pa}$.
- **Atmotphe kỹ thuật (`at`):** $1\text{ at} = 1\text{ kgf/cm}^2 = 9,81 \times 10^4\text{ N/m}^2 = 10\text{ mH}_2\text{O} = 735,6\text{ mmHg}$ *(slide thường lấy tròn $735\text{ mmHg}$)*.
- **Atmotphe vật lý (`atm`):** $1\text{ atm} = 101325\text{ Pa} = 760\text{ mmHg} \approx 10,33\text{ mH}_2\text{O}$.

---

## 2. Phương Trình Cơ Bản Thủy Tĩnh, Khí Tĩnh & Đại Dương

### 2.1. Phương trình vi phân Euler tĩnh & Phương trình cơ bản thủy tĩnh
- **Phương trình Euler tĩnh** với lực khối đơn vị $\vec{F} = (X, Y, Z)$:
  $$dp = \rho (X\,dx + Y\,dy + Z\,dz) \quad \Longleftrightarrow \quad \text{grad}\,p = \rho \vec{F}$$
  Trên **mặt đẳng áp** ($dp = 0$): lực khối tổng hợp luôn **vuông góc với mặt đẳng áp**.
- **Khi chỉ có trọng lực** ($X = Y = 0,\; Z = -g$, trục $Oz$ hướng thẳng đứng lên trên) và lưu chất không nén được ($\gamma = \text{const}$):
  $$z + \frac{p}{\gamma} = \text{const} \quad \Longleftrightarrow \quad p_B = p_A + \gamma h_{AB}$$
  *(trong đó $h_{AB} = z_A - z_B$ là độ sâu của $B$ so với $A$)*.

> [!IMPORTANT]
> **Điều kiện áp dụng $z + \frac{p}{\gamma} = \text{const}$:**
> 1. Lưu chất ở trạng thái **tĩnh tuyệt đối** (chỉ chịu trọng lực).
> 2. Hai điểm $A, B$ phải thuộc **cùng một khối chất lỏng đồng chất ($\gamma = \text{const}$) và thông nhau liên tục**! Nếu giữa $A$ và $B$ bị ngăn bởi chất lỏng khác ($\gamma'$ khác), phải viết nối tiếp qua từng mặt phân cách.
> 3. Công thức $p_B = p_A + \gamma h_{AB}$ đúng cho **cả áp suất tuyệt đối lẫn áp suất dư**.
> 4. **Mặt đẳng áp** trong trọng trường là **mặt phẳng nằm ngang** ($z = \text{const}$); mặt phân chia hai chất lỏng không trộn lẫn đứng yên là mặt phẳng nằm ngang.

### 2.2. Phương trình Khí tĩnh & Áp suất trong Đại dương *(Nội dung `C2.2.1`)*
Khi khối lượng riêng $\rho$ không còn là hằng số (khí quyển dày hoặc đại dương rất sâu), ta quay lại $dp = -\rho g\,dz$:
- **Khí tĩnh đẳng nhiệt** ($T = T_0 = \text{const}$, khí lý tưởng $\rho = \frac{p}{R T_0}$):
  $$\frac{dp}{p} = -\frac{g}{R T_0} dz \implies p(z) = p_0 \exp\left(-\frac{g(z - z_0)}{R T_0}\right)$$
  *(Áp suất khí quyển giảm theo **hàm mũ** khi lên cao; riêng trong phạm vi công trình nhỏ gần mặt đất do $\rho_{kk} \approx 1,228\text{ kg/m}^3$ rất nhỏ nên mới xấp xỉ áp suất khí phân bố đều).*
- **Khí quyển tầng đối lưu** (nhiệt độ giảm tuyến tính theo độ cao $T(z) = T_0 - \alpha z$):
  $$p(z) = p_0 \left(1 - \frac{\alpha z}{T_0}\right)^{\frac{g}{R\alpha}}$$
- **Áp suất trong đại dương sâu** (kể đến tính nén nhẹ của nước biển với suất đàn hồi $K = \rho \frac{dp}{d\rho}$, trục độ sâu $h$ hướng xuống từ mặt biển):
  - Nếu bỏ qua tính nén ($\rho = \rho_0$): $p = p_a + \rho_0 g h$ (tăng bậc nhất theo độ sâu).
  - Nếu kể đến tính nén đàn hồi ($K = \text{const}$): $\frac{d\rho}{\rho} = \frac{dp}{K}$ kết hợp $dp = \rho g\,dh \implies \rho(h) = \frac{\rho_0}{1 - \frac{\rho_0 g h}{K}}$ và áp suất lớn hơn đôi chút so với $\rho_0 g h$.

---

## 3. Bẫy Ống Đo Áp (Piezometer) Với Bình Nhiều Chất Lỏng *(Đã ra CHK 252 – Câu 3)*

Xét một bình hở chứa **2 chất lỏng không hòa tan** ở trạng thái tĩnh:
- Lớp trên dày $h_1$, trọng lượng riêng $\gamma_1$ (nhẹ hơn).
- Lớp dưới có trọng lượng riêng $\gamma_2 > \gamma_1$ (nặng hơn).
- Cắm 2 ống đo áp thủy tinh **hai đầu hở** thông với khí trời: **Ống (1)** cắm vào lớp trên ($\gamma_1$), **Ống (2)** cắm vào lớp dưới ($\gamma_2$).

**Quy luật mực chất lỏng:**
1. **Trong Ống (1)** (chứa $\gamma_1$): Cùng một khối chất lỏng $\gamma_1$ thông với mặt thoáng bình nên mực chất lỏng trong Ống (1) **cao đúng bằng mặt thoáng trong bình**.
2. **Trong Ống (2)** (chỉ chứa chất lỏng $\gamma_2$ đi từ đáy lên): Xét mặt đẳng áp tại mặt phân cách hai chất lỏng:
   $$p_{d,\text{phân cách}} = \gamma_1 h_1 = \gamma_2 H_{\text{ống 2}} \implies H_{\text{ống 2}} = \frac{\gamma_1}{\gamma_2} h_1$$
   Vì $0 < \dfrac{\gamma_1}{\gamma_2} < 1 \implies \mathbf{0 < H_{\text{ống 2}} < h_1}$!

> [!WARNING]
> **Kết luận sống còn khi nhìn hình trắc nghiệm (CHK 252 – Câu 3):**
> Mực chất lỏng trong ống hở cắm vào lớp dưới ($\gamma_2$) bắt buộc phải nằm **Ở GIỮA mặt phân cách và mặt thoáng bình**:
> - **Thấp hơn** mặt thoáng bình (và thấp hơn ống 1) vì $\gamma_2 > \gamma_1$.
> - Nhưng phải **cao hơn** mặt phân cách hai chất lỏng vì áp suất dư tại mặt phân cách dương ($\gamma_1 h_1 > 0$)!
> - Hai ống cùng nối vào lớp dưới thì mực phải **bằng nhau** (cùng một chất lỏng, thông nhau). Đề CHK 252 vẽ hai ống đều nối vào lớp dưới: Hình 1, 3 lệch nhau, Hình 2 cao hơn mặt thoáng nên **cả 3 đều sai**.

---

## 4. Áp Lực Thủy Tĩnh Lên Thành Phẳng & Mặt Cong

### 4.1. Thành phẳng nghiêng góc $\alpha$ so với mặt thoáng (`C2.2.1`)
- **Độ lớn áp lực dư:** Bằng áp suất dư tại **trọng tâm $C$** của diện tích nhân với diện tích $A$:
  $$F = p_{d,C} \cdot A = \gamma h_C A$$
  *(Độ lớn $F$ chỉ phụ thuộc độ sâu trọng tâm $h_C$ và diện tích $A$, **không phụ thuộc góc nghiêng** nếu giữ nguyên $h_C$ và $A$!).*
- **Điểm đặt lực (Tâm áp lực $D$):** Khi thành đặt nghiêng hoặc thẳng đứng ($\alpha > 0$), tâm áp lực $D$ **luôn nằm thấp hơn trọng tâm $C$**:
  $$y_D = y_C + \frac{I_{Cx}}{y_C A} \quad \Longleftrightarrow \quad h_D = h_C + \frac{I_{Cx} \sin^2\alpha}{h_C A}$$
  *(Chỉ khi tấm phẳng đặt **nằm ngang** $\alpha = 0$ thì áp suất phân bố đều và $D \equiv C$; càng dìm tấm phẳng xuống rất sâu $y_C \to \infty$ thì $D$ càng tiến gần về $C$).*

### 4.2. Mặt cong bất kỳ $S$ (`C2.2.2` — Đã ra CHK 251 – Câu 2)
Với hệ trục $Oxyz$ có **trục $Oz$ thẳng đứng hướng lên trời**, gọi $S_x, S_y, S_z$ lần lượt là diện tích hình chiếu của mặt cong $S$ lên các mặt phẳng vuông góc với trục $Ox, Oy, Oz$ (tức $S_x$ nằm trên mặt phẳng $Oyz$, $S_y$ trên $Oxz$, $S_z$ trên $Oxy$):
- **Thành phần nằm ngang $P_x$ và $P_y$:** Bằng áp lực thủy tĩnh tác dụng lên **hình chiếu thẳng đứng tương ứng**!
  $$P_x = \gamma h_{Cx} S_x \qquad ; \qquad P_y = \gamma h_{Cy} S_y$$
  (Cẩn thận bẫy tráo chữ: $P_x$ tính trên diện tích hình chiếu $S_x$, KHÔNG phải $S_y$!)
- **Thành phần thẳng đứng $P_z$:** Bằng trọng lượng của **vật thể áp lực $W$**:
  $$P_z = \gamma W$$
  *(Vật áp lực $W$ là thể tích hình trụ thẳng đứng giới hạn bởi mặt cong $S$, hình chiếu của $S$ lên mặt thoáng tự do — hoặc mặt chuẩn có $p_d = 0$ — và các đường sinh thẳng đứng. Vật áp lực có thể là **thật** nếu chất lỏng nằm trên mặt cong $\to P_z$ hướng xuống, hoặc **ảo** nếu chất lỏng nằm dưới mặt cong $\to P_z$ hướng lên).*
- **Hợp lực** (khi mặt cong trụ 2D): $P = \sqrt{P_x^2 + P_z^2}$.

---

## 5. Lực Đẩy Archimedes & Ổn Định Vật Nổi/Chìm (`C2.2.2`)

- **Định luật Archimedes:** Vật nhúng trong chất lỏng tĩnh chịu lực đẩy thẳng đứng từ dưới lên, có độ lớn bằng trọng lượng khối chất lỏng bị vật chiếm chỗ và đi qua **tâm nổi $B$** (trọng tâm phần thể tích chiếm chỗ $V_c$):
  $$F_A = \gamma V_c$$
- **Điều kiện ổn định khi vật quay nhỏ:**
  - **Vật chìm hoàn toàn** ($V_c = V_{\text{vật}}$ cố định):
    - Ổn định khi trọng tâm $G$ nằm **thấp hơn** tâm nổi $B$ ($z_G < z_B$).
    - Phiếm định khi $G \equiv B$; Không ổn định khi $G$ cao hơn $B$.
  - **Vật nổi trên mặt thoáng** (như tàu thuyền — $G$ thường cao hơn $B$ vẫn ổn định được nhờ tâm nổi $B$ dịch chuyển khi nghiêng!):
    - Xét **tâm nghiêng (metacenter) $M$**, với khoảng cách $BM = \dfrac{I_0}{V_c}$ ($I_0$: mômen quán tính nhỏ nhất của diện tích đường nước đối với trục nghiêng).
    - **Ổn định** khi tâm nghiêng $M$ nằm **cao hơn** trọng tâm $G$ (chiều cao tâm nghiêng $GM = BM - BG > 0$).

---

## 6. Câu Hỏi Thực Chiến Trích Từ Đề Thi Thật

### Câu 1 (Trích Đề CHK 251 – Mã 5912, Câu 2 – 0,2đ)
Cho diện tích cong $S$ với $S_x, S_y$ và $S_z$ là các diện tích hình chiếu của $S$ trên các mặt phẳng tọa độ tương ứng trong đó trục $z$ thẳng đứng lên trời. Thành phần áp lực thủy tĩnh trên phương $x$ ($P_x$) được tính bằng:
- **A.** Áp lực thủy tĩnh trên diện tích hình chiếu $S_y$.
- **B.** Trọng lượng của chất lỏng nằm bên trên diện tích cong.
- **C.** Áp lực thủy tĩnh trên diện tích hình chiếu $S_x$.
- **D.** Cả 3 câu đều sai.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: C.**
- **Giải thích:** Thành phần áp lực ngang theo trục $x$ bằng áp lực thủy tĩnh tác dụng lên hình chiếu của mặt cong trên mặt phẳng vuông góc với trục $x$, tức là diện tích hình chiếu $S_x$: $P_x = \gamma h_{Cx} S_x$. (Phương án B là ý nghĩa của thành phần thẳng đứng $P_z$).
</details>

### Câu 2 (Trích Đề CHK 252 – Mã 504, Câu 3 – 0,2đ)
Bình chứa 2 chất lỏng ở trạng thái tĩnh như hình vẽ. Đầu các ống đều hở. Mực chất lỏng trong các ống áp kế của hình nào được vẽ đúng?

![Hình câu 3 đề CHK 252](../assets/de/252-3.png)

- **A.** Hình 3 &emsp; **B.** Hình 2 &emsp; **C.** Hình 1 &emsp; **D.** Cả 3 đều sai

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: D (Cả 3 đều sai).**
- **Giải thích:** Hai ống bên đều nối vào chất lỏng nặng ở dưới nên mực trong hai ống phải bằng nhau (loại Hình 1, Hình 3). Tính từ mặt phân cách, cột chất lỏng nặng cao $H_2 = \frac{\gamma_1}{\gamma_2}h_1 < h_1$ nên phải thấp hơn mặt thoáng chất lỏng nhẹ ở cổ bình (loại Hình 2 vì vẽ cao hơn). Chọn D.
</details>

---

## 7. 📌 Công Thức Giải Bài Tập & Ghi Tờ A4 (Cheat Sheet Chương 2 — `1,0 điểm`)

> [!IMPORTANT]
> Chương 2 luôn có **01 câu Bài tập 1,0 điểm (`C2.3.1` / `C2.3.2`)**. Hãy chép gọn 4 cụm công thức dưới đây vào tờ A4:

### Dạng 2.1. Toán Áp Kế Đa Chất Lỏng & Bình Kín *(Đề CHK 252 – Câu 15)*
- **Quy tắc "nhảy áp kế"** dọc theo khối chất lỏng liên tục từ điểm đầu $A$ đến điểm cuối $B$:
  - Đi **xuống** trong chất lỏng $\gamma_i$ một đoạn thẳng đứng $h_i \implies \mathbf{+\gamma_i h_i}$.
  - Đi **lên** trong chất lỏng $\gamma_i$ một đoạn thẳng đứng $h_i \implies \mathbf{-\gamma_i h_i}$ *(ống nghiêng dài $L$ góc $\theta$ so với phương ngang thì $h = L\sin\theta$)*.
  - Bắt đầu từ khí trời hở đặt $p_d = 0$; nếu đề hỏi **áp suất chân không** tại $M$: tính ra $p_{M,\text{dư}} < 0$ rồi lấy **$p_{M,ck} = -p_{M,\text{dư}} > 0$**!
- *Mẫu CHK 252 – Câu 15:* Bình kín khí $p_{0,d} = 20\text{ kPa}$, lớp trên $\delta_1 = 0,8$ dày $h_1 = 1,2\text{ m}$, lớp dưới $\delta_2 = 1,2$, ống kín nối với lớp dưới có mặt thoáng $M$ cao hơn mặt thoáng bình $h_0 = 1,8\text{ m}$ (tức $M$ cao hơn mặt phân cách $1,8 + 1,2 = 3,0\text{ m}$):
  $$p_{M,\text{dư}} = 20\,000 + (0,8 \times 9810 \times 1,2) - (1,2 \times 9810 \times 3,0) = -5898,4\text{ Pa} \implies p_{M,ck} = \mathbf{5898,4\text{ Pa}}$$

### Dạng 2.2. Áp Lực Thủy Tĩnh Lên Thành Phẳng *(Đề CHK 251 – Câu 11)*
- **Độ lớn hợp lực dư:** $F = p_{d,C} \cdot A = \left(p_{0,d} + \gamma h_C\right) A$
  *(Bẫy CHK 251 – Câu 11: Nếu áp kế gắn tại điểm $M$ nằm ở đáy ống tròn đường kính $D = 0,5\text{ m}$, thì trọng tâm $C$ của hình vành khăn nằm cao hơn $M$ một đoạn $D/2 = 0,25\text{ m} \implies p_{d,C} = p_{d,M} - \gamma\frac{D}{2}$, nhân $A = \frac{\pi}{4}(D^2 - d^2)$!).*
- **Tâm áp lực $D$** *(khi mặt thoáng thông khí trời $p_{0,d} = 0$; nếu bình kín $p_{0,d} \ne 0$ phải quy đổi mặt thoáng ảo thêm $h_0 = \frac{p_{0,d}}{\gamma}$ trước khi tính $y_C, h_C$!)*:
  $$y_D = y_C + \frac{I_{Cx}}{y_C A} \qquad \Longleftrightarrow \qquad h_D = h_C + \frac{I_{Cx}\sin^2\alpha}{h_C A}$$
  *(Mở van quay quanh bản lề $O$: lập phương trình mômen $F \cdot (y_D - y_O) = F_{\text{giữ}} \cdot L_{\text{cánh tay đòn}}$).*

| Hình phẳng cơ bản | Diện tích $A$ | Trọng tâm $C$ | Mômen quán tính chính trung tâm $I_{Cx}$ |
| :--- | :---: | :---: | :---: |
| **Chữ nhật** *(rộng $b$, cao $h$)* | $b h$ | $h / 2$ | $\dfrac{b h^3}{12}$ |
| **Tam giác** *(đáy $b$, cao $h$)* | $\dfrac{b h}{2}$ | Cách đáy $\dfrac{h}{3}$ *(cách đỉnh $\frac{2h}{3}$)* | $\dfrac{b h^3}{36}$ |
| **Hình tròn** *(đường kính $D$)* | $\dfrac{\pi D^2}{4}$ | Tại tâm ($D/2$) | $\dfrac{\pi D^4}{64}$ *(Vành khăn: $\frac{\pi(D^4 - d^4)}{64}$)* |
| **Nửa hình tròn** *(đường kính $D$)* | $\dfrac{\pi D^2}{8}$ | Cách cạnh đường kính $\dfrac{2D}{3\pi}$ | $I_{\text{đường kính}} = \dfrac{\pi D^4}{128} \implies I_{Cx} \approx 0,00686\,D^4$ |

### Dạng 2.3. Áp Lực Lên Mặt Cong & Vật Nổi Archimedes *(Đề CHK 251 – Câu 12)*
- **Mặt cong trụ chiều dài (bề rộng) $b$:**
  - Phương ngang: $F_x = p_{d,Cx} \cdot A_x$ với $A_x = b \cdot H_{\text{chiếu đứng}}$ (đặt tại $h_{Dx} = h_{Cx} + \frac{I_{Cx}}{h_{Cx} A_x}$).
  - Phương đứng: $F_z = \gamma \cdot W$ với $W = b \cdot S_{\text{vật áp lực}}$ (**tính từ mặt cong thẳng đứng lên tới mặt chuẩn có $p_d = 0$**, kể cả khi bị thành khác che ở giữa như Câu 12 Đề 251: nửa mặt trụ dưới bán kính $R_2 = 1,2\text{ m},\; b = 1\text{ m}$ có mặt thoáng ở đường kính ngang $\implies W = \frac{1}{2}\pi R_2^2 \cdot 1 \implies F_z = 9,81 \times \frac{1}{2}\pi \times 1,2^2 = \mathbf{22,2\text{ kN}}$!).
  - Hợp lực: $F = \sqrt{F_x^2 + F_z^2}$ ; $\quad \tan\theta = \dfrac{F_z}{F_x}$ *(với mặt trụ tròn, đường tác dụng của $F$ luôn đi qua tâm mặt trụ)*.
- **Cân bằng vật nổi:** $G_{\text{vật}} = F_A = \sum \gamma_i V_{\text{chìm},i}$ ; ổn định nổi: $GM = \dfrac{I_0}{V_{\text{chìm}}} - BG > 0$.

---
[← Chương 1: Mở đầu](01-mo-dau-tinh-chat-luu-chat.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Chương 3: Động học & PT Liên tục →](03-dong-hoc-va-phuong-trinh-lien-tuc.md)
