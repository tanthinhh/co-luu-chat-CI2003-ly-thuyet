(function () {
  "use strict";

  const DOCS = [
    { id: "readme", path: "README.md", title: "Ma trận Đề thi & Top 10 Bẫy", badge: "2.0đ", group: "overview" },
    { id: "cheatsheet-md", path: "chuong/09-cheat-sheet-cong-thuc-toan-A4.md", title: "Tổng hợp Công thức Toán A4", badge: "8.0đ", high: true, group: "overview" },
    { id: "ch1", path: "chuong/01-mo-dau-tinh-chat-luu-chat.md", title: "Ch.1 – Mở đầu & Tính chất", badge: "LT+BT", group: "chapters" },
    { id: "ch2", path: "chuong/02-tinh-hoc-luu-chat.md", title: "Ch.2 – Tĩnh học lưu chất", badge: "1.2đ", group: "chapters" },
    { id: "ch3", path: "chuong/03-dong-hoc-va-phuong-trinh-lien-tuc.md", title: "Ch.3 – Động học & PT Liên tục", badge: "LT+BT", group: "chapters" },
    { id: "ch4", path: "chuong/04-dong-luc-hoc-bernoulli-dong-luong.md", title: "Ch.4 – Bernoulli & Động lượng", badge: "2.4đ", high: true, group: "chapters" },
    { id: "ch5", path: "chuong/05-duong-ong-ton-that-va-thuy-luc.md", title: "Ch.5 – Đường ống & Đồ thị Moody", badge: "2.4đ", high: true, group: "chapters" },
    { id: "ch6", path: "chuong/06-dong-chay-deu-trong-kenh-ho.md", title: "Ch.6 – Dòng đều kênh hở", badge: "1.2đ", group: "chapters" },
    { id: "ch7", path: "chuong/07-chuyen-dong-phang-co-the.md", title: "Ch.7 – Thế lưu phẳng", badge: "1.2đ", group: "chapters" },
    { id: "ch8", path: "chuong/08-lop-bien-luc-can-va-luc-nang.md", title: "Ch.8 – Lớp biên, Cản & Nâng", badge: "1.2đ", group: "chapters" },
    { id: "solved", path: "de-thi-va-luyen-tap/giai-chi-tiet-ly-thuyet-CHK-251-252.md", title: "Giải 20 câu Lý thuyết 251 & 252", badge: "20 câu", group: "exams" },
    { id: "bai-toan", path: "de-thi-va-luyen-tap/giai-bai-toan-CHK-251-252.md", title: "Giải 19 bài toán CHK 251 & 252", badge: "8.0đ", high: true, group: "exams" },
    { id: "bank-md", path: "de-thi-va-luyen-tap/ngan-hang-30-cau-trac-nghiem-tu-luyen.md", title: "30 câu Tự luyện (Bản đọc)", badge: "30 câu", group: "exams" }
  ];

  const STORAGE_KEY = "ci2003_wrong_ids_v1";

  let currentMode = "study"; // 'study' | 'quiz'
  let currentDocPath = "README.md";
  const docCache = new Map();

  // Quiz state
  let currentPreset = "matrix10"; // 'matrix10' | '251' | '252' | 'pred' | 'all' | 'wrong'
  let currentSlotFilter = "all";
  let activeQuestions = [];
  let userAnswers = {}; // questionId -> chosenIndex
  let wrongSet = loadWrongSet();
  let examMode = false; // true: chỉ chấm khi bấm Nộp bài
  let submitted = false;

  function loadWrongSet() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveWrongSet() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(wrongSet)));
    } catch (_) {
      // ignore storage quota errors
    }
  }

  // Render inline & display LaTeX safely before Markdown touches underscores/asterisks
  function renderMathInString(str) {
    if (!window.katex) return str;
    return str.replace(/\$\$([\s\S]+?)\$\$|\$([^\$\n]+?)\$/g, function (_, disp, inl) {
      const tex = disp !== undefined ? disp : inl;
      const displayMode = disp !== undefined;
      try {
        return window.katex.renderToString(tex.trim(), {
          displayMode: displayMode,
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        return tex;
      }
    });
  }

  function transformGitHubAlerts(md) {
    const alertLabels = {
      NOTE: "Ghi chú Chuẩn đầu ra",
      TIP: "Mẹo giải nhanh",
      IMPORTANT: "Trọng tâm bắt buộc nhớ",
      WARNING: "Cảnh báo bẫy trắc nghiệm",
      CAUTION: "Lưu ý quan trọng"
    };

    const lines = md.split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const match = lines[i].match(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
      if (match) {
        const kind = match[1].toUpperCase();
        const extra = match[2] ? match[2].trim() : "";
        const bodyLines = [];
        if (extra) bodyLines.push(extra);
        i++;
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          bodyLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        const label = alertLabels[kind] || kind;
        out.push(
          `<div class="gh-alert gh-alert-${kind.toLowerCase()}"><div class="gh-alert-title">${label}</div>\n\n${bodyLines.join("\n")}\n\n</div>`
        );
      } else {
        out.push(lines[i]);
        i++;
      }
    }
    return out.join("\n");
  }

  function parseMarkdownWithMath(md, baseDir) {
    const mathTokens = [];
    // Protect fenced code blocks first
    const codeTokens = [];
    let text = md.replace(/```([\s\S]*?)```/g, function (full) {
      const idx = codeTokens.length;
      codeTokens.push(full);
      return `@@CODEBLOCK_${idx}@@`;
    });

    // Protect display math $$...$$
    text = text.replace(/\$\$([\s\S]+?)\$\$/g, function (_, tex) {
      const idx = mathTokens.length;
      mathTokens.push({ tex: tex.trim(), display: true });
      // Giữ nguyên vị trí: chèn dòng trống ở đây sẽ làm vỡ danh sách và khung ghi chú
      return `@@MATH_${idx}@@`;
    });

    // Protect inline math $...$
    text = text.replace(/\$([^\$\n]+?)\$/g, function (_, tex) {
      const idx = mathTokens.length;
      mathTokens.push({ tex: tex.trim(), display: false });
      return `@@MATH_${idx}@@`;
    });

    // Transform GitHub-style alerts [!NOTE], [!WARNING]...
    text = transformGitHubAlerts(text);

    // Restore fenced code blocks before marked.parse
    text = text.replace(/@@CODEBLOCK_(\d+)@@/g, function (_, i) {
      return codeTokens[Number(i)];
    });

    let html = window.marked ? window.marked.parse(text) : text;

    // Restore and render KaTeX tokens
    html = html.replace(/@@MATH_(\d+)@@/g, function (_, i) {
      const item = mathTokens[Number(i)];
      if (!item || !window.katex) return "";
      try {
        return window.katex.renderToString(item.tex, {
          displayMode: item.display,
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        return item.tex;
      }
    });

    // Fix relative image paths when viewing nested files
    if (baseDir) {
      html = html.replace(/(<img[^>]+src=")([^"]+)(")/g, function (_, p1, src, p3) {
        if (/^(https?:|data:|\/)/.test(src)) return p1 + src + p3;
        return p1 + resolveRelativePath(baseDir, src) + p3;
      });
    }

    // Bảng nhiều cột: đặt bề rộng tối thiểu để cuộn ngang thay vì bóp cột trên điện thoại
    html = html.replace(/<table>([\s\S]*?)<\/tr>/g, function (full, head) {
      const cols = (head.match(/<th/g) || []).length;
      const cls = cols >= 6 ? "cols-many" : cols >= 3 ? "cols-mid" : "";
      return cls ? full.replace("<table>", `<table class="${cls}">`) : full;
    });

    // Wrap tables for horizontal scroll on mobile
    html = html.replace(/<table( class="[^"]*")?>/g, '<div class="table-wrap"><table$1>').replace(/<\/table>/g, "</table></div>");

    return html;
  }

  function resolveRelativePath(baseDir, relPath) {
    const cleanRel = relPath.split("#")[0];
    if (!baseDir) return cleanRel;
    const parts = (baseDir + "/" + cleanRel).split("/");
    const stack = [];
    for (const part of parts) {
      if (!part || part === ".") continue;
      if (part === "..") stack.pop();
      else stack.push(part);
    }
    return stack.join("/");
  }

  // Mỗi chương có link riêng: #/ch4, #/thi-thu ... để tải lại trang hoặc gửi link không bị về trang đầu
  function setHash(id) {
    const h = "#/" + id;
    if (location.hash !== h) history.pushState(null, "", h);
  }

  function route() {
    const id = location.hash.replace(/^#\/?/, "");
    if (id === "thi-thu") {
      setMode("quiz", true);
      return;
    }
    const doc = DOCS.find(function (d) { return d.id === id; }) || DOCS[0];
    loadDoc(doc.path);
  }

  async function loadDoc(docPath, anchorId) {
    const known = DOCS.find(function (d) { return d.path === docPath; });
    if (known && (location.hash || known.id !== "readme")) setHash(known.id);
    currentDocPath = docPath;
    if (currentMode !== "study") {
      setMode("study", false);
    }
    updateSidebarActive();
    closeMobileSidebar();

    const articleEl = document.getElementById("doc-content");
    const footerEl = document.getElementById("doc-footer");
    articleEl.innerHTML = "<p>Đang tải nội dung chuyên đề...</p>";

    try {
      let md = docCache.get(docPath);
      if (!md) {
        const res = await fetch(docPath);
        if (!res.ok) throw new Error("HTTP " + res.status);
        md = await res.text();
        docCache.set(docPath, md);
      }

      const lastSlash = docPath.lastIndexOf("/");
      const baseDir = lastSlash >= 0 ? docPath.slice(0, lastSlash) : "";
      articleEl.innerHTML = parseMarkdownWithMath(md, baseDir);

      // Render Mermaid flowcharts if present
      const mermaidBlocks = articleEl.querySelectorAll("pre code.language-mermaid");
      if (mermaidBlocks.length > 0 && window.mermaid) {
        mermaidBlocks.forEach(function (codeEl) {
          const pre = codeEl.parentElement;
          const div = document.createElement("div");
          div.className = "mermaid";
          div.textContent = codeEl.textContent;
          pre.replaceWith(div);
        });
        try {
          await window.mermaid.run({ nodes: articleEl.querySelectorAll(".mermaid") });
        } catch (_) {
          // ignore mermaid non-critical error
        }
      }

      renderDocFooter(footerEl, docPath);

      if (anchorId) {
        const targetEl = document.getElementById(anchorId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      articleEl.innerHTML = `<div class="empty-state">Không tải được tệp <code>${docPath}</code>. Hãy kiểm tra lại kết nối mạng và tải lại trang.</div>`;
    }
  }

  function renderDocFooter(footerEl, docPath) {
    const idx = DOCS.findIndex(function (d) { return d.path === docPath; });
    footerEl.innerHTML = "";
    if (idx === -1) return;

    const prev = idx > 0 ? DOCS[idx - 1] : null;
    const next = idx < DOCS.length - 1 ? DOCS[idx + 1] : null;

    if (prev) {
      const btnPrev = document.createElement("button");
      btnPrev.type = "button";
      btnPrev.className = "btn-secondary";
      btnPrev.textContent = "← " + prev.title;
      btnPrev.addEventListener("click", function () { loadDoc(prev.path); });
      footerEl.appendChild(btnPrev);
    } else {
      footerEl.appendChild(document.createElement("div"));
    }

    if (next) {
      const btnNext = document.createElement("button");
      btnNext.type = "button";
      btnNext.className = "btn-primary";
      btnNext.textContent = next.title + " →";
      btnNext.addEventListener("click", function () { loadDoc(next.path); });
      footerEl.appendChild(btnNext);
    } else {
      const btnQuiz = document.createElement("button");
      btnQuiz.type = "button";
      btnQuiz.className = "btn-primary";
      btnQuiz.textContent = "Chuyển sang Thi thử 50 câu →";
      btnQuiz.addEventListener("click", function () { setMode("quiz", true); });
      footerEl.appendChild(btnQuiz);
    }
  }

  function buildSidebar() {
    const groups = {
      overview: document.getElementById("nav-overview"),
      chapters: document.getElementById("nav-chapters"),
      exams: document.getElementById("nav-exams")
    };

    DOCS.forEach(function (doc) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item-btn";
      btn.dataset.path = doc.path;
      btn.innerHTML = `<span>${doc.title}</span><span class="nav-badge ${doc.high ? "high" : ""}">${doc.badge}</span>`;
      btn.addEventListener("click", function () {
        loadDoc(doc.path);
      });
      li.appendChild(btn);
      groups[doc.group].appendChild(li);
    });
  }

  function updateSidebarActive() {
    document.querySelectorAll(".nav-item-btn").forEach(function (btn) {
      const isMatch = currentMode === "study" && btn.dataset.path === currentDocPath;
      btn.classList.toggle("active", isMatch);
    });
  }

  function setMode(mode, resetScroll) {
    currentMode = mode;
    document.getElementById("btn-mode-study").classList.toggle("active", mode === "study");
    document.getElementById("btn-mode-quiz").classList.toggle("active", mode === "quiz");
    document.getElementById("view-study").classList.toggle("hidden", mode !== "study");
    document.getElementById("view-quiz").classList.toggle("hidden", mode !== "quiz");
    updateSidebarActive();
    closeMobileSidebar();
    if (mode === "quiz") {
      setHash("thi-thu");
    } else if (resetScroll) {
      const cur = DOCS.find(function (d) { return d.path === currentDocPath; });
      if (cur) setHash(cur.id);
    }

    if (mode === "quiz" && activeQuestions.length === 0) {
      applyQuizPreset("matrix10");
    }
    if (resetScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // ================= QUIZ LOGIC =================
  function buildSlotFilter() {
    const sel = document.getElementById("slot-filter");
    (window.MATRIX_SLOTS || []).forEach(function (slot) {
      const opt = document.createElement("option");
      opt.value = String(slot.id);
      opt.textContent = slot.title;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", function () {
      currentSlotFilter = sel.value;
      if (currentSlotFilter !== "all") {
        currentPreset = "all";
        updatePresetButtons();
      }
      rebuildQuestionList();
    });
  }

  function generateMatrix10Exam() {
    const bank = window.QUIZ_BANK || [];
    const picked = [];
    for (let slotId = 1; slotId <= 10; slotId++) {
      const pool = bank.filter(function (q) { return q.slotId === slotId; });
      if (pool.length > 0) {
        const randIdx = Math.floor(Math.random() * pool.length);
        picked.push(pool[randIdx]);
      }
    }
    return picked;
  }

  function applyQuizPreset(preset) {
    currentPreset = preset;
    if (preset !== "all") {
      currentSlotFilter = "all";
      document.getElementById("slot-filter").value = "all";
    }
    updatePresetButtons();
    rebuildQuestionList();
  }

  function updatePresetButtons() {
    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.preset === currentPreset);
    });
    const wrongBtn = document.querySelector('.preset-btn[data-preset="wrong"]');
    if (wrongBtn) {
      wrongBtn.textContent = `Ôn câu sai (${wrongSet.size})`;
    }
  }

  function rebuildQuestionList() {
    const bank = window.QUIZ_BANK || [];
    userAnswers = {};
    submitted = false;

    if (currentPreset === "matrix10") {
      activeQuestions = generateMatrix10Exam();
    } else if (currentPreset === "251") {
      activeQuestions = bank.filter(function (q) { return q.exam === "251"; });
    } else if (currentPreset === "252") {
      activeQuestions = bank.filter(function (q) { return q.exam === "252"; });
    } else if (currentPreset === "pred") {
      activeQuestions = bank.filter(function (q) { return q.exam === "pred"; });
    } else if (currentPreset === "wrong") {
      activeQuestions = bank.filter(function (q) { return wrongSet.has(q.id); });
    } else {
      activeQuestions = bank.slice();
    }

    if (currentSlotFilter !== "all") {
      const sid = Number(currentSlotFilter);
      activeQuestions = activeQuestions.filter(function (q) { return q.slotId === sid; });
    }

    renderQuizCards();
    updateScoreDisplay();
  }

  function renderQuizCards() {
    const listEl = document.getElementById("quiz-list");
    listEl.innerHTML = "";

    if (activeQuestions.length === 0) {
      listEl.innerHTML = `<div class="empty-state">Chưa có câu hỏi nào trong danh sách lọc này (nếu bạn đang ở mục <b>Ôn câu sai</b>, chúc mừng bạn chưa có câu sai nào!). Hãy chọn một bộ đề khác ở thanh phía trên.</div>`;
      return;
    }

    const letters = ["A", "B", "C", "D"];

    activeQuestions.forEach(function (q, idx) {
      const card = document.createElement("div");
      card.className = "q-card";
      card.id = "qcard-" + q.id;

      const meta = document.createElement("div");
      meta.className = "q-meta";
      meta.innerHTML = `
        <div class="q-tags">
          <span class="q-num">Câu ${idx + 1}/${activeQuestions.length}</span>
          <span class="q-tag-cdr">${q.cdr}</span>
          <span class="q-tag-src">${q.sourceLabel}</span>
        </div>
        <span class="q-pts">0,20 điểm</span>
      `;

      const stem = document.createElement("div");
      stem.className = "q-stem";
      stem.innerHTML = renderMathInString(q.stem);

      if (q.img) {
        const fig = document.createElement("img");
        fig.className = "q-img";
        fig.src = q.img;
        fig.alt = "Hình vẽ " + q.sourceLabel;
        stem.appendChild(fig);
      }

      const optsWrap = document.createElement("div");
      optsWrap.className = "q-options";

      const explainEl = document.createElement("div");
      explainEl.className = "q-explain hidden";

      q.options.forEach(function (optText, optIdx) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "q-opt-btn";
        btn.innerHTML = `<span class="q-opt-letter">${letters[optIdx]}</span><span>${renderMathInString(optText)}</span>`;
        btn.addEventListener("click", function () {
          handleAnswerClick(q, optIdx, optsWrap, explainEl);
        });
        optsWrap.appendChild(btn);
      });

      card.appendChild(meta);
      card.appendChild(stem);
      card.appendChild(optsWrap);
      card.appendChild(explainEl);
      listEl.appendChild(card);
    });

    if (examMode) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-primary btn-submit";
      btn.textContent = "Nộp bài và chấm điểm";
      btn.addEventListener("click", submitExam);
      listEl.appendChild(btn);
    }
  }

  function submitExam() {
    const blank = activeQuestions.filter(function (q) { return userAnswers[q.id] === undefined; }).length;
    if (blank > 0 && !window.confirm(`Còn ${blank} câu chưa làm. Vẫn nộp bài?`)) return;
    submitted = true;
    activeQuestions.forEach(function (q) {
      const card = document.getElementById("qcard-" + q.id);
      gradeQuestion(q, userAnswers[q.id], card.querySelector(".q-options"), card.querySelector(".q-explain"));
    });
    const btn = document.querySelector(".btn-submit");
    if (btn) btn.remove();
    updateScoreDisplay();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleAnswerClick(q, chosenIdx, optsWrap, explainEl) {
    if (submitted) return;
    if (examMode) {
      userAnswers[q.id] = chosenIdx; // còn được đổi đáp án cho tới khi nộp
      optsWrap.querySelectorAll(".q-opt-btn").forEach(function (btn, idx) {
        btn.classList.toggle("picked", idx === chosenIdx);
      });
      updateScoreDisplay();
      return;
    }
    if (userAnswers[q.id] !== undefined) return;
    userAnswers[q.id] = chosenIdx;
    gradeQuestion(q, chosenIdx, optsWrap, explainEl);
    updateScoreDisplay();
  }

  function gradeQuestion(q, chosenIdx, optsWrap, explainEl) {
    const isCorrect = chosenIdx === q.answer;
    if (isCorrect) {
      wrongSet.delete(q.id);
    } else {
      wrongSet.add(q.id);
    }
    saveWrongSet();
    updatePresetButtons();

    const buttons = optsWrap.querySelectorAll(".q-opt-btn");
    buttons.forEach(function (btn, idx) {
      btn.disabled = true;
      btn.classList.remove("picked");
      if (idx === q.answer) {
        btn.classList.add("correct");
      } else if (idx === chosenIdx && !isCorrect) {
        btn.classList.add("wrong");
      }
    });

    const letters = ["A", "B", "C", "D"];
    const statusText = isCorrect
      ? `<b>Chính xác (+0,20đ)!</b> Đáp án đúng là <b>${letters[q.answer]}</b>.`
      : chosenIdx === undefined
      ? `<b>Bỏ trống.</b> Đáp án đúng là <b>${letters[q.answer]}</b>.`
      : `<b>Chưa đúng!</b> Bạn chọn ${letters[chosenIdx]}, đáp án đúng phải là <b>${letters[q.answer]}</b>.`;

    explainEl.className = "q-explain " + (isCorrect ? "is-correct" : "is-wrong");
    explainEl.innerHTML = `${statusText}<div style="margin-top:6px">${renderMathInString(q.explain)}</div>`;
  }

  function updateScoreDisplay() {
    const total = activeQuestions.length;
    let answered = 0;
    let correct = 0;

    activeQuestions.forEach(function (q) {
      if (userAnswers[q.id] !== undefined) {
        answered++;
        if (userAnswers[q.id] === q.answer) correct++;
      }
    });

    if (examMode && !submitted) {
      document.getElementById("score-points").textContent = "Đang làm bài";
      document.getElementById("score-meta").textContent = `Đã chọn ${answered}/${total} câu`;
      return;
    }

    const pts = (correct * 0.2).toFixed(2).replace(".", ",");
    const maxPts = (total * 0.2).toFixed(2).replace(".", ",");
    document.getElementById("score-points").textContent = `${pts} / ${maxPts} đ`;
    document.getElementById("score-meta").textContent = `Đúng ${correct}/${answered} câu đã làm (Tổng ${total} câu)`;
  }

  // Mobile sidebar helpers
  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
  }

  function initEvents() {
    document.getElementById("btn-mode-study").addEventListener("click", function () {
      setMode("study", true);
    });
    document.getElementById("btn-mode-quiz").addEventListener("click", function () {
      setMode("quiz", true);
    });
    document.getElementById("btn-sidebar-quiz").addEventListener("click", function () {
      setMode("quiz", true);
      applyQuizPreset("matrix10");
    });

    document.getElementById("brand-home").addEventListener("click", function (e) {
      e.preventDefault();
      loadDoc("README.md");
    });

    // Intercept internal .md links inside rendered Markdown
    document.getElementById("doc-content").addEventListener("click", function (e) {
      const link = e.target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || /^(https?:|mailto:)/.test(href)) return;

      if (href.startsWith("#")) {
        e.preventDefault();
        const target = document.getElementById(href.slice(1));
        if (target) target.scrollIntoView({ behavior: "smooth" });
        return;
      }

      if (href.includes(".md")) {
        e.preventDefault();
        const [relFile, hashPart] = href.split("#");
        const lastSlash = currentDocPath.lastIndexOf("/");
        const baseDir = lastSlash >= 0 ? currentDocPath.slice(0, lastSlash) : "";
        const targetPath = resolveRelativePath(baseDir, relFile);
        loadDoc(targetPath, hashPart || null);
      }
    });

    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyQuizPreset(btn.dataset.preset);
      });
    });

    document.getElementById("btn-reset-quiz").addEventListener("click", function () {
      rebuildQuestionList();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("exam-mode").addEventListener("change", function (e) {
      examMode = e.target.checked;
      rebuildQuestionList();
    });

    const menuBtn = document.getElementById("menu-toggle");
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    menuBtn.addEventListener("click", function () {
      const isOpen = sidebar.classList.toggle("open");
      backdrop.classList.toggle("open", isOpen);
    });
    backdrop.addEventListener("click", closeMobileSidebar);
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (window.mermaid) {
      window.mermaid.initialize({ startOnLoad: false, theme: "neutral" });
    }
    buildSidebar();
    buildSlotFilter();
    updatePresetButtons();
    initEvents();
    window.addEventListener("popstate", route);
    route();
  });
})();
