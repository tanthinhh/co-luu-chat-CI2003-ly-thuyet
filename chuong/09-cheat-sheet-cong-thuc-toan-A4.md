# Tổng Hợp Cheat Sheet Công Thức Giải Toán 1 Tờ A4 (CI2003 – 8 Chương)

[← Chương 8: Lớp biên, Lực cản & Lực nâng](08-lop-bien-luc-can-va-luc-nang.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Giải chi tiết Đề CHK 251 & 252 →](../de-thi-va-luyen-tap/giai-chi-tiet-ly-thuyet-CHK-251-252.md)

> [!TIP]
> Trang này cô đọng **toàn bộ công thức giải 8 câu Bài tập tính toán (`8 × 1,0đ = 8,0đ`) + hằng số đổi đơn vị** của cả 8 chương theo bố cục siêu gọn để bạn **nhìn chép thẳng vào 1 tờ giấy A4** mang vào phòng thi (chi tiết ví dụ từng dạng đã có ở mục cuối của mỗi chương).

---

## 0. Hằng Số & Đổi Đơn Vị Chép Ở Góc Đầu Tờ A4

- $g = 9,81\text{ m/s}^2$ ; $\quad \rho_{H_2O} = 1000\text{ kg/m}^3$ ; $\quad \gamma_{H_2O} = 9810\text{ N/m}^3$ ; $\quad \delta_{Hg} = 13,6$ ($\gamma_{Hg} = 133\,416\text{ N/m}^3$) ; $\quad \rho_{kk} \approx 1,228\text{ kg/m}^3$.
- Tỉ trọng $\delta$: $\rho = 1000\,\delta,\; \gamma = 9810\,\delta$. &emsp; Áp suất: $p_d = p_{tđ} - p_a$ ; $\quad p_{ck} = p_a - p_{tđ} = -p_d$ ; $\quad 1\text{ at} = 9,81\cdot 10^4\text{ Pa} = 10\text{ mH}_2\text{O} = 735\text{ mmHg}$ ; $\quad 1\text{ atm} = 101\,325\text{ Pa}$.
- Độ nhớt: $\mu = \rho \nu$ ; $\quad 1\text{ Poise} = 0,1\text{ Pa}\cdot\text{s}$ ; $\quad 1\text{ St} = 10^{-4}\text{ m}^2\text{/s}$.
- Đổi nhanh: $V\text{ (m/s)} = \dfrac{V\text{ (km/h)}}{3,6}$ ; $\quad Q\text{ (m}^3\text{/s)} = Q\text{ (l/s)}\cdot 10^{-3}$ ; $\quad \omega\text{ (rad/s)} = 2\pi n\text{ (vòng/s)} = \dfrac{2\pi N\text{ (rpm)}}{60}$.

---

## 1. Chương 1 – Ma Sát Nhớt Khe Hẹp, Nén & Mao Dẫn

- **Khe phẳng mỏng $e$:** $\tau = \mu \dfrac{U}{e} \implies F_{ms} = \mu \dfrac{U}{e} A$ *(kéo giữa 2 khe $e_1, e_2$: $F = \mu U A\left(\frac{1}{e_1} + \frac{1}{e_2}\right)$)*.
- **Ổ trượt trục quay bán kính $R$, dài $L$, khe $e$:** $M_{ms} = \dfrac{2\pi \mu \omega R^3 L}{e}$ ; $\quad P = M_{ms}\omega$.
- **Suất đàn hồi $K = \dfrac{1}{\beta_p}$:** $\Delta p = -K\dfrac{\Delta V}{V_0} = K\dfrac{\Delta \rho}{\rho_0}$ ; $\quad$ **Khí lý tưởng:** $p_{tđ} = \rho R T$ ($T = t + 273,15$).
- **Mao dẫn ống tròn $d$:** $h = \dfrac{4\sigma\cos\theta}{\gamma d}$ *(nước dâng + mặt lõm; thủy ngân hạ + mặt lồi)*.

---

## 2. Chương 2 – Thủy Tĩnh (`STT 3: 01 câu × 1,0đ`)

