/* =========================================================
   CSS SELECTOR QUEST — điều khiển trò chơi
   ========================================================= */
(function () {
  "use strict";

  const CFG = {
    bossMax: 100,
    playerMax: 120,
    hit: 25,
    counter: 30,
    storageKey: "css-selector-quest-v1"
  };

  const screens = {
    home: document.getElementById("screen-home"),
    map: document.getElementById("screen-map"),
    lesson: document.getElementById("screen-lesson"),
    boss: document.getElementById("screen-boss")
  };

  const el = {
    sparkles: document.getElementById("sparkles"),
    homeProgress: document.getElementById("home-progress"),
    mapProgress: document.getElementById("map-progress"),
    mapPath: document.getElementById("map-path"),
    mapFinal: document.getElementById("map-final"),
    modalRoot: document.getElementById("modal-root"),
    lessonTitle: document.getElementById("lesson-title"),
    lessonSub: document.getElementById("lesson-sub"),
    lessonBody: document.getElementById("lesson-body"),
    lessonScroll: document.querySelector("#screen-lesson .lesson-scroll"),
    bossCta: document.getElementById("boss-cta"),
    arena: document.getElementById("arena"),
    battleChapter: document.getElementById("battle-chapter"),
    bossName: document.getElementById("boss-name"),
    bossTitle: document.getElementById("boss-title"),
    bossSprite: document.getElementById("boss-sprite"),
    bossHpBar: document.getElementById("boss-hp-bar"),
    bossHpLabel: document.getElementById("boss-hp-label"),
    bossFloaters: document.getElementById("boss-floaters"),
    playerSprite: document.getElementById("player-sprite"),
    playerFloaters: document.getElementById("player-floaters"),
    playerHpBar: document.getElementById("player-hp-bar"),
    playerHpLabel: document.getElementById("player-hp-label"),
    qCount: document.getElementById("q-count"),
    qPrompt: document.getElementById("q-prompt"),
    qCodeWrap: document.getElementById("q-code-wrap"),
    qCode: document.getElementById("q-code"),
    qOptions: document.getElementById("q-options"),
    qExplain: document.getElementById("q-explain"),
    combatLog: document.getElementById("combat-log"),
    nextBtn: document.getElementById("btn-next-q"),
    questionCard: document.getElementById("question-card"),
    slash: document.getElementById("slash"),
    vignette: document.getElementById("hit-vignette"),
    screenBoss: screens.boss,
    screenLesson: screens.lesson
  };

  let progress = loadProgress();
  let activeScreen = "home";
  let currentChapterId = null;
  let battle = null;
  let audioCtx = null;

  /* ---------------- Tiện ích ---------------- */

  function $(id) { return document.getElementById(id); }

  function pad2(n) { return String(n).padStart(2, "0"); }

  function getChapter(id) {
    return CHAPTERS.find(function (c) { return c.id === id; });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeCode(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  /* ---------------- Tô màu mã nguồn ---------------- */

  function highlight(code, lang) {
    const escaped = escapeCode(code);
    return lang === "html" ? highlightHtml(escaped) : highlightCss(escaped);
  }

  function highlightCssValue(value) {
    return value
      .replace(/("[^"]*")/g, '<span class="tok-str">$1</span>')
      .replace(/(#[0-9a-fA-F]{3,8})/g, '<span class="tok-num">$1</span>');
  }

  function highlightInlineDeclarations(text) {
    return text.split(/("[^"]*")/g).map(function (part, i) {
      if (i % 2 === 1) return '<span class="tok-str">' + part + "</span>";
      return part
        .replace(/([a-z-]+)(\s*:\s*)/g, '<span class="tok-prop">$1</span><span class="tok-punc">$2</span>')
        .replace(/(#[0-9a-fA-F]{3,8})/g, '<span class="tok-num">$1</span>');
    }).join("");
  }

  function highlightCss(code) {
    return code.split("\n").map(function (line) {
      let codePart = line;
      let comment = "";
      const ci = line.indexOf("/*");
      if (ci !== -1) {
        codePart = line.slice(0, ci);
        comment = line.slice(ci);
      }

      let html;
      const inline = /^(\s*)([^{}]+?)\s*\{\s*([^{}]*?)\s*\}\s*$/.exec(codePart);
      const selector = /^(\s*)([^{}]+?)(\s*\{\s*)$/.exec(codePart);
      const decl = /^(\s*)([a-z-]+)(\s*:\s*)(.+?);\s*$/.exec(codePart);

      if (/^\s*$/.test(codePart)) {
        html = codePart;
      } else if (/^\s*\}\s*$/.test(codePart)) {
        html = '<span class="tok-punc">}</span>';
      } else if (inline) {
        const body = highlightInlineDeclarations(inline[3]);
        html = inline[1] + '<span class="tok-sel">' + inline[2] + "</span>" +
          '<span class="tok-punc">{</span> ' + body + ' <span class="tok-punc">}</span>';
      } else if (selector) {
        html = selector[1] + '<span class="tok-sel">' + selector[2] + "</span>" +
          '<span class="tok-punc">' + selector[3] + "</span>";
      } else if (decl) {
        html = decl[1] + '<span class="tok-prop">' + decl[2] + "</span>" +
          '<span class="tok-punc">' + decl[3] + "</span>" +
          highlightCssValue(decl[4]) + '<span class="tok-punc">;</span>';
      } else if (comment && codePart.trim()) {
        html = '<span class="tok-sel">' + codePart + "</span>";
      } else {
        html = codePart;
      }

      if (comment) {
        html += '<span class="tok-com">' + comment + "</span>";
      }
      return html;
    }).join("\n");
  }

  function highlightHtml(code) {
    return code.replace(/(&lt;)(\/?)([a-zA-Z][\w-]*)((?:(?!&gt;).)*?)(&gt;)/g,
      function (match, open, slash, tag, rest, close) {
        const attrs = rest.split(/("[^"]*")/g).map(function (part, i) {
          if (i % 2 === 1) return '<span class="tok-str">' + part + "</span>";
          return part.replace(/([a-zA-Z-]+)(=)/g, '<span class="tok-attr">$1</span><span class="tok-punc">$2</span>');
        }).join("");
        return '<span class="tok-punc">' + open + slash + "</span>" +
          '<span class="tok-tag">' + tag + "</span>" + attrs +
          '<span class="tok-punc">' + close + "</span>";
      });
  }

  /* ---------------- Âm thanh ---------------- */

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try { audioCtx = new Ctx(); } catch (e) { return null; }
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function tone(freq, dur, type, vol, slideTo, delay) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const start = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), start + dur);
    }
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(vol || 0.05, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.06);
  }

  function sfx(name) {
    if (!progress.sound) return;
    switch (name) {
      case "click":
        tone(620, 0.08, "triangle", 0.035);
        break;
      case "start":
        [392, 523, 659].forEach(function (f, i) { tone(f, 0.18, "triangle", 0.05, null, i * 0.08); });
        break;
      case "hit":
        tone(880, 0.16, "square", 0.045, 160);
        tone(150, 0.22, "sine", 0.08, 55, 0.02);
        break;
      case "hurt":
        tone(150, 0.3, "sawtooth", 0.06, 55);
        tone(90, 0.34, "square", 0.045, 40, 0.03);
        break;
      case "win":
        [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.22, "triangle", 0.055, null, i * 0.11); });
        break;
      case "lose":
        [392, 311, 262, 196].forEach(function (f, i) { tone(f, 0.26, "sine", 0.055, null, i * 0.14); });
        break;
      case "deny":
        tone(190, 0.13, "square", 0.04);
        break;
    }
  }

  function updateSoundButtons() {
    document.querySelectorAll('[id^="btn-sound"]').forEach(function (btn) {
      btn.textContent = progress.sound ? "🔊" : "🔇";
      btn.setAttribute("aria-pressed", progress.sound ? "true" : "false");
    });
  }

  /* ---------------- Tiến trình ---------------- */

  function loadProgress() {
    try {
      const raw = localStorage.getItem(CFG.storageKey);
      if (!raw) return { done: [], sound: true };
      const parsed = JSON.parse(raw);
      const done = Array.isArray(parsed.done)
        ? parsed.done.filter(function (n) { return Number.isInteger(n) && n >= 1 && n <= CHAPTERS.length; })
        : [];
      return { done: done, sound: parsed.sound !== false };
    } catch (e) {
      return { done: [], sound: true };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(CFG.storageKey, JSON.stringify(progress));
    } catch (e) { /* bỏ qua khi không lưu được */ }
  }

  function chapterUnlocked(id) {
    return id === 1 || progress.done.indexOf(id - 1) !== -1;
  }

  /* ---------------- Điều hướng màn hình ---------------- */

  function showScreen(name) {
    Object.keys(screens).forEach(function (key) {
      screens[key].classList.toggle("is-active", key === name);
    });
    activeScreen = name;
    if (name === "home") updateHomeProgress();
    if (name === "map") renderMap();
  }

  function updateHomeProgress() {
    const total = CHAPTERS.length;
    const done = progress.done.length;
    if (done === 0) {
      el.homeProgress.textContent = "Bạn chưa bắt đầu hành trình.";
    } else if (done >= total) {
      el.homeProgress.innerHTML = "Bạn đã chinh phục <strong>tất cả " + total + " ải</strong> 🏆";
    } else {
      const next = CHAPTERS.find(function (c) { return progress.done.indexOf(c.id) === -1; });
      el.homeProgress.innerHTML = "Đã phá <strong>" + done + "/" + total + "</strong> ải · Ải tiếp theo: <strong>" +
        escapeHtml(next ? next.title : "") + "</strong>";
    }
  }

  /* ---------------- Bản đồ ---------------- */

  function renderMap() {
    el.mapProgress.textContent = progress.done.length + " / " + CHAPTERS.length + " ải đã phá";

    el.mapPath.innerHTML = "";
    CHAPTERS.forEach(function (ch) {
      const unlocked = chapterUnlocked(ch.id);
      const done = progress.done.indexOf(ch.id) !== -1;
      const node = document.createElement("button");
      node.type = "button";
      node.className = "map-node" + (done ? " done" : "") + (unlocked ? "" : " locked");
      node.style.setProperty("--accent", ch.accent);
      node.setAttribute("aria-label", "Ải " + ch.id + ": " + ch.title + (unlocked ? "" : " (đã khóa)"));

      node.innerHTML =
        '<span class="node-dot">' +
          '<span class="node-emoji">' + (unlocked ? ch.boss.emoji : "🔒") + "</span>" +
          '<span class="node-index">' + pad2(ch.id) + "</span>" +
          (done ? '<span class="node-check">✓</span>' : "") +
        "</span>" +
        '<span class="node-card">' +
          '<span class="node-ch">ẢI ' + pad2(ch.id) + " · " + escapeHtml(ch.tag) + "</span>" +
          '<span class="node-name">' + escapeHtml(ch.title) + "</span>" +
          '<span class="node-topics">' + escapeHtml(ch.subtitle) + "</span>" +
          '<span class="node-status">' +
            (unlocked
              ? (done ? "Đã phá ải · Chạm để đấu lại" : "Sẵn sàng chiến đấu · Chạm để vào")
              : "Hoàn thành ải trước để mở khóa") +
          "</span>" +
        "</span>";

      node.addEventListener("click", function () {
        if (!unlocked) {
          sfx("deny");
          node.classList.remove("nope");
          void node.offsetWidth;
          node.classList.add("nope");
          setTimeout(function () { node.classList.remove("nope"); }, 450);
          return;
        }
        sfx("click");
        openChapter(ch.id);
      });

      el.mapPath.appendChild(node);
    });

    if (progress.done.length >= CHAPTERS.length) {
      el.mapFinal.innerHTML =
        '<div class="model-trophy">' +
          '<div class="trophy">🏆</div>' +
          "<h3>BẬC THẦY CSS SELECTOR</h3>" +
          "<p>Bạn đã phá toàn bộ " + CHAPTERS.length + " ải và hạ gục mọi trùm canh giữ.</p>" +
        "</div>";
      el.mapFinal.classList.add("show");
    } else {
      el.mapFinal.classList.remove("show");
      el.mapFinal.innerHTML = "";
    }
  }

  /* ---------------- Bài học ---------------- */

  function renderLesson(ch) {
    let html = '<article class="lesson-intro" style="--accent:' + ch.accent + '" data-boss-emoji="' + ch.boss.emoji + '">' +
      '<div class="intro-tag">ẢI ' + pad2(ch.id) + " · " + escapeHtml(ch.tag) + "</div>" +
      "<h3>" + escapeHtml(ch.title) + "</h3>" +
      "<p>" + escapeHtml(ch.intro) + "</p>" +
      '<div class="intro-boss">' + ch.boss.emoji + " Trùm canh giữ: <strong>" +
        escapeHtml(ch.boss.name) + "</strong> — " + escapeHtml(ch.boss.title) + "</div>" +
      "</article>";

    ch.sections.forEach(function (sec, idx) {
      const codes = (sec.codes || []).map(function (c) {
        return '<div class="code-panel">' +
          '<div class="code-label"><span>' + (c.lang === "html" ? "HTML" : "CSS") + "</span></div>" +
          "<pre><code>" + highlight(c.text, c.lang) + "</code></pre>" +
        "</div>";
      }).join("");

      const demo = sec.demo
        ? '<div class="demo-panel">' +
            '<div class="demo-head"><span>KẾT QUẢ</span>' +
              '<span class="demo-hint">' + escapeHtml(sec.demo.hint || "") + "</span></div>" +
            '<iframe class="demo-frame" data-ch="' + ch.id + '" data-sec="' + idx +
              '" title="Minh họa trực quan cho mục ' + (idx + 1) + '"></iframe>' +
          "</div>"
        : "";

      html += '<article class="lesson-section" style="--accent:' + ch.accent + '">' +
        '<div class="section-head">' +
          '<span class="section-index">' + pad2(idx + 1) + "</span>" +
          "<h3>" + sec.h + "</h3>" +
        "</div>" +
        '<div class="section-body">' + sec.body + "</div>" +
        codes +
        demo +
        (sec.tip ? '<div class="section-tip">' + sec.tip + "</div>" : "") +
      "</article>";
    });

    html += '<article class="sheet">' +
      "<h3>📜 Bảng tổng hợp nhanh</h3>" +
      '<p class="sheet-sub">Ôn lại toàn bộ bộ chọn của chương trước khi khiêu chiến.</p>' +
      ch.sheet.map(function (row) {
        return '<div class="sheet-row"><code>' + escapeHtml(row.sel) + "</code><span>" +
          escapeHtml(row.desc) + "</span></div>";
      }).join("") +
    "</article>";

    return html;
  }

  function renderBossCta(ch) {
    const done = progress.done.indexOf(ch.id) !== -1;
    return '<div class="cta-card">' +
      '<div class="cta-emoji">' + ch.boss.emoji + "</div>" +
      '<div class="cta-info">' +
        "<h3>Trùm ải: " + escapeHtml(ch.boss.name) + "</h3>" +
        "<p>" + escapeHtml(ch.boss.title) + " đang chờ. Trả lời đúng để tung đòn gây " +
          CFG.hit + " sát thương — trả lời sai sẽ bị phản đòn " + CFG.counter + " máu.</p>" +
        '<span class="cta-note">' + ch.questions.length + " câu hỏi · Trùm " + CFG.bossMax +
          " HP · Bạn " + CFG.playerMax + " HP</span>" +
      "</div>" +
      '<button class="btn btn-primary" id="cta-fight" type="button">⚔ ' +
        (done ? "ĐẤU LẠI" : "THỬ THÁCH TRÙM") + "</button>" +
    "</div>";
  }

  function applyDemoFrames() {
    el.lessonBody.querySelectorAll(".demo-frame").forEach(function (frame) {
      const ch = getChapter(Number(frame.dataset.ch));
      const sec = ch && ch.sections[Number(frame.dataset.sec)];
      if (!sec || !sec.demo) return;
      frame.style.height = (sec.demo.height || 150) + "px";
      frame.srcdoc = buildDemoDocument(sec.demo);
    });
  }

  function buildDemoDocument(demo) {
    return "<!DOCTYPE html><html lang=\"vi\"><head><meta charset=\"utf-8\"><style>" +
      ":root{color-scheme:dark}" +
      "*{box-sizing:border-box}" +
      "body{margin:0;padding:14px;background:#0b1026;color:#e8ecff;" +
      "font-family:'Be Vietnam Pro','Segoe UI',system-ui,sans-serif;font-size:14px;line-height:1.6}" +
      "h1,h2,h3,h4,p,ul,ol,blockquote{margin:6px 0}" +
      "ul,ol{padding-left:20px}" +
      "a{color:#8fd0ff}" +
      "table{border-collapse:collapse;width:100%}" +
      "td,th{padding:5px 8px}" +
      demo.css +
      "</style></head><body>" + demo.html + "</body></html>";
  }

  function openChapter(id) {
    const ch = getChapter(id);
    if (!ch) return;
    currentChapterId = id;
    el.screenLesson.style.setProperty("--accent", ch.accent);
    el.lessonTitle.textContent = "Ải " + pad2(ch.id) + " — " + ch.title;
    el.lessonSub.textContent = ch.sections.length + " mục kiến thức · Trùm " + ch.boss.name;
    el.lessonBody.innerHTML = renderLesson(ch);
    el.bossCta.innerHTML = renderBossCta(ch);
    applyDemoFrames();
    el.lessonScroll.scrollTop = 0;

    const fightBtn = document.getElementById("cta-fight");
    if (fightBtn) {
      fightBtn.addEventListener("click", function () {
        sfx("start");
        startBattle(ch.id);
      });
    }
    showScreen("lesson");
  }

  /* ---------------- Trận đấu ---------------- */

  function prepareQuestions(ch) {
    return ch.questions.map(function (q) {
      const options = q.options.map(function (text, i) {
        return { text: text, correct: i === q.answer };
      });
      shuffle(options);
      return {
        prompt: q.prompt,
        code: q.code || null,
        explain: q.explain,
        options: options,
        correctIndex: options.findIndex(function (o) { return o.correct; })
      };
    });
  }

  function startBattle(chapterId) {
    const ch = getChapter(chapterId);
    if (!ch) return;
    currentChapterId = chapterId;
    battle = {
      chapter: ch,
      bossHp: CFG.bossMax,
      playerHp: CFG.playerMax,
      idx: 0,
      locked: false,
      over: false,
      answered: 0,
      correctCount: 0,
      questions: prepareQuestions(ch)
    };

    el.screenBoss.style.setProperty("--accent", ch.accent);
    el.battleChapter.textContent = "ẢI " + pad2(ch.id) + " · " + ch.title.toUpperCase();
    el.bossName.textContent = ch.boss.name;
    el.bossTitle.textContent = ch.boss.title;
    el.bossSprite.textContent = ch.boss.emoji;
    el.bossSprite.className = "boss-sprite";
    el.playerSprite.className = "player-sprite";
    el.arena.classList.remove("shake");
    el.vignette.classList.remove("active");
    el.slash.classList.remove("active");
    el.bossFloaters.innerHTML = "";
    el.playerFloaters.innerHTML = "";
    updateBars();

    showScreen("boss");
    renderQuestion();
    sfx("start");
  }

  function updateBars() {
    if (!battle) return;
    const bossPct = (battle.bossHp / CFG.bossMax) * 100;
    const playerPct = (battle.playerHp / CFG.playerMax) * 100;
    el.bossHpBar.style.width = bossPct + "%";
    el.bossHpLabel.textContent = battle.bossHp + " / " + CFG.bossMax;
    el.bossHpBar.classList.toggle("low", bossPct > 0 && bossPct <= 25);
    el.playerHpBar.style.width = playerPct + "%";
    el.playerHpLabel.textContent = battle.playerHp + " / " + CFG.playerMax;
    el.playerHpBar.classList.toggle("low", playerPct > 0 && playerPct <= 25);
  }

  function renderQuestion() {
    const q = battle.questions[battle.idx];
    battle.locked = false;

    el.qCount.textContent = "Câu " + (battle.idx + 1) + " / " + battle.questions.length;
    el.qPrompt.innerHTML = q.prompt;

    if (q.code) {
      el.qCodeWrap.classList.remove("hidden");
      el.qCode.innerHTML = highlight(q.code.text, q.code.lang);
    } else {
      el.qCodeWrap.classList.add("hidden");
      el.qCode.innerHTML = "";
    }

    el.qOptions.innerHTML = "";
    q.options.forEach(function (opt, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.innerHTML = '<span class="option-letter">' + "ABCD".charAt(i) + "</span>" +
        '<span class="option-text">' + escapeHtml(opt.text) + "</span>";
      btn.addEventListener("click", function () { answer(i); });
      el.qOptions.appendChild(btn);
    });

    el.qExplain.className = "explain";
    el.qExplain.innerHTML = "";
    el.nextBtn.classList.add("hidden");
    el.combatLog.innerHTML = "Chọn đáp án để tấn công!";
    el.questionCard.scrollTop = 0;
  }

  function answer(index) {
    if (!battle || battle.locked || battle.over) return;
    const q = battle.questions[battle.idx];
    battle.locked = true;
    battle.answered += 1;

    const buttons = Array.prototype.slice.call(el.qOptions.querySelectorAll(".option"));
    buttons.forEach(function (btn) { btn.disabled = true; });
    buttons[q.correctIndex].classList.add("correct");

    const isCorrect = index === q.correctIndex;

    if (isCorrect) {
      battle.correctCount += 1;
      battle.bossHp = Math.max(0, battle.bossHp - CFG.hit);

      el.bossSprite.classList.add("hurt");
      el.slash.classList.remove("active");
      void el.slash.offsetWidth;
      el.slash.classList.add("active");
      spawnDamage(el.bossFloaters, "boss", "-" + CFG.hit, "SÁT THƯƠNG");
      sfx("hit");
      el.combatLog.innerHTML = "Trúng đích! <strong>" + escapeHtml(battle.chapter.boss.name) +
        "</strong> mất " + CFG.hit + " HP.";
      el.qExplain.className = "explain show";
      el.qExplain.innerHTML = "<strong>✅ Chính xác!</strong> " + q.explain;

      setTimeout(function () { el.bossSprite.classList.remove("hurt"); }, 520);
      setTimeout(function () { el.slash.classList.remove("active"); }, 430);
    } else {
      buttons[index].classList.add("wrong");
      buttons.forEach(function (btn, i) {
        if (i !== q.correctIndex && i !== index) btn.classList.add("dim");
      });

      battle.playerHp = Math.max(0, battle.playerHp - CFG.counter);
      el.playerSprite.classList.add("hurt");
      el.arena.classList.add("shake");
      el.vignette.classList.remove("active");
      void el.vignette.offsetWidth;
      el.vignette.classList.add("active");
      spawnDamage(el.playerFloaters, "player", "-" + CFG.counter, "PHẢN ĐÒN");
      sfx("hurt");
      el.combatLog.innerHTML = "Sai rồi! <strong>" + escapeHtml(battle.chapter.boss.name) +
        "</strong> phản đòn — bạn mất " + CFG.counter + " HP.";
      el.qExplain.className = "explain show bad";
      el.qExplain.innerHTML = "<strong>💥 Sai rồi!</strong> " + q.explain;

      setTimeout(function () { el.playerSprite.classList.remove("hurt"); }, 520);
      setTimeout(function () { el.arena.classList.remove("shake"); }, 460);
      setTimeout(function () { el.vignette.classList.remove("active"); }, 580);
    }

    updateBars();

    if (battle.bossHp <= 0) {
      el.nextBtn.textContent = "Kết liễu ➜";
    } else if (battle.playerHp <= 0) {
      el.nextBtn.textContent = "Xem kết quả ➜";
    } else {
      el.nextBtn.textContent = "Tiếp tục ➜";
    }
    el.nextBtn.classList.remove("hidden");
  }

  function spawnDamage(container, target, text, label) {
    const node = document.createElement("div");
    node.className = "dmg " + target;
    node.innerHTML = text + "<small>" + label + "</small>";
    container.appendChild(node);
    setTimeout(function () {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 1100);
  }

  function nextQuestion() {
    if (!battle || !battle.locked || battle.over) return;

    if (battle.bossHp <= 0) {
      finishBattle(true, "defeated");
      return;
    }
    if (battle.playerHp <= 0) {
      finishBattle(false, "player-down");
      return;
    }
    if (battle.idx >= battle.questions.length - 1) {
      finishBattle(false, "boss-survives");
      return;
    }
    battle.idx += 1;
    renderQuestion();
  }

  function finishBattle(win, reason) {
    if (!battle || battle.over) return;
    battle.over = true;
    const ch = battle.chapter;

    if (win) {
      sfx("win");
      el.bossSprite.classList.remove("hurt");
      el.bossSprite.classList.add("boss-dead");
      if (progress.done.indexOf(ch.id) === -1) {
        progress.done.push(ch.id);
        saveProgress();
      }
      setTimeout(function () {
        if (activeScreen !== "boss") return;
        if (ch.id === CHAPTERS.length && progress.done.length >= CHAPTERS.length) {
          showFinalModal();
        } else {
          showVictoryModal(ch);
        }
      }, 900);
    } else {
      sfx("lose");
      setTimeout(function () {
        if (activeScreen !== "boss") return;
        showDefeatModal(ch, reason);
      }, 450);
    }
  }

  /* ---------------- Modal ---------------- */

  function openModal(content, opts) {
    opts = opts || {};
    closeModal();
    el.modalRoot.innerHTML =
      '<div class="modal-backdrop"></div>' +
      '<div class="modal-card ' + (opts.tone || "") + '">' +
        content +
        '<div class="modal-actions"></div>' +
      "</div>";
    const actionsEl = el.modalRoot.querySelector(".modal-actions");
    (opts.actions || []).forEach(function (action) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn " + (action.cls || "btn-ghost");
      btn.textContent = action.label;
      btn.addEventListener("click", function () {
        sfx("click");
        action.fn();
      });
      actionsEl.appendChild(btn);
    });
    el.modalRoot.classList.add("open");
    const first = actionsEl.querySelector("button");
    if (first) setTimeout(function () { first.focus(); }, 60);
  }

  function closeModal() {
    el.modalRoot.classList.remove("open");
    el.modalRoot.innerHTML = "";
  }

  function showVictoryModal(ch) {
    const b = battle;
    const next = CHAPTERS.find(function (c) { return c.id === ch.id + 1; });
    const content =
      '<div class="modal-icon">🎉</div>' +
      "<h3>Chiến thắng!</h3>" +
      "<p>Bạn đã hạ gục <strong>" + escapeHtml(ch.boss.name) + "</strong> và phá ải " +
        pad2(ch.id) + ". Kiến thức CSS Selector của bạn đang mạnh lên từng ngày!</p>" +
      '<div class="modal-stats">' +
        '<div class="modal-stat"><strong>' + b.correctCount + "/" + b.answered + "</strong>Câu đúng</div>" +
        '<div class="modal-stat"><strong>' + b.playerHp + "</strong>Máu còn lại</div>" +
        '<div class="modal-stat"><strong>' + (b.correctCount * CFG.hit) + "</strong>Sát thương</div>" +
      "</div>";

    const actions = [];
    if (next) {
      actions.push({
        label: "Học ải tiếp theo ➜",
        cls: "btn-primary",
        fn: function () { closeModal(); openChapter(next.id); }
      });
    }
    actions.push({
      label: "Bản đồ ải",
      cls: "btn-ghost",
      fn: function () { closeModal(); showScreen("map"); }
    });
    actions.push({
      label: "Đấu lại ải này",
      cls: "btn-ghost",
      fn: function () { closeModal(); startBattle(ch.id); }
    });

    openModal(content, { tone: "win", actions: actions });
  }

  function showDefeatModal(ch, reason) {
    const b = battle;
    const playerDown = reason === "player-down";
    const content =
      '<div class="modal-icon">' + (playerDown ? "💀" : "🛡️") + "</div>" +
      "<h3>" + (playerDown ? "Bạn đã gục ngã!" : "Trùm vẫn trụ vững!") + "</h3>" +
      "<p>" + (playerDown
        ? "Bạn đã cạn máu trước khi hạ gục trùm. Đọc lại lý thuyết và chú ý các bộ chọn bẫy, rồi quay lại phục thù nhé!"
        : "Bạn đã trả lời hết " + b.questions.length + " câu nhưng trùm vẫn còn " + b.bossHp +
          " HP. Cần thêm những đòn chính xác để kết liễu!") + "</p>" +
      '<div class="modal-stats">' +
        '<div class="modal-stat"><strong>' + b.correctCount + "/" + b.answered + "</strong>Câu đúng</div>" +
        '<div class="modal-stat"><strong>' + b.playerHp + "</strong>Máu còn lại</div>" +
        '<div class="modal-stat"><strong>' + b.bossHp + "</strong>Máu trùm</div>" +
      "</div>";

    openModal(content, {
      tone: "lose",
      actions: [
        {
          label: "Thử lại trận đấu",
          cls: "btn-primary",
          fn: function () { closeModal(); startBattle(ch.id); }
        },
        {
          label: "Ôn lại lý thuyết",
          cls: "btn-ghost",
          fn: function () { closeModal(); openChapter(ch.id); }
        },
        {
          label: "Bản đồ ải",
          cls: "btn-ghost",
          fn: function () { closeModal(); showScreen("map"); }
        }
      ]
    });
  }

  function showFinalModal() {
    const content =
      '<div class="modal-icon">🏆</div>' +
      "<h3>BẬC THẦY CSS SELECTOR!</h3>" +
      "<p>Bạn đã phá toàn bộ " + CHAPTERS.length + " ải và hạ gục mọi trùm canh giữ. " +
        "Từ bộ chọn cơ bản đến :has() tối thượng — bạn đã làm chủ cuộc chơi!</p>" +
      '<div class="modal-stats">' +
        '<div class="modal-stat"><strong>' + CHAPTERS.length + "/" + CHAPTERS.length + "</strong>Ải đã phá</div>" +
        '<div class="modal-stat"><strong>' + CHAPTERS.length + "</strong>Trùm bị hạ</div>" +
        '<div class="modal-stat"><strong>8</strong>Chương kiến thức</div>' +
      "</div>";

    openModal(content, {
      tone: "final",
      actions: [
        {
          label: "Về trang chủ",
          cls: "btn-primary",
          fn: function () { closeModal(); showScreen("home"); }
        },
        {
          label: "Xem lại bản đồ",
          cls: "btn-ghost",
          fn: function () { closeModal(); showScreen("map"); }
        }
      ]
    });
    spawnConfetti();
  }

  function spawnConfetti() {
    const colors = ["#ffd75e", "#7c5cff", "#4de1ff", "#ff4d6d", "#3ee08f", "#ffb347"];
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    for (let i = 0; i < 80; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
      piece.style.setProperty("--c", colors[Math.floor(Math.random() * colors.length)]);
      piece.style.setProperty("--dur", (2.6 + Math.random() * 2.4).toFixed(2) + "s");
      piece.style.setProperty("--delay", (Math.random() * 1.2).toFixed(2) + "s");
      piece.style.setProperty("--rot", Math.round(360 + Math.random() * 720) + "deg");
      piece.style.width = (6 + Math.random() * 6).toFixed(0) + "px";
      piece.style.height = (9 + Math.random() * 8).toFixed(0) + "px";
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    setTimeout(function () {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }, 5200);
  }

  /* ---------------- Sự kiện tĩnh ---------------- */

  function buildSparkles() {
    if (!el.sparkles) return;
    for (let i = 0; i < 30; i++) {
      const spark = document.createElement("span");
      spark.className = "spark";
      spark.style.setProperty("--x", (Math.random() * 100).toFixed(2) + "%");
      spark.style.setProperty("--y", (Math.random() * 100).toFixed(2) + "%");
      spark.style.setProperty("--s", (1.5 + Math.random() * 3).toFixed(1) + "px");
      spark.style.setProperty("--dur", (3.5 + Math.random() * 5).toFixed(2) + "s");
      spark.style.setProperty("--delay", (Math.random() * 7).toFixed(2) + "s");
      el.sparkles.appendChild(spark);
    }
  }

  function showLeaveBattleModal() {
    if (!battle || battle.over) {
      battle = null;
      showScreen("map");
      return;
    }
    openModal(
      '<div class="modal-icon">⚔️</div>' +
      "<h3>Rời trận đấu?</h3>" +
      "<p>Tiến trình của trận đấu này sẽ mất. Bạn vẫn có thể quay lại khiêu chiến trùm bất cứ lúc nào.</p>",
      {
        actions: [
          {
            label: "Tiếp tục chiến đấu",
            cls: "btn-primary",
            fn: function () { closeModal(); }
          },
          {
            label: "Rời trận",
            cls: "btn-danger",
            fn: function () { closeModal(); battle = null; showScreen("map"); }
          }
        ]
      }
    );
  }

  function showResetModal() {
    openModal(
      '<div class="modal-icon">↺</div>' +
      "<h3>Xóa toàn bộ tiến trình?</h3>" +
      "<p>Mọi ải đã phá sẽ bị khóa lại và bạn sẽ bắt đầu hành trình từ Ải 01. Hành động này không thể hoàn tác.</p>",
      {
        tone: "lose",
        actions: [
          {
            label: "Giữ lại tiến trình",
            cls: "btn-ghost",
            fn: function () { closeModal(); }
          },
          {
            label: "Xóa tất cả",
            cls: "btn-danger",
            fn: function () {
              progress = { done: [], sound: progress.sound };
              saveProgress();
              closeModal();
              updateHomeProgress();
              if (activeScreen === "map") renderMap();
              sfx("deny");
            }
          }
        ]
      }
    );
  }

  function bindEvents() {
    buildSparkles();
    updateSoundButtons();

    const startBtn = $("btn-start");
    if (startBtn) {
      startBtn.addEventListener("click", function () {
        sfx("start");
        showScreen("map");
      });
    }

    document.querySelectorAll("[data-go]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        sfx("click");
        showScreen(btn.dataset.go);
      });
    });

    ["btn-sound", "btn-sound-map", "btn-sound-battle"].forEach(function (id) {
      const btn = $(id);
      if (!btn) return;
      btn.addEventListener("click", function () {
        progress.sound = !progress.sound;
        saveProgress();
        updateSoundButtons();
        if (progress.sound) sfx("click");
      });
    });

    const resetBtn = $("btn-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        sfx("click");
        showResetModal();
      });
    }

    const bossQuick = $("btn-boss-quick");
    if (bossQuick) {
      bossQuick.addEventListener("click", function () {
        if (!currentChapterId) return;
        sfx("start");
        startBattle(currentChapterId);
      });
    }

    const nextBtn = $("btn-next-q");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        sfx("click");
        nextQuestion();
      });
    }

    const leaveBtn = $("btn-leave-battle");
    if (leaveBtn) {
      leaveBtn.addEventListener("click", function () {
        sfx("click");
        showLeaveBattleModal();
      });
    }

    document.addEventListener("pointerdown", function () {
      if (progress.sound) ensureAudio();
    }, { once: true });

    document.addEventListener("keydown", function (event) {
      if (el.modalRoot.classList.contains("open")) return;
      if (activeScreen !== "boss" || !battle || battle.over) return;

      if (event.key >= "1" && event.key <= "4") {
        const idx = Number(event.key) - 1;
        const q = battle.questions[battle.idx];
        if (!battle.locked && q && idx < q.options.length) {
          answer(idx);
        }
        return;
      }
      if ((event.key === "Enter" || event.key === " ") && !el.nextBtn.classList.contains("hidden")) {
        event.preventDefault();
        nextQuestion();
      }
    });
  }

  /* ---------------- Khởi động ---------------- */

  function init() {
    CHAPTERS.sort(function (a, b) { return a.id - b.id; });
    bindEvents();
    updateHomeProgress();
    showScreen("home");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
