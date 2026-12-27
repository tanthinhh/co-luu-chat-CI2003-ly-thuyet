# Chương 1. Mở đầu & Các Tính Chất Cơ Bản Của Lưu Chất

[🏠 Về Trang chủ Ma trận](../README.md) | [Chương 2: Tĩnh học lưu chất →](02-tinh-hoc-luu-chat.md)

> [!NOTE]
> - **Chuẩn đầu ra ma trận:** `LO.1.1` — Mã nội dung `C1.2` *(kết hợp `C1.3`)*
> - **Trọng số Đề cuối kỳ:** **01 câu Lý thuyết (Mức 2) = 0,20 điểm** *(STT 1 trên ma trận)*
> - **Đề thật đã ra:** **CHK 251 – Câu 1** *(hiện tượng mao dẫn)*, **CHK 252 – Câu 8** *(ứng suất ma sát nhớt)*

---

## 1. Khái niệm Lưu chất & Giả thiết Môi trường Liên tục

- **Lưu chất (Fluid):** Bao gồm **chất lỏng** và **chất khí** — là môi trường vật chất **không có hình dạng riêng**, bị biến dạng liên tục khi chịu tác dụng của ứng suất tiếp (dù rất nhỏ). Ở trạng thái đứng yên (tĩnh), lưu chất **không chịu được ứng suất tiếp** ($\tau = 0$), chỉ chịu ứng suất pháp hướng vào trong mặt tiếp xúc (áp suất nén).
- **Giả thiết liên tục:** Xem lưu chất lấp đầy không gian một cách liên tục (bỏ qua khoảng trống giữa các phân tử) để các đại lượng $\rho, p, \vec{u}$ là hàm liên tục, khả vi theo không gian và thời gian.

---

## 2. Các Đại lượng Vật lý Cơ bản

| Đại lượng | Ký hiệu & Công thức | Đơn vị SI | Giá trị chuẩn cần nhớ |
| :--- | :--- | :---: | :--- |
| **Khối lượng riêng** | $\rho = \dfrac{m}{V}$ | $\text{kg/m}^3$ | $\rho_{\text{nước (4°C)}} = 1000\text{ kg/m}^3$; $\rho_{\text{không khí}} \approx 1,228\text{ kg/m}^3$ |
| **Trọng lượng riêng** | $\gamma = \dfrac{G}{V} = \rho g$ | $\text{N/m}^3$ | $\gamma_{\text{nước}} = 9810\text{ N/m}^3$ *(1 $\text{kgf/m}^3 = 9,81\text{ N/m}^3$)* |
| **Thể tích riêng** | $W_s = \dfrac{V}{m} = \dfrac{1}{\rho}$ | $\text{m}^3\text{/kg}$ | Nghịch đảo của khối lượng riêng |
| **Tỷ trọng** | $\delta = \dfrac{\rho}{\rho_{H_2O}} = \dfrac{\gamma}{\gamma_{H_2O}}$ | Không thứ nguyên | Nước: $\delta = 1$; Thủy ngân: $\delta = 13,6$; Dầu: $\delta \approx 0,8\text{–}0,9$ |

---

## 3. Tính Nhớt & Định Luật Ma Sát Nhớt Newton *(Trọng tâm số 1)*

### 3.1. Công thức Newton cho dòng chảy tầng
Khi các lớp lưu chất trượt lên nhau, xuất hiện ứng suất tiếp (ứng suất ma sát nhớt) chống lại chuyển động tương đối:

$$\tau = \mu \frac{du}{dy} \qquad \text{và} \qquad F_{ms} = \tau \cdot A$$

Trong đó:
- $\tau$: ứng suất tiếp ma sát nhớt ($\text{N/m}^2$ hay $\text{Pa}$).
- $\dfrac{du}{dy}$: **gradient vận tốc** theo phương vuông góc với phương chuyển động ($\text{s}^{-1}$). Khi lưu chất đứng yên hoặc chuyển động đều như vật rắn ($\frac{du}{dy} = 0$) thì $\tau = 0$.
- $\mu$: **độ nhớt động lực học** ($\text{Pa}\cdot\text{s} = \text{N}\cdot\text{s/m}^2 = \text{kg/(m}\cdot\text{s)}$). Hệ CGS dùng đơn vị **Poise (P)**: $1\text{ P} = 0,1\text{ Pa}\cdot\text{s}$.
- $\nu = \dfrac{\mu}{\rho}$: **độ nhớt động học** ($\text{m}^2\text{/s}$). Hệ CGS dùng đơn vị **Stokes (St)**: $1\text{ St} = 1\text{ cm}^2\text{/s} = 10^{-4}\text{ m}^2\text{/s}$; $1\text{ cSt} = 10^{-6}\text{ m}^2\text{/s}$ *(nước ở $20^\circ\text{C}$ có $\nu \approx 10^{-6}\text{ m}^2\text{/s} = 1\text{ cSt}$)*.