- **Nhảy áp kế đa chất lỏng:** Xuống sâu $+ \gamma_i h_i$, đi lên $- \gamma_i h_i$ *(ống nghiêng góc $\theta$: $h = L\sin\theta$)*. Hỏi áp suất chân không tại $M$: tính ra $p_{M,d} < 0 \implies p_{M,ck} = -p_{M,d}$.
- **Thành phẳng:** $F = p_{d,C} A = (p_{0,d} + \gamma h_C) A$. Khi mặt thoáng hở ($p_{0,d} = 0$):
  $$y_D = y_C + \frac{I_{Cx}}{y_C A} \qquad \Longleftrightarrow \qquad h_D = h_C + \frac{I_{Cx}\sin^2\alpha}{h_C A}$$
  *(Nếu bình kín $p_{0,d} \ne 0$: đổi mặt thoáng ảo cao thêm $h_0 = \frac{p_{0,d}}{\gamma}$ trước khi dùng công thức $y_D$!).*
  - **Chữ nhật ($b \times h$):** $A = bh,\; y_C = \frac{h}{2},\; I_C = \dfrac{bh^3}{12}$.
  - **Tam giác (đáy $b$, cao $h$):** $A = \frac{bh}{2},\; C \text{ cách đáy } \frac{h}{3},\; I_C = \dfrac{bh^3}{36}$.
  - **Hình tròn ($D$):** $A = \frac{\pi D^2}{4},\; I_C = \dfrac{\pi D^4}{64}$ *(Vành khăn $D, d$: $A = \frac{\pi}{4}(D^2-d^2),\; I_C = \frac{\pi}{64}(D^4-d^4)$)*.
  - **Nửa hình tròn ($D$):** $A = \frac{\pi D^2}{8},\; C \text{ cách đường kính } \frac{2D}{3\pi},\; I_{Cx} \approx 0,00686\,D^4$.
- **Mặt cong:** $F_x = p_{d,Cx} A_x$ ; $\quad F_z = \gamma W$ *(tính $W$ từ mặt cong thẳng đứng tới mặt chuẩn $p_d = 0$)* ; $\quad F = \sqrt{F_x^2 + F_z^2}$.
- **Archimedes & Vật nổi:** $F_A = \gamma V_{\text{chìm}}$ ; ổn định vật nổi: $GM = \dfrac{I_0}{V_{\text{chìm}}} - BG > 0$.

---

## 3. Chương 3 – Động Học & Liên Tục

- **Đường dòng:** $\dfrac{dx}{u_x} = \dfrac{dy}{u_y}$ ; $\quad$ **Quay:** $\omega_z = \dfrac{1}{2}\left(\dfrac{\partial v}{\partial x} - \dfrac{\partial u}{\partial y}\right)$ ; $\quad$ **Không nén được:** $\dfrac{\partial u}{\partial x} + \dfrac{\partial v}{\partial y} + \dfrac{\partial w}{\partial z} = 0$.
- **Lưu lượng từ phân bố $u$:** Ống tròn $Q = \int_0^{r_0} u(r)\,2\pi r\,dr$ ; $\quad$ Kênh rộng $b$: $Q = b\int_0^h u(y)\,dy$ ; $\quad V = \dfrac{Q}{A}$.
- **Bán kính thủy lực:** $R = \dfrac{A}{P}$ *(ống tròn chảy đầy: **$R = \dfrac{d}{4}$**)*.

---

## 4. Chương 4 – Bernoulli, Bơm & Động Lượng (`STT 6 & 8: 02 câu × 1,0đ = 2,0đ`)

- **PT Năng lượng thực (1 $\to$ 2):**
  $$z_1 + \frac{p_1}{\gamma} + \frac{\alpha_1 V_1^2}{2g} + H_B = z_2 + \frac{p_2}{\gamma} + \frac{\alpha_2 V_2^2}{2g} + H_T + h_{f(1-2)}$$
  - **Công suất bơm:** Hữu ích $N_B = \gamma Q H_B\text{ (W)}$ ; Trục động cơ $N_{\text{trục}} = \dfrac{\gamma Q H_B}{\eta}$.
  - **Ống chữ U thủy ngân nối trước (1) – sau bơm (2):** $\left(z_2 + \dfrac{p_2}{\gamma}\right) - \left(z_1 + \dfrac{p_1}{\gamma}\right) = \mathbf{12,6\,h_{Hg}}$ *(nhớ cộng $\frac{V_2^2 - V_1^2}{2g}$ nếu $D_1 \ne D_2$!)*.
  - **Vòi phun từ bình có áp dư $p_{0,d}$** *(nếu đậy piston khối lượng $M$: $p_{0,d} = \frac{M g}{\pi D^2 / 4}$)*:
    $$Q = C_d \left(\frac{\pi d_{\text{vòi}}^2}{4}\right)\sqrt{2g\left(H + \frac{p_{0,d}}{\gamma}\right)}$$
  - **Gió ngang qua mái nhà ($z_1 \approx z_2$):** $p_2 = p_1 + \dfrac{1}{2}\rho(V_1^2 - V_2^2)$.
- **PT Động lượng tính Lực nước tác dụng lên Ống / Vòi (`1,0đ`):**
  1. Áp lực mặt cắt luôn dùng **áp suất dư** và **hướng vào CV**: $P_1 = p_{1d}A_1,\; P_2 = p_{2d}A_2$ *(phun ra khí trời: $p_{2d} = 0$)*.
  2. Chiếu: $P_{1x} + P_{2x} + R_x = \rho Q(\alpha_{02}V_{2x} - \alpha_{01}V_{1x})$ *(chú ý dấu hình chiếu vận tốc $V_{2x}, V_{1x}$!)*.
  3. **Đổi dấu lấy lực lên ống:** $\mathbf{\vec{F}_{\text{nước}\to\text{ống}} = -\vec{R} = (-R_x, -R_y)}$.
     *(Vòi cong $180^\circ$ phun ra khí trời: $F_x = p_{1d}A_1 + \rho Q(V_1 + V_2)$ hướng theo chiều dòng vào; Ống chữ S cùng $D$ vào/ra cùng hướng: $F_x = (p_{1d} - p_{2d})A$).*

---

## 5. Chương 5 – Đường Ống Ngắn & Dài (`STT 11 & 12: 02 câu × 1,0đ = 2,0đ`)

- **Quy đổi gốc:** $V = \dfrac{4Q}{\pi d^2}$ ; $\quad h_f = \left(\lambda\dfrac{L}{d} + \sum\xi_c\right)\dfrac{V^2}{2g}$ ; $\quad$ Ống dài: $h_d = S \cdot Q^2$ với:
  $$S_{\text{Darcy}} = \frac{8\lambda L}{\pi^2 g d^5} \approx 0,082627\frac{\lambda L}{d^5} \qquad ; \qquad K_{\text{Manning}} = \frac{1}{n}\frac{\pi d^2}{4}\left(\frac{d}{4}\right)^{2/3} \approx \frac{0,3117}{n}d^{8/3},\; S = \frac{L}{K^2}$$
- **Chiều chảy ống nghiêng:** So sánh $E_A^* = z_A + \frac{p_A}{\gamma}$ và $E_B^* = z_B + \frac{p_B}{\gamma}$ (lớn hơn $\to$ chảy đi).
- **Xi-phông không sủi bọt tại đỉnh $K$ ($p_K = p_{bh}$):**
  $$\frac{p_a - p_{bh}}{\gamma} - (z_K - z_0) = \frac{V^2}{2g}\left(\mathbf{1} + \lambda\frac{L_{\text{lên}}}{d} + \sum\xi_{\text{lên}}\right) \quad \text{và} \quad z_0 - z_{\text{ra}} = \frac{V^2}{2g}\left(\mathbf{1} + \lambda\frac{L_{\text{tổng}}}{d} + \sum\xi_{\text{tổng}}\right)$$
- **Bơm + Van $\xi$ trên ống ngang cùng $d$:** $\dfrac{p_2 - p_1}{\gamma} = H_B - \xi\dfrac{V^2}{2g}$.
- **Ống nối tiếp:** $Q = \sqrt{\dfrac{H}{\sum S_i}}$ ; $\quad$ **Ống song song:** $h_{d1} = h_{d2} \implies \dfrac{Q_1}{Q_2} = \sqrt{\dfrac{S_2}{S_1}} = \sqrt{\dfrac{\lambda_2 L_2}{\lambda_1 L_1}}\left(\dfrac{d_1}{d_2}\right)^{2,5} = \dfrac{K_1}{K_2}\sqrt{\dfrac{L_2}{L_1}}$.
- **3 bể chứa ($z_A \ge z_B \ge z_C$):**
  - Nếu $z_B = z_C$: $Q_C = Q_B\sqrt{\frac{S_2}{S_3}}$, $Q_A = Q_B + Q_C$, giải $z_A - z_B = S_1 Q_A^2 + S_2 Q_B^2$.
  - Nếu $z_A > z_B > z_C$: thử $E_J = z_B$, nếu $Q'_A > Q'_C \implies E_J > z_B$ ($Q_A - Q_B - Q_C = 0$); nếu $Q'_A < Q'_C \implies E_J < z_B$ ($Q_A + Q_B - Q_C = 0$) $\to$ bấm `SHIFT SOLVE` ẩn $X = E_J$.

---

## 6. Chương 6 – Dòng Chảy Đều Kênh Hở (`STT 14: 01 câu × 1,0đ`)

- **Hình thang cân (đáy $b$, sâu $h$, mái $m = \frac{B-b}{2h}$):** $A = (b + mh)h = \frac{b+B}{2}h$ ; $\quad P = b + 2h\sqrt{1+m^2}$ ; $\quad R = \dfrac{A}{P}$.
- **Đáy nửa tròn bán kính $r$ + vách đứng $h_1$:** $A = \frac{1}{2}\pi r^2 + 2 r h_1$ ; $\quad P = \pi r + 2 h_1$.
- **Công thức Manning:** $V = \dfrac{1}{n} R^{2/3}\sqrt{i}$ ; $\quad Q = \dfrac{1}{n} A R^{2/3}\sqrt{i}$ ; $\quad$ Độ hạ mặt thoáng trên chiều dài $L$: $\Delta z = i \cdot L = \left(\dfrac{n Q}{A R^{2/3}}\right)^2 L$.
- **Thiết kế mặt cắt hình thang lợi nhất thủy lực ($Q_{\max}$ khi cho $A, m$):**
  $$\beta_{\ln} = \frac{b}{h} = 2\left(\sqrt{1 + m^2} - m\right) \implies h_{\ln} = \sqrt{\frac{A}{\beta_{\ln} + m}} \quad ; \quad b_{\ln} = \beta_{\ln} h_{\ln} \quad ; \quad R_{\ln} = \frac{h_{\ln}}{2}$$