### 3.2. Độ nhớt $\mu$ phụ thuộc vào những yếu tố nào?

> [!IMPORTANT]
> Đây là câu hỏi lý thuyết cực kỳ hay ra (ví dụ **CHK 252 – Câu 8**):
> 1. $\mu$ phụ thuộc vào **loại (bản chất) lưu chất** và **nhiệt độ $T$** (ít phụ thuộc áp suất ở điều kiện thường).
> 2. **Quy luật ngược chiều giữa Chất lỏng và Chất khí khi tăng nhiệt độ $T$:**
>    - **Chất lỏng** *(độ nhớt do lực hút phân tử quyết định)*: Nhiệt độ $T$ **tăng** $\Rightarrow$ khoảng cách phân tử giãn ra, lực liên kết giảm $\Rightarrow$ độ nhớt $\mu$ **GIẢM**.
>    - **Chất khí** *(độ nhớt do trao đổi động lượng vì chuyển động nhiệt hỗn loạn quyết định)*: Nhiệt độ $T$ **tăng** $\Rightarrow$ va chạm hỗn loạn mạnh hơn $\Rightarrow$ độ nhớt $\mu$ **TĂNG**.
> 3. Trong dòng chảy tầng Newton ($\tau = \mu \frac{du}{dy}$), ứng suất ma sát $\tau$ phụ thuộc vào **loại lưu chất, nhiệt độ** (qua $\mu$) và **gradient vận tốc** $\frac{du}{dy}$, **không** phụ thuộc trực tiếp vào khối lượng riêng $\rho$ *(chỉ trong chảy rối, ứng suất nhớt rối biểu kiến Prandtl $\tau_{\text{rối}} = \rho l^2 \left(\frac{du}{dy}\right)^2$ mới phụ thuộc $\rho$ và không phụ thuộc $\mu$)*.

### 3.3. Phân loại Lưu chất theo quan hệ $\tau - \frac{du}{dy}$
- **Lưu chất lý tưởng (Ideal fluid):** Bỏ qua tính nhớt ($\mu = 0 \Rightarrow \tau = 0$ kể cả khi đang chuyển động) và thường giả thiết không nén được.
- **Lưu chất thực (Real fluid):** Có tính nhớt ($\mu > 0$):
  - **Lưu chất Newton:** $\mu$ là hằng số (ở $T$ xác định), đường $\tau$ theo $\frac{du}{dy}$ là đường thẳng đi qua gốc tọa độ *(nước, không khí, dầu khoáng nhẹ, xăng...)*.
  - **Lưu chất phi Newton:** Quan hệ $\tau$ theo $\frac{du}{dy}$ là phi tuyến hoặc không qua gốc tọa độ *(bùn sét, sơn, máu, kem đánh răng - lưu chất dẻo Bingham cần vượt ngưỡng $\tau_0$ mới chảy)*.

---

## 4. Tính Nén Được Của Lưu Chất

- **Đối với chất lỏng:** Rất khó nén (thường xem là không nén được $\rho \approx \text{const}$, trừ bài toán nước va). Đặc trưng bởi:
  - **Suất đàn hồi thể tích $K$:**
    $$K = -V_0 \frac{dp}{dV} = \rho \frac{dp}{d\rho} \qquad (\text{đơn vị: }\text{N/m}^2 \text{ hay Pa})$$
    *(Dấu trừ vì khi tăng áp suất $dp > 0$ thì thể tích giảm $dV < 0$ để giữ $K > 0$; với nước $K_{H_2O} \approx 2,2 \times 10^9\text{ N/m}^2$).*
  - **Hệ số nén $\beta_p$:** $\beta_p = \dfrac{1}{K}$ ($\text{m}^2\text{/N}$ hay $\text{Pa}^{-1}$).
- **Đối với chất khí:** Dễ nén, tuân theo phương trình trạng thái khí lý tưởng:
  $$\frac{p}{\rho} = R T \quad \Longleftrightarrow \quad p V = m R T$$
  *(Bắt buộc nhớ: $p$ là **áp suất tuyệt đối** ($\text{Pa}$) và $T$ là **nhiệt độ tuyệt đối Kelvin** $T(\text{K}) = t(^\circ\text{C}) + 273,15$; nếu nén đẳng nhiệt $T = \text{const}$ thì $\frac{p}{\rho} = \text{const}$).*

---

## 5. Sức Căng Bề Mặt & Hiện Tượng Mao Dẫn *(Đã ra CHK 251 – Câu 1)*