---

## 7. Chương 7 – Thế Lưu Phẳng (`STT 16: 01 câu × 1,0đ`)

- **Tọa độ Descartes & Cực:** $u_x = \dfrac{\partial \varphi}{\partial x} = \dfrac{\partial \psi}{\partial y}$ ; $\quad u_y = \dfrac{\partial \varphi}{\partial y} = -\dfrac{\partial \psi}{\partial x}$ ; $\quad u_r = \dfrac{\partial \varphi}{\partial r} = \dfrac{1}{r}\dfrac{\partial \psi}{\partial \theta}$ ; $\quad u_\theta = \dfrac{1}{r}\dfrac{\partial \varphi}{\partial \theta} = -\dfrac{\partial \psi}{\partial r}$.
- **Lưu lượng đơn vị ($\text{m}^3\text{/s/m}$):** $q = \lvert \psi_2 - \psi_1 \rvert = \int_{\theta_1}^{\theta_2} \lvert u_r \rvert r\,d\theta$.
- **Cộng vận tốc tại $M(x, y)$ (tâm đặt tại $x_0, y_0$, $\Delta x = x - x_0,\; \Delta y = y - y_0,\; r^2 = \Delta x^2 + \Delta y^2$):**
  - Dòng đều $+Ox$: $(U_0,\; 0)$
  - Nguồn / giếng $q$: $\left(\dfrac{q}{2\pi}\dfrac{\Delta x}{r^2},\; \dfrac{q}{2\pi}\dfrac{\Delta y}{r^2}\right)$
  - **Xoáy tự do $\Gamma$** ($\Gamma > 0$ ngược chiều KĐH): $\left(-\dfrac{\Gamma}{2\pi}\dfrac{\Delta y}{r^2},\; +\dfrac{\Gamma}{2\pi}\dfrac{\Delta x}{r^2}\right)$
  - Vận tốc tổng $V_M = \sqrt{(\sum u_x)^2 + (\sum u_y)^2}$ ; $\quad$ Áp suất: $p_M - p_\infty = \dfrac{1}{2}\rho(U_0^2 - V_M^2)$.
- **Nửa cố thể Rankine:** $x_s = -\dfrac{q}{2\pi U_0}$, bề dày $2a = \dfrac{q}{U_0}$. &emsp; **Trụ tròn $r_0$ có xoáy $\Gamma$:** $u_\theta = -2U_0\sin\theta + \dfrac{\Gamma}{2\pi r_0}$ ; $\quad \lvert F_L \rvert = \rho U_0 \lvert\Gamma\rvert L$.

---

## 8. Chương 8 – Lực Cản & Lực Nâng (`STT 18: 01 câu × 1,0đ`)

- **Công thức chung:** $F_D = \dfrac{1}{2} C_D \rho V^2 A$ ; $\quad F_L = \dfrac{1}{2} C_L \rho V^2 A$ ; $\quad P_D = F_D \cdot V$ *(cầu: $A = \frac{\pi D^2}{4}$; trụ ngang: $A = D L$; cánh: $A = c b$)*.
- **Máy bay khối lượng $M$ bay ngang đều:** $F_L = M g = \dfrac{1}{2} C_L \rho V^2 A$ và $F_{\text{đẩy}} = F_D = \dfrac{1}{2} C_D \rho V^2 A$ *(nhớ chia $3,6$ đổi $\text{km/h} \to \text{m/s}$!)*.
- **Quả bóng / Trụ tròn quay Magnus:** $\omega = 2\pi n\text{ (rad/s)}$ $\to$ tính hoành độ **$\dfrac{r \omega}{V_0}$** tra đồ thị lấy $C_L, C_D$. Chiều $F_L$: đổi gió tương đối ngược chiều vật bay, mặt nào quay **cùng chiều gió tương đối** thì $F_L$ hướng về phía mặt đó!

---
[← Chương 8: Lớp biên, Lực cản & Lực nâng](08-lop-bien-luc-can-va-luc-nang.md) | [🏠 Về Trang chủ Ma trận](../README.md) | [Giải chi tiết Đề CHK 251 & 252 →](../de-thi-va-luyen-tap/giai-chi-tiet-ly-thuyet-CHK-251-252.md)