- **Sức căng bề mặt $\sigma$ ($\text{N/m}$):** Năng lượng/lực căng trên một đơn vị chiều dài đường giới hạn mặt phân cách lỏng – khí. Khi nhiệt độ tăng thì $\sigma$ giảm.
- **Hiện tượng mao dẫn** trong ống tròn đường kính nhỏ $d$ hai đầu hở nhúng thẳng đứng vào chất lỏng:
  $$h = \frac{4 \sigma \cos\theta}{\gamma d}$$

| Tiêu chí so sánh | Chất lỏng DÍNH ƯỚT thành ống *(VD: Nước – Thủy tinh)* | Chất lỏng KHÔNG DÍNH ƯỚT *(VD: Thủy ngân – Thủy tinh)* |
| :--- | :--- | :--- |
| **Góc tiếp xúc $\theta$** | $\theta < 90^\circ$ ($\cos\theta > 0$; nước sạch $\theta \approx 0^\circ$) | $\theta > 90^\circ$ ($\cos\theta < 0$; thủy ngân $\theta \approx 130^\circ\text{–}140^\circ$) |
| **Chiều biến thiên cột dịch** | **Dâng lên** cao hơn mặt thoáng ngoài ($h > 0$) | **Hạ thấp xuống** dưới mặt thoáng ngoài ($h < 0$) |
| **Hình dạng mặt khum** | Bề mặt **LÕM** xuống | Bề mặt **LỒI** lên |
| **Ảnh hưởng đường kính $d$** | $d$ càng nhỏ $\Rightarrow$ độ dâng $\lvert h \rvert$ **càng lớn** ($\lvert h \rvert \propto \frac{1}{d}$) | $d$ càng nhỏ $\Rightarrow$ độ tụt xuống $\lvert h \rvert$ **càng lớn** ($\lvert h \rvert \propto \frac{1}{d}$) |

> [!WARNING]
> **3 bẫy kinh điển về mao dẫn (đúng y nguyên Câu 1 Đề CHK 251):**
> - Bẫy 1: *"Thủy ngân trong ống thủy tinh dâng lên và có mặt lồi"* $\rightarrow$ **SAI** (mặt lồi là đúng, nhưng phải **hạ xuống** chứ không dâng lên!).
> - Bẫy 2: *"Đường kính ống $d$ càng nhỏ thì độ dâng càng giảm"* $\rightarrow$ **SAI** ($d$ ở dưới mẫu số nên $d$ càng nhỏ độ dâng càng **tăng**!).
> - Bẫy 3: Để giảm sai số do mao dẫn trong ống đo áp thủy tĩnh, thực tế phải dùng ống thủy tinh có đường kính đủ lớn (thường $d \ge 10\text{–}12\text{ mm}$).

---

## 6. Câu Hỏi Thực Chiến Trích Từ Đề Thi Thật

### Câu 1 (Trích Đề CHK 251 – Mã 5912, Câu 1 – 0,2đ)
Hiện tượng mao dẫn xảy ra khi một ống thủy tinh có đường kính $d$ nhỏ, hai đầu hở, nhúng vào chất lỏng. Chọn câu đúng nhất:
- **A.** Nếu chất lỏng là nước, mặt nước trong ống sẽ dâng lên, và có bề mặt lõm.
- **B.** Nếu chất lỏng là thủy ngân, mặt thủy ngân trong ống sẽ dâng lên, và có bề mặt lồi.
- **C.** Khi đường kính ống càng nhỏ thì độ dâng cao của mặt nước trong ống càng giảm.
- **D.** Cả 3 câu trên đều đúng.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: A.**
- **Giải thích:** Nước dính ướt thủy tinh ($\theta < 90^\circ$) nên cột nước dâng lên và mặt khum lõm (**A đúng**). Thủy ngân không dính ướt thủy tinh ($\theta > 90^\circ$) nên có mặt lồi nhưng phải **hạ xuống** (B sai). Theo $h = \frac{4\sigma\cos\theta}{\gamma d}$, khi $d$ càng nhỏ thì $h$ càng **tăng** (C sai).
</details>

### Câu 2 (Trích Đề CHK 252 – Mã 504, Câu 8 – 0,2đ)
Chọn câu đúng nhất trong các câu sau đây:
- **A.** Ứng suất ma sát phụ thuộc vào loại lưu chất.
- **B.** Ứng suất ma sát không phụ thuộc vào nhiệt độ của lưu chất.
- **C.** Ứng suất ma sát không phụ thuộc vào gradient vận tốc.
- **D.** Ứng suất ma sát phụ thuộc vào khối lượng riêng của lưu chất.

<details>
<summary><b>👉 Bấm để xem Đáp án & Giải thích</b></summary>

- **Đáp án đúng: A.**
- **Giải thích:** Theo định luật ma sát nhớt Newton $\tau = \mu \frac{du}{dy}$, độ nhớt $\mu$ phụ thuộc trực tiếp vào **bản chất (loại) lưu chất** và **nhiệt độ** (nên **A đúng**, B sai). Đồng thời $\tau$ tỉ lệ với gradient vận tốc $\frac{du}{dy}$ (C sai), và công thức Newton không chứa khối lượng riêng $\rho$ (D không đúng cho chảy tầng).
</details>

---

## 7. 📌 Công Thức Giải Bài Tập & Ghi Tờ A4 (Cheat Sheet Chương 1)

> [!TIP]
> Phần chép gọn vào góc đầu tờ A4 (dùng xuyên suốt cả 8 chương):

1. **Hằng số & Đổi đơn vị nhanh:**
   - Nước: $\rho_{H_2O} = 1000\text{ kg/m}^3$, $\gamma_{H_2O} = 9810\text{ N/m}^3$; Thủy ngân: $\delta_{Hg} = 13,6 \implies \gamma_{Hg} = 133\,416\text{ N/m}^3$; Không khí: $\rho_{kk} \approx 1,2\text{–}1,228\text{ kg/m}^3$.
   - Chất lỏng bất kỳ tỉ trọng $\delta$: $\rho = 1000\,\delta$ ; $\quad \gamma = 9810\,\delta$.
   - Độ nhớt: $1\text{ Poise (P)} = 0,1\text{ Pa}\cdot\text{s}$ ; $\quad 1\text{ Stokes (St)} = 10^{-4}\text{ m}^2\text{/s}$ ; $\quad \mu = \rho \cdot \nu$.
   - Vận tốc: $V\text{ (m/s)} = \dfrac{V\text{ (km/h)}}{3,6}$ ; $\quad$ Lưu lượng: $Q\text{ (m}^3\text{/s)} = Q\text{ (l/s)} \times 10^{-3}$.

2. **Bài toán Khe hẹp Ma sát nhớt Newton** *(khi khe rất mỏng $e \ll R$, coi vận tốc biến thiên bậc nhất $\frac{du}{dy} = \frac{U}{e}$)*:
   - **Tấm phẳng diện tích $A$ kéo trượt vận tốc $U$ cách thành cố định khe $e$:**
     $$\tau = \mu \frac{U}{e} \qquad \Longrightarrow \qquad F_{ms} = \mu \frac{U}{e} A$$
     *(Nếu tấm kéo ở giữa 2 khe dầu $e_1, e_2$ hai mặt trên – dưới thì cộng lực ma sát cả 2 mặt: $F = \mu U A\left(\frac{1}{e_1} + \frac{1}{e_2}\right)$!).*
   - **Trục trụ bán kính $R$, dài $L$ quay tốc độ góc $\omega = \frac{2\pi N}{60}$ (rad/s) trong ổ trượt khe hẹp $e$:**
     *(Vận tốc dài mặt trụ $U = \omega R$, diện tích mặt xung quanh $A = 2\pi R L$, cánh tay đòn $R$)*
     $$F_{ms} = \mu \frac{\omega R}{e} (2\pi R L) \qquad \Longrightarrow \qquad M_{ms} = F_{ms} \cdot R = \frac{2\pi \mu \omega R^3 L}{e} \quad ; \quad P = M_{ms} \cdot \omega$$

3. **Bài toán Nén chất lỏng, Khí lý tưởng & Mao dẫn:**
   - **Ép chất lỏng trong bình kín** (suất đàn hồi $K$, hệ số nén $\beta_p = 1/K$):
     $$\Delta p = -K \frac{\Delta V}{V_0} = K \frac{\Delta \rho}{\rho_0}$$
   - **Khí lý tưởng:** $p_{tđ} = \rho R T$ *(bắt buộc đổi $p_{tđ} = p_a + p_d$ ra $\text{Pa}$, $T = t(^\circ\text{C}) + 273,15\text{ (K)}$; với không khí $R = 287\text{ J/(kg}\cdot\text{K)}$)*.
   - **Độ dâng / hạ mao dẫn trong ống tròn đường kính $d$:**
     $$h = \frac{4 \sigma \cos\theta}{\gamma d} \qquad \text{(khe song song bề rộng } b\text{: } h = \frac{2\sigma\cos\theta}{\gamma b}\text{)}$$

---
[🏠 Về Trang chủ Ma trận](../README.md) | [Chương 2: Tĩnh học lưu chất →](02-tinh-hoc-luu-chat.md)
