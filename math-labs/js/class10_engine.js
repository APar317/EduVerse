/**
 * EduVerse — Class 10 CBSE/NCERT Mathematics Interactive Engine
 * Modes: Explore | Learn Step-by-Step | Challenge | Adaptive Quiz
 * Includes: Explainable Adaptive Difficulty (Foundation / Medium / Hard),
 *           Formula Reference Cards, Interactive Proof Tutor Support,
 *           Bilingual UI (English / हिन्दी), and Genuine XP/Badges Mastery.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'eduverse_cl10_progress_v1';

  const CH_TITLES_HI = {
    1: 'वास्तविक संख्याएँ',
    2: 'बहुपद',
    3: 'दो चरों वाले रैखिक समीकरण युग्म',
    4: 'द्विघात समीकरण',
    5: 'समांतर श्रेढ़ियाँ (AP)',
    6: 'त्रिभुज',
    7: 'निर्देशांक ज्यामिति',
    8: 'त्रिकोणमिति का परिचय',
    9: 'त्रिकोणमिति के कुछ अनुप्रयोग',
    10: 'वृत्त',
    11: 'वृत्तों से संबंधित क्षेत्रफल',
    12: 'पृष्ठीय क्षेत्रफल और आयतन',
    13: 'सांख्यिकी',
    14: 'प्रायिकता'
  };

  const UI_DICT = {
    en: {
      explore: 'Explore',
      learn: 'Learn Step-by-Step',
      challenge: 'Challenge',
      quiz: 'Adaptive Quiz',
      conceptIntro: 'Concept Introduction',
      realWorld: 'Real-World Application',
      keyTerms: 'Key Terms & Conditions',
      howExp: 'How to Experiment',
      formulaRef: 'Formula Reference',
      hintBtn: 'Hint',
      hideHint: 'Hide Hint',
      verifyBtn: 'Verify Solution',
      whyBtn: 'Why Does This Happen?',
      mistakeBtn: 'Common Misconceptions',
      prev: '← Prev',
      next: 'Next Step →',
      completeLearn: 'Complete Guided Lesson (+10 XP)',
      learnedDone: '✓ Learned (+10 XP)',
      backSim: '🔬 Back to Simulations',
      retakeQuiz: '↺ Retake Adaptive Quiz',
      adaptiveLabel: 'Adaptive Engine'
    },
    hi: {
      explore: 'खोजें (Explore)',
      learn: 'चरणबद्ध सीखें',
      challenge: 'चुनौती (Challenge)',
      quiz: 'अनुकूली क्विज़',
      conceptIntro: 'अवधारणा परिचय',
      realWorld: 'दैनिक जीवन में उपयोग',
      keyTerms: 'मुख्य शब्द और शर्तें',
      howExp: 'प्रयोग कैसे करें',
      formulaRef: 'सूत्र संदर्भ (Formula Reference)',
      hintBtn: 'संकेत (Hint)',
      hideHint: 'संकेत छिपाएँ',
      verifyBtn: 'उत्तर जाँचें',
      whyBtn: 'ऐसा क्यों होता है?',
      mistakeBtn: 'सामान्य गलतियाँ',
      prev: '← पिछला',
      next: 'अगला चरण →',
      completeLearn: 'चरणबद्ध पाठ पूर्ण करें (+10 XP)',
      learnedDone: '✓ पूर्ण (+10 XP)',
      backSim: '🔬 सिमुलेशन पर लौटें',
      retakeQuiz: '↺ क्विज़ पुनः शुरू करें',
      adaptiveLabel: 'अनुकूली प्रणाली'
    }
  };

  const BADGES = [
    { id: 'c10_first', icon: '🌟', name: 'Class 10 Trailblazer', desc: 'Complete your first Guided Lesson or Challenge in Class 10.' },
    { id: 'c10_algebra', icon: '🧮', name: 'Algebra & Roots Master', desc: 'Solve a Challenge in Real Numbers, Polynomials, Linear Pairs, Quadratics, or AP (Ch 1–5).' },
    { id: 'c10_geo', icon: '📐', name: 'Geometry & Proofs Sage', desc: 'Solve a Challenge in Triangles, Coordinate Geometry, or Circles (Ch 6, 7, 10).' },
    { id: 'c10_trig', icon: '📏', name: 'Trigonometry Navigator', desc: 'Solve a Challenge in Trigonometry or Heights & Distances (Ch 8–9).' },
    { id: 'c10_mens', icon: '🧊', name: '3D Mensuration Architect', desc: 'Solve a Challenge in Areas Related to Circles or Surface Areas & Volumes (Ch 11–12).' },
    { id: 'c10_data', icon: '📊', name: 'Statistics & Chance Analyst', desc: 'Solve a Challenge in Statistics or Probability (Ch 13–14).' },
    { id: 'c10_quiz_ace', icon: '🏆', name: 'Board Exam Ace', desc: 'Score 80% or higher in any Class 10 Chapter Quiz.' },
    { id: 'c10_scholar', icon: '🎓', name: 'NCERT Class 10 Scholar', desc: 'Earn 300+ verified XP across simulations and quizzes.' }
  ];

  function defaultStore() {
    return {
      xp: 0,
      streak: 0,
      bestStreak: 0,
      learned: {},
      challenged: {},
      reflections: {},
      proofMastered: {},
      quizMastery: {},
      chapterBest: {},
      topicStats: {}, // topic -> { attempts, correct }
      adaptiveState: {}, // chNum -> { tier, reason }
      badges: []
    };
  }

  const Class10Engine = {
    mode: 'explore', // 'explore' | 'learn' | 'challenge' | 'quiz'
    lang: (function () { try { return localStorage.getItem('eduverse_cl10_lang') || 'en'; } catch (_) { return 'en'; } })(),
    learnStepIdx: {},
    challengeFeedback: {},
    proofState: {}, // modId -> { revealedSteps, selectedReason, reasonFeedback }
    showBadgesDrawer: false,

    quiz: {
      active: false,
      chNum: 1,
      mode: 'adaptive', // 'adaptive' | 'foundation' | 'medium' | 'hard'
      adaptiveTier: 'foundation',
      adaptiveReason: 'Starting at Foundation to build core conceptual fluency.',
      consecCorrect: 0,
      consecWrong: 0,
      pool: [],
      askedIds: new Set(),
      currentQ: null,
      maxQuestions: 10,
      qIndex: 0,
      score: 0,
      correctCount: 0,
      answered: false,
      selectedVal: null,
      startTime: 0,
      remainingSec: 60,
      timerId: null,
      history: [],
      finished: false
    },

    t(key) {
      const dict = UI_DICT[this.lang] || UI_DICT.en;
      return dict[key] || UI_DICT.en[key] || key;
    },

    toggleLang() {
      this.lang = this.lang === 'en' ? 'hi' : 'en';
      try { localStorage.setItem('eduverse_cl10_lang', this.lang); } catch (_) {}
      if (global.MathLabCore) global.MathLabCore.renderShell();
    },

    loadStore() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultStore();
        return Object.assign(defaultStore(), JSON.parse(raw) || {});
      } catch (_) {
        return defaultStore();
      }
    },

    saveStore(st) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
      } catch (_) {}
    },

    awardBadge(store, id) {
      if (!store.badges.includes(id)) store.badges.push(id);
    },

    checkBadges(store, chNum) {
      if (Object.keys(store.learned).length > 0 || Object.keys(store.challenged).length > 0) {
        this.awardBadge(store, 'c10_first');
      }
      const chKeys = Object.keys(store.challenged);
      if (chKeys.some(k => /^10\.[1-5]\./.test(k))) this.awardBadge(store, 'c10_algebra');
      if (chKeys.some(k => /^10\.(6|7|10)\./.test(k))) this.awardBadge(store, 'c10_geo');
      if (chKeys.some(k => /^10\.[89]\./.test(k))) this.awardBadge(store, 'c10_trig');
      if (chKeys.some(k => /^10\.(11|12)\./.test(k))) this.awardBadge(store, 'c10_mens');
      if (chKeys.some(k => /^10\.(13|14)\./.test(k))) this.awardBadge(store, 'c10_data');
      if (Object.values(store.chapterBest).some(v => v >= 80)) this.awardBadge(store, 'c10_quiz_ace');
      if (store.xp >= 300) this.awardBadge(store, 'c10_scholar');
    },

    stopQuizTimer() {
      if (this.quiz.timerId) {
        clearInterval(this.quiz.timerId);
        this.quiz.timerId = null;
      }
    },

    onModuleChange() {
      this.stopQuizTimer();
      if (this.mode === 'quiz') this.mode = 'explore';
      this.showBadgesDrawer = false;
    },

    setMode(nextMode) {
      this.stopQuizTimer();
      this.mode = nextMode;
      this.showBadgesDrawer = false;
      if (nextMode === 'quiz') {
        const ch = global.MathLabCore && global.MathLabCore.getChapter();
        if (ch) this.startQuiz(ch.num, this.quiz.mode || 'adaptive');
      }
      if (global.MathLabCore) {
        if (global.MathLabCore.pageMode !== 'sim') {
          global.MathLabCore.pageMode = 'sim';
          global.MathLabCore.syncPageUrl();
        }
        global.MathLabCore.renderShell();
      }
    },

    toggleBadges() {
      this.showBadgesDrawer = !this.showBadgesDrawer;
      if (global.MathLabCore) global.MathLabCore.renderShell();
    },

    getChapterProgress(ch) {
      const store = this.loadStore();
      if (!ch || !ch.modules) return { done: 0, total: 0, pct: 0 };
      const total = ch.modules.length;
      let done = 0;
      ch.modules.forEach(m => {
        if (store.learned[m.id] || store.challenged[m.id]) done++;
      });
      return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
    },

    renderTopStrip(ch, mod) {
      const store = this.loadStore();
      const prog = this.getChapterProgress(ch);
      const modes = [
        { id: 'explore', icon: '🔬', label: this.t('explore') },
        { id: 'learn', icon: '📘', label: this.t('learn') },
        { id: 'challenge', icon: '🎯', label: this.t('challenge') },
        { id: 'quiz', icon: '📝', label: this.t('quiz') }
      ];
      const hiSub = this.lang === 'hi' && CH_TITLES_HI[ch.num]
        ? `<div class="c10-hi-banner" lang="hi"><strong>अध्याय ${ch.num}:</strong> ${CH_TITLES_HI[ch.num]} • सभी प्रमुख अवधारणाएँ और सूत्र द्विभाषी मोड में</div>`
        : '';

      return `
        <div class="c9-top-bar" role="region" aria-label="Class 10 Learning Modes and Progress">
          <div class="c9-mode-tabs" role="tablist" aria-label="Class 10 Learning Modes">
            ${modes.map(m => `
              <button class="c9-mode-btn ${this.mode === m.id ? 'active' : ''}"
                role="tab" aria-selected="${this.mode === m.id ? 'true' : 'false'}"
                onclick="Class10Engine.setMode('${m.id}')">
                <span>${m.icon}</span><span>${m.label}</span>
              </button>
            `).join('')}
          </div>
          <div class="c9-gamify-bar">
            <button class="c10-lang-btn" onclick="Class10Engine.toggleLang()" aria-label="Switch language between English and Hindi" title="Toggle English / हिन्दी">
              🌐 ${this.lang === 'en' ? 'EN / हिंदी' : 'हिंदी / EN'}
            </button>
            <span class="c9-stat-pill xp" title="Verified Experience Points">⚡ ${store.xp} XP</span>
            <span class="c9-stat-pill streak" title="Current Correct Streak">🔥 ${store.streak}</span>
            <span class="c9-stat-pill prog" title="Chapter Completion">${prog.done}/${prog.total} (${prog.pct}%)</span>
            <button class="c9-badge-btn ${this.showBadgesDrawer ? 'active' : ''}" onclick="Class10Engine.toggleBadges()">
              🏅 ${store.badges.length}/${BADGES.length}
            </button>
          </div>
        </div>
        ${hiSub}
        ${this.showBadgesDrawer ? this.renderBadgesDrawer(store) : ''}
      `;
    },

    renderBadgesDrawer(store) {
      return `
        <div class="c9-badges-drawer">
          <div class="c9-badges-head">
            <div>
              <strong>Class 10 Board Mastery &amp; Achievements</strong>
              <span class="c9-badges-sub">Best Streak: ${store.bestStreak} • Learned: ${Object.keys(store.learned).length} • Challenges Solved: ${Object.keys(store.challenged).length} • Proofs Mastered: ${Object.keys(store.proofMastered).length}</span>
            </div>
            <button class="ml-btn" onclick="Class10Engine.toggleBadges()">Close</button>
          </div>
          <div class="c9-badges-grid">
            ${BADGES.map(b => {
              const unlocked = store.badges.includes(b.id);
              return `
                <div class="c9-badge-card ${unlocked ? 'unlocked' : 'locked'}">
                  <div class="c9-badge-ico">${unlocked ? b.icon : '🔒'}</div>
                  <div>
                    <div class="c9-badge-name">${b.name}</div>
                    <div class="c9-badge-desc">${b.desc}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    },

    renderLearningPanel(el, ch, mod, H) {
      const store = this.loadStore();
      if (this.mode === 'learn') {
        const steps = this.getGuidedSteps(mod);
        const curIdx = Math.min(steps.length - 1, this.learnStepIdx[mod.id] || 0);
        const isLearned = !!store.learned[mod.id];
        el.innerHTML = `
          <h3 class="ml-topic-heading">${H.escapeHtml(this.lang === 'hi' && mod.titleHi ? mod.titleHi : mod.title)}</h3>
          <div class="ml-box ml-box-blue">
            <strong class="ml-box-lbl">${this.t('learn')} (${curIdx + 1} / ${steps.length})</strong>
            Follow every conceptual step and watch the simulation + derivations update simultaneously.
          </div>
          <div class="c9-steps-list">
            ${steps.map((s, idx) => `
              <div class="c9-step-card ${idx === curIdx ? 'active' : idx < curIdx ? 'done' : ''}">
                <div class="c9-step-head" onclick="Class10Engine.goLearnStep('${mod.id}', ${idx})">
                  <span class="c9-step-num">${idx < curIdx || isLearned ? '✓' : idx + 1}</span>
                  <strong>${H.escapeHtml(s.title)}</strong>
                </div>
                ${idx === curIdx ? `
                  <p class="c9-step-body">${H.escapeHtml(s.text)}</p>
                  ${s.actionName ? `<button class="ml-btn primary" onclick="Class10Engine.applyStepAction('${mod.id}', ${idx})">▶ Try Live on Canvas</button>` : ''}
                ` : ''}
              </div>
            `).join('')}
          </div>
          <div class="ml-btn-row">
            <button class="ml-btn" ${curIdx <= 0 ? 'disabled' : ''} onclick="Class10Engine.goLearnStep('${mod.id}', ${curIdx - 1})">${this.t('prev')}</button>
            ${curIdx < steps.length - 1
              ? `<button class="ml-btn primary" onclick="Class10Engine.goLearnStep('${mod.id}', ${curIdx + 1})">${this.t('next')}</button>`
              : `<button class="ml-btn green" onclick="Class10Engine.completeLearn('${mod.id}', ${ch.num})">${isLearned ? this.t('learnedDone') : this.t('completeLearn')}</button>`
            }
          </div>
          ${this.renderFormulaCard(mod, H)}
          ${this.renderReflectionBox(mod, store, H)}
        `;
        return true;
      }

      el.innerHTML = `
        <h3 class="ml-topic-heading">${H.escapeHtml(this.lang === 'hi' && mod.titleHi ? mod.titleHi : mod.title)}</h3>
        <div class="ml-box ml-box-blue">
          <strong class="ml-box-lbl">${this.t('conceptIntro')}</strong>
          ${H.escapeHtml((this.lang === 'hi' && mod.exploreHi) ? mod.exploreHi : (mod.explore || ''))}
        </div>
        ${mod.realWorld ? `
          <div class="ml-box ml-box-green">
            <strong class="ml-box-lbl">${this.t('realWorld')}</strong>
            ${H.escapeHtml(mod.realWorld)}
          </div>
        ` : ''}
        ${mod.keyTerms ? `
          <div class="ml-box ml-box-purple">
            <strong class="ml-box-lbl">${this.t('keyTerms')}</strong>
            ${H.escapeHtml(mod.keyTerms)}
          </div>
        ` : ''}
        ${mod.instruction ? `
          <div class="ml-box ml-box-orange">
            <strong class="ml-box-lbl">${this.t('howExp')}</strong>
            ${H.escapeHtml((this.lang === 'hi' && mod.instructionHi) ? mod.instructionHi : mod.instruction)}
          </div>
        ` : ''}
        ${this.renderFormulaCard(mod, H)}
        ${this.renderReflectionBox(mod, store, H)}
      `;
      return true;
    },

    renderFormulaCard(mod, H) {
      if (!Array.isArray(mod.formulas) || !mod.formulas.length) return '';
      return `
        <div class="c10-formula-card">
          <strong class="ml-box-lbl">${this.t('formulaRef')}</strong>
          ${mod.formulas.map(f => `
            <div class="c10-f-item">
              <div class="c10-f-eq">${H.escapeHtml(f.eq)}</div>
              ${f.vars ? `<div class="c10-f-meta"><strong>Variables:</strong> ${H.escapeHtml(f.vars)}</div>` : ''}
              ${f.condition ? `<div class="c10-f-meta"><strong>Condition:</strong> ${H.escapeHtml(f.condition)}${f.unit ? ` • <strong>Unit:</strong> ${H.escapeHtml(f.unit)}` : ''}</div>` : ''}
              ${f.example ? `<div class="c10-f-ex"><strong>Example:</strong> ${H.escapeHtml(f.example)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    },

    renderReflectionBox(mod, store, H) {
      const ref = mod.reflection || {
        question: 'When you modified the simulation variables, what underlying mathematical law held true?',
        options: [
          'The output changed unpredictably without obeying any general theorem or formula.',
          'The theorem/formula accurately predicted every updated step, substitution, and diagram state.'
        ],
        correct: 1
      };
      const picked = store.reflections[mod.id];
      return `
        <div class="c9-reflect-box">
          <strong class="ml-box-lbl">Concept Check</strong>
          <p class="c9-reflect-q">${H.escapeHtml(ref.question)}</p>
          <div class="c9-reflect-opts">
            ${ref.options.map((opt, idx) => {
              const cls = picked === idx ? (idx === ref.correct ? 'correct' : 'wrong') : '';
              return `<button class="c9-reflect-opt ${cls}" onclick="Class10Engine.pickReflection('${mod.id}', ${idx}, ${ref.correct})">${H.escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    },

    pickReflection(modId, idx, correctIdx) {
      const store = this.loadStore();
      store.reflections[modId] = idx;
      this.saveStore(store);
      if (global.MathLabCore) global.MathLabCore.renderLearningPanel();
    },

    getGuidedSteps(mod) {
      if (Array.isArray(mod.guidedSteps) && mod.guidedSteps.length) return mod.guidedSteps;
      return [
        { title: '1. Understand the Concept & Given Data', text: mod.explore || 'Read the starting parameters and see what geometric or algebraic structure they create.' },
        { title: '2. Apply Formula / Theorem & Manipulate', text: mod.instruction || 'Vary the sliders or controls and observe each calculation step under LEARN STEP BY STEP.' },
        { title: '3. Interpret Final Result & Verify Invariant', text: 'Inspect the interpretation and test boundary cases such as 0, negative signs, or equal ratios.' }
      ];
    },

    goLearnStep(modId, idx) {
      const mod = global.MathLabCore && global.MathLabCore.getModule();
      const steps = mod ? this.getGuidedSteps(mod) : [];
      this.learnStepIdx[modId] = Math.max(0, Math.min(steps.length - 1, idx));
      if (global.MathLabCore) global.MathLabCore.renderLearningPanel();
    },

    applyStepAction(modId, idx) {
      const mod = global.MathLabCore && global.MathLabCore.getModule();
      const steps = mod ? this.getGuidedSteps(mod) : [];
      const step = steps[idx];
      if (step && step.actionName && global.MathLabCore) {
        global.MathLabCore.act(step.actionName, step.actionVal);
      }
    },

    completeLearn(modId, chNum) {
      const store = this.loadStore();
      if (!store.learned[modId]) {
        store.learned[modId] = true;
        store.xp += 10;
        this.checkBadges(store, chNum);
        this.saveStore(store);
      }
      if (global.MathLabCore) global.MathLabCore.renderShell();
    },

    // =========================================================================
    // INTERACTIVE PROOF TUTOR (Given -> To Prove -> Construction -> Steps & Check)
    // =========================================================================
    renderProofWidget(modId, cfg, H) {
      if (!cfg) return '';
      const pst = this.proofState[modId] || { rev: 1, pickedReason: null };
      this.proofState[modId] = pst;
      const shown = cfg.steps.slice(0, pst.rev);
      return `
        <div class="c10-proof-card">
          <div class="c10-proof-head">
            <strong>Interactive Proof Tutor: ${H.escapeHtml(cfg.title)}</strong>
            <span class="c10-proof-prog">Step ${pst.rev} / ${cfg.steps.length}</span>
          </div>
          <div class="c10-proof-meta">
            <div><strong>Given:</strong> ${H.escapeHtml(cfg.given)}</div>
            <div><strong>To Prove:</strong> ${H.escapeHtml(cfg.toProve)}</div>
            ${cfg.construction ? `<div><strong>Construction:</strong> ${H.escapeHtml(cfg.construction)}</div>` : ''}
          </div>
          <div class="c10-proof-steps">
            ${shown.map((s, i) => `
              <div class="c10-p-step">
                <span class="c10-p-num">${i + 1}</span>
                <div>
                  <div class="c10-p-stmt">${H.escapeHtml(s.stmt)}</div>
                  <div class="c10-p-why"><em>Justification:</em> ${H.escapeHtml(s.reason)}</div>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="ml-btn-row" style="margin-top:6px;">
            <button class="ml-btn primary" ${pst.rev >= cfg.steps.length ? 'disabled' : ''} onclick="Class10Engine.revealProofStep('${modId}', ${cfg.steps.length})">Reveal Next Logical Step</button>
            <button class="ml-btn" onclick="Class10Engine.resetProofStep('${modId}')">↺ Restart Proof</button>
          </div>
          ${cfg.check ? `
            <div class="c10-proof-check">
              <div class="c10-pc-q"><strong>Reasoning Check:</strong> ${H.escapeHtml(cfg.check.prompt)}</div>
              <div class="ml-btn-row">
                ${cfg.check.options.map((opt, idx) => {
                  const sel = pst.pickedReason === idx;
                  const cls = sel ? (idx === cfg.check.correct ? 'active' : '') : '';
                  return `<button class="ml-btn ${cls}" onclick="Class10Engine.checkProofReason('${modId}', ${idx}, ${cfg.check.correct})">${H.escapeHtml(opt)}</button>`;
                }).join('')}
              </div>
              ${pst.pickedReason !== null ? `
                <div class="c9-ch-fb ${pst.pickedReason === cfg.check.correct ? 'ok' : 'err'}">
                  ${H.escapeHtml(pst.pickedReason === cfg.check.correct ? cfg.check.okMsg : cfg.check.badMsg)}
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      `;
    },

    revealProofStep(modId, total) {
      const pst = this.proofState[modId] || { rev: 1, pickedReason: null };
      pst.rev = Math.min(total, pst.rev + 1);
      this.proofState[modId] = pst;
      if (global.MathLabCore) global.MathLabCore.renderWorkspaceOnly();
    },

    resetProofStep(modId) {
      this.proofState[modId] = { rev: 1, pickedReason: null };
      if (global.MathLabCore) global.MathLabCore.renderWorkspaceOnly();
    },

    checkProofReason(modId, idx, correctIdx) {
      const pst = this.proofState[modId] || { rev: 1, pickedReason: null };
      pst.pickedReason = idx;
      this.proofState[modId] = pst;
      if (idx === correctIdx) {
        const store = this.loadStore();
        if (!store.proofMastered[modId]) {
          store.proofMastered[modId] = true;
          store.xp += 15;
          this.saveStore(store);
        }
      }
      if (global.MathLabCore) global.MathLabCore.renderShell();
    },

    // =========================================================================
    // CHALLENGE MODE OVERLAY (Mode C)
    // =========================================================================
    renderStageOverlay(ch, mod, H) {
      if (this.mode !== 'challenge') return '';
      const chObj = mod.challenge || {
        prompt: 'Adjust the simulation parameters carefully to verify a key theorem boundary, then explain why.',
        type: 'state',
        hint: mod.instruction || 'Inspect how the formula responds to extreme or balanced inputs.',
        verify: () => ({ ok: true, msg: 'Explored & verified!' })
      };
      const store = this.loadStore();
      const solved = !!store.challenged[mod.id];
      const fb = this.challengeFeedback[mod.id] || {};
      return `
        <div class="c9-challenge-banner ${solved ? 'solved' : ''}">
          <div class="c9-ch-top">
            <span class="c9-ch-tag">${solved ? '✓ Challenge Mastered (+25 XP)' : '🎯 Independent Challenge'}</span>
            <button class="ml-btn" onclick="Class10Engine.toggleHint('${mod.id}')">${fb.showHint ? this.t('hideHint') : '💡 ' + this.t('hintBtn')}</button>
          </div>
          <p class="c9-ch-prompt">${H.escapeHtml(chObj.prompt)}</p>
          ${fb.showHint ? `<div class="c9-ch-hint"><strong>Hint:</strong> ${H.escapeHtml(chObj.hint || '')}</div>` : ''}
          <div class="c9-ch-actions">
            ${chObj.type === 'numeric' || chObj.type === 'text' ? `
              <input class="ml-input c9-ch-input" id="c10ChallengeInput" type="${chObj.type === 'numeric' ? 'number' : 'text'}"
                step="any" placeholder="${H.escapeHtml(chObj.placeholder || 'Enter answer...')}" aria-label="Class 10 challenge answer">
            ` : ''}
            <button class="ml-btn primary" onclick="Class10Engine.verifyChallenge()">${this.t('verifyBtn')}</button>
          </div>
          ${fb.msg ? `<div class="c9-ch-fb ${fb.ok ? 'ok' : 'err'}">${H.escapeHtml(fb.msg)}</div>` : ''}
        </div>
      `;
    },

    toggleHint(modId) {
      const cur = this.challengeFeedback[modId] || {};
      this.challengeFeedback[modId] = { ...cur, showHint: !cur.showHint };
      if (global.MathLabCore) global.MathLabCore.renderWorkspaceOnly();
    },

    verifyChallenge() {
      const core = global.MathLabCore;
      if (!core) return;
      const ch = core.getChapter();
      const mod = core.getModule();
      const st = core.getState();
      if (!ch || !mod || !mod.challenge || typeof mod.challenge.verify !== 'function') return;

      const inp = core.mountEl && core.mountEl.querySelector('#c10ChallengeInput');
      const rawVal = inp ? inp.value.trim() : '';
      if ((mod.challenge.type === 'numeric' || mod.challenge.type === 'text') && !rawVal) {
        this.challengeFeedback[mod.id] = { ...(this.challengeFeedback[mod.id] || {}), ok: false, msg: 'Enter your answer above before verifying — use the Hint button if you need a clue.' };
        core.renderWorkspaceOnly();
        return;
      }

      const res = mod.challenge.verify(st, rawVal, global.MathLabHelpers);
      const ok = !!(res && res.ok);
      const msg = (res && res.msg) || (ok ? 'Verified accurately!' : 'Check your substitution against the LEARN STEP BY STEP panel and try again.');

      const store = this.loadStore();
      if (ok) {
        if (!store.challenged[mod.id]) {
          store.challenged[mod.id] = true;
          store.xp += 25;
        }
        store.streak += 1;
        if (store.streak > store.bestStreak) store.bestStreak = store.streak;
        this.checkBadges(store, ch.num);
        this.saveStore(store);
      } else {
        store.streak = 0;
        this.saveStore(store);
      }

      this.challengeFeedback[mod.id] = { ...(this.challengeFeedback[mod.id] || {}), ok, msg };
      core.renderShell();
    },

    // =========================================================================
    // EXPLAINABLE ADAPTIVE ASSESSMENT ENGINE (20+ Questions/Ch, 60s Timer)
    // =========================================================================
    getChapterBank(chNum) {
      const base = (global.Class10Quizzes && global.Class10Quizzes[chNum]) || [];
      return base;
    },

    pickNextAdaptiveQuestion(pool, askedSet, targetTier) {
      const unasked = pool.filter((q, idx) => !askedSet.has(idx));
      if (!unasked.length) return null;
      const tierMatches = pool
        .map((q, idx) => ({ q, idx }))
        .filter(item => !askedSet.has(item.idx) && item.q.tier === targetTier);
      const candidates = tierMatches.length ? tierMatches : pool.map((q, idx) => ({ q, idx })).filter(item => !askedSet.has(item.idx));
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      askedSet.add(pick.idx);
      return pick.q;
    },

    startQuiz(chNum, mode = 'adaptive') {
      this.stopQuizTimer();
      const pool = this.getChapterBank(chNum);
      const store = this.loadStore();
      const savedAdapt = (store.adaptiveState && store.adaptiveState[chNum]) || null;

      let startTier = mode === 'adaptive' ? (savedAdapt ? savedAdapt.tier : 'foundation') : mode;
      let startReason = mode === 'adaptive'
        ? (savedAdapt ? `Resuming Adaptive level (${startTier.toUpperCase()}) from prior session mastery.` : 'Adaptive mode begins at Foundation to verify fundamentals before scaling up.')
        : `Manual ${mode.toUpperCase()} tier filter active.`;

      const askedSet = new Set();
      const firstQ = this.pickNextAdaptiveQuestion(pool, askedSet, startTier);
      const maxQuestions = Math.min(10, pool.length);

      this.quiz = {
        active: true,
        chNum,
        mode,
        adaptiveTier: startTier,
        adaptiveReason: startReason,
        consecCorrect: 0,
        consecWrong: 0,
        pool,
        askedIds: askedSet,
        currentQ: firstQ,
        maxQuestions,
        qIndex: 0,
        score: 0,
        correctCount: 0,
        answered: false,
        selectedVal: null,
        startTime: performance.now(),
        remainingSec: 60,
        timerId: null,
        history: [],
        finished: !firstQ
      };
      if (firstQ) this.beginQuestionTimer();
    },

    beginQuestionTimer() {
      this.stopQuizTimer();
      this.quiz.startTime = performance.now();
      this.quiz.remainingSec = 60;
      this.quiz.timerId = setInterval(() => {
        if (this.mode !== 'quiz' || this.quiz.answered || this.quiz.finished) {
          this.stopQuizTimer();
          return;
        }
        const elapsed = Math.floor((performance.now() - this.quiz.startTime) / 1000);
        const rem = Math.max(0, 60 - elapsed);
        if (rem !== this.quiz.remainingSec) {
          this.quiz.remainingSec = rem;
          const el = document.getElementById('c9QuizTimerNum');
          if (el) {
            el.textContent = `${rem}s`;
            el.className = `c9-q-timer ${rem <= 10 ? 'crit' : rem <= 20 ? 'warn' : ''}`;
          }
        }
        if (rem <= 0) {
          this.stopQuizTimer();
          this.submitQuizAnswer(null, true);
        }
      }, 250);
    },

    changeQuizMode(nextMode) {
      this.startQuiz(this.quiz.chNum, nextMode);
      if (global.MathLabCore) global.MathLabCore.renderWorkspaceOnly();
    },

    submitQuizAnswer(val, isTimeout = false) {
      const qz = this.quiz;
      if (qz.answered || qz.finished || !qz.currentQ) return;
      const q = qz.currentQ;

      let userAns = val;
      if (!isTimeout && (q.type === 'numeric' || q.type === 'fill')) {
        const inp = document.getElementById('c9QuizTextAns');
        userAns = inp ? inp.value.trim() : '';
        if (!userAns) return;
      }

      this.stopQuizTimer();
      qz.answered = true;
      qz.selectedVal = isTimeout ? null : userAns;
      const elapsedSec = Math.min(60, Math.round((performance.now() - qz.startTime) / 100) / 10);

      let isCorrect = false;
      if (!isTimeout) {
        if (q.type === 'mcq' || q.type === 'tf' || q.type === 'case' || q.type === 'match') {
          isCorrect = Number(userAns) === Number(q.answer);
        } else if (q.type === 'numeric') {
          const num = parseFloat(String(userAns).replace(/,/g, ''));
          isCorrect = Number.isFinite(num) && Math.abs(num - Number(q.answer)) <= (q.tol || 0.05);
        } else if (q.type === 'fill') {
          const norm = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
          const accepted = Array.isArray(q.answer) ? q.answer : [q.answer];
          isCorrect = accepted.some(a => norm(a) === norm(userAns));
        }
      }

      const store = this.loadStore();
      const topic = q.topic || 'Core Concept';
      if (!store.topicStats[topic]) store.topicStats[topic] = { attempts: 0, correct: 0 };
      store.topicStats[topic].attempts += 1;

      if (isCorrect) {
        store.topicStats[topic].correct += 1;
        qz.correctCount += 1;
        qz.score += 10;
        qz.consecCorrect += 1;
        qz.consecWrong = 0;
        const qKey = `10:${qz.chNum}:${q.q.slice(0, 24)}`;
        if (!store.quizMastery[qKey]) {
          store.quizMastery[qKey] = true;
          store.xp += 10;
        }
        store.streak += 1;
        if (store.streak > store.bestStreak) store.bestStreak = store.streak;
      } else {
        qz.consecCorrect = 0;
        qz.consecWrong += 1;
        store.streak = 0;
      }

      // Explainable Adaptive Difficulty Decision (Never on speed alone; never marks weak from 1 miss)
      if (qz.mode === 'adaptive') {
        const prevTier = qz.adaptiveTier;
        if (isCorrect && qz.consecCorrect >= 2) {
          if (prevTier === 'foundation') {
            qz.adaptiveTier = 'medium';
            qz.adaptiveReason = `Level UP (Foundation → Medium): 2 consecutive accurate solves in ${topic}!`;
            qz.consecCorrect = 0;
          } else if (prevTier === 'medium') {
            qz.adaptiveTier = 'hard';
            qz.adaptiveReason = `Level UP (Medium → Hard): Strong conceptual mastery demonstrated across recent items.`;
            qz.consecCorrect = 0;
          } else {
            qz.adaptiveReason = `Maintaining Hard tier: Consistent mastery across challenging Class 10 items.`;
          }
        } else if (!isCorrect && qz.consecWrong >= 2) {
          if (prevTier === 'hard') {
            qz.adaptiveTier = 'medium';
            qz.adaptiveReason = `Stepping to Medium for targeted revision on ${topic}${q.misconception ? ` (${q.misconception})` : ''}.`;
            qz.consecWrong = 0;
          } else if (prevTier === 'medium') {
            qz.adaptiveTier = 'foundation';
            qz.adaptiveReason = `Stepping to Foundation to rebuild confidence in ${topic} core steps.`;
            qz.consecWrong = 0;
          } else {
            qz.adaptiveReason = `Holding Foundation: Review step-by-step hints carefully; take your time.`;
          }
        } else if (!isCorrect) {
          qz.adaptiveReason = `Holding ${prevTier.toUpperCase()} tier: Single error treated as learning feedback on ${topic}, not weakness.`;
        } else {
          qz.adaptiveReason = `Holding ${prevTier.toUpperCase()} tier: 1 correct! One more consecutive solve advances difficulty.`;
        }
        store.adaptiveState[qz.chNum] = { tier: qz.adaptiveTier, reason: qz.adaptiveReason };
      }

      this.checkBadges(store, qz.chNum);
      this.saveStore(store);

      qz.history.push({
        tier: q.tier,
        topic,
        misconception: q.misconception || '',
        isCorrect,
        isTimeout,
        time: elapsedSec
      });

      if (global.MathLabCore) global.MathLabCore.renderShell();
    },

    nextQuizQuestion() {
      const qz = this.quiz;
      if (qz.qIndex + 1 >= qz.maxQuestions) {
        qz.finished = true;
        this.stopQuizTimer();
        const pct = qz.maxQuestions ? Math.round((qz.correctCount / qz.maxQuestions) * 100) : 0;
        const store = this.loadStore();
        if (pct > (store.chapterBest[qz.chNum] || 0)) store.chapterBest[qz.chNum] = pct;
        this.checkBadges(store, qz.chNum);
        this.saveStore(store);
      } else {
        const nextQ = this.pickNextAdaptiveQuestion(qz.pool, qz.askedIds, qz.mode === 'adaptive' ? qz.adaptiveTier : qz.mode);
        if (!nextQ) {
          qz.finished = true;
          this.stopQuizTimer();
        } else {
          qz.qIndex += 1;
          qz.currentQ = nextQ;
          qz.answered = false;
          qz.selectedVal = null;
          this.beginQuestionTimer();
        }
      }
      if (global.MathLabCore) global.MathLabCore.renderShell();
    },

    renderQuizStage(ch, H) {
      const qz = this.quiz;
      if (qz.chNum !== ch.num) {
        this.startQuiz(ch.num, qz.mode || 'adaptive');
      }
      const totalInBank = qz.pool.length;

      if (qz.finished || !qz.currentQ) {
        const total = qz.history.length || qz.maxQuestions || 1;
        const pct = Math.round((qz.correctCount / total) * 100);
        const tiers = ['foundation', 'medium', 'hard'].map(t => {
          const list = qz.history.filter(h => h.tier === t);
          return { t, count: list.length, cor: list.filter(h => h.isCorrect).length };
        });
        const weakTopics = [...new Set(qz.history.filter(h => !h.isCorrect).map(h => h.topic))];
        return `
          <div class="c9-quiz-wrap">
            <div class="c9-quiz-scorecard">
              <div class="c9-sc-badge">${pct >= 80 ? '🏆' : pct >= 50 ? '📘' : '🎯'}</div>
              <h3>Class 10 Ch ${ch.num} Adaptive Assessment Complete</h3>
              <p>${qz.correctCount} of ${total} Correct (${pct}%) &bull; Bank Size: ${totalInBank} Questions</p>
              <div class="c10-adapt-banner">
                <strong>Final Adaptive Tier:</strong> ${qz.adaptiveTier.toUpperCase()} — ${H.escapeHtml(qz.adaptiveReason)}
              </div>
              ${weakTopics.length ? `<div class="c10-adapt-rev"><strong>Recommended Revision Topics:</strong> ${H.escapeHtml(weakTopics.join(', '))}</div>` : ''}
              <div class="c9-tier-breakdown">
                ${tiers.map(x => `
                  <div class="c9-tb-card">
                    <span class="c9-tb-lbl">${x.t}</span>
                    <strong>${x.cor} / ${x.count}</strong>
                  </div>
                `).join('')}
              </div>
              <div class="ml-btn-row" style="justify-content:center;margin-top:12px;">
                <button class="ml-btn primary" onclick="Class10Engine.startQuiz(${ch.num}, '${qz.mode}'); MathLabCore.renderWorkspaceOnly();">${this.t('retakeQuiz')}</button>
                <button class="ml-btn" onclick="Class10Engine.setMode('explore')">${this.t('backSim')}</button>
              </div>
            </div>
          </div>
        `;
      }

      const q = qz.currentQ;
      const tierBadge = q.tier === 'hard' ? 'Hard' : q.tier === 'medium' ? 'Medium' : 'Foundation';
      const lastH = qz.history[qz.history.length - 1];
      return `
        <div class="c9-quiz-wrap">
          <div class="c9-quiz-top">
            <div class="c9-q-meta">
              <span class="c9-q-num">Q ${qz.qIndex + 1} / ${qz.maxQuestions} (Bank: ${totalInBank})</span>
              <span class="c9-q-tier ${q.tier}">${tierBadge}</span>
              <span class="c9-q-topic">${H.escapeHtml(q.topic || ch.title)}</span>
            </div>
            <div class="c9-q-controls">
              <select class="ml-select c9-tier-sel" aria-label="Select quiz adaptive or tier mode" onchange="Class10Engine.changeQuizMode(this.value)">
                <option value="adaptive" ${qz.mode === 'adaptive' ? 'selected' : ''}>Adaptive Mode</option>
                <option value="foundation" ${qz.mode === 'foundation' ? 'selected' : ''}>Foundation Only</option>
                <option value="medium" ${qz.mode === 'medium' ? 'selected' : ''}>Medium Only</option>
                <option value="hard" ${qz.mode === 'hard' ? 'selected' : ''}>Hard Only</option>
              </select>
              <span class="c9-q-timer ${qz.remainingSec <= 10 ? 'crit' : qz.remainingSec <= 20 ? 'warn' : ''}" id="c9QuizTimerNum">${qz.remainingSec}s</span>
            </div>
          </div>

          <div class="c10-adapt-banner">
            <strong>🧠 ${this.t('adaptiveLabel')} (${qz.adaptiveTier.toUpperCase()}):</strong> ${H.escapeHtml(qz.adaptiveReason)}
          </div>

          <div class="c9-q-card">
            ${q.type === 'case' ? `<div class="c10-case-tag">📄 Case-Study / Application Problem</div>` : ''}
            <div class="c9-q-text">${H.escapeHtml(q.q)}</div>

            ${(q.type === 'mcq' || q.type === 'tf' || q.type === 'case' || q.type === 'match') ? `
              <div class="c9-q-opts">
                ${(q.type === 'tf' ? ['True', 'False'] : q.options).map((opt, idx) => {
                  let cls = '';
                  if (qz.answered) {
                    if (idx === Number(q.answer)) cls = 'correct';
                    else if (qz.selectedVal !== null && idx === Number(qz.selectedVal)) cls = 'wrong';
                  }
                  return `
                    <button class="c9-q-opt ${cls}" ${qz.answered ? 'disabled' : ''} onclick="Class10Engine.submitQuizAnswer(${idx})">
                      <span class="c9-opt-key">${q.type === 'tf' ? (idx === 0 ? 'T' : 'F') : String.fromCharCode(65 + idx)}</span>
                      <span>${H.escapeHtml(opt)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            ` : `
              <div class="c9-q-input-row">
                <input class="ml-input" id="c9QuizTextAns" type="${q.type === 'numeric' ? 'number' : 'text'}" step="any"
                  ${qz.answered ? 'disabled' : ''}
                  value="${qz.selectedVal != null ? H.escapeHtml(qz.selectedVal) : ''}"
                  placeholder="${q.type === 'numeric' ? 'Enter numerical answer...' : 'Type simplified answer...'}"
                  aria-label="Quiz answer input"
                  onkeydown="if(event.key==='Enter')Class10Engine.submitQuizAnswer()">
                ${!qz.answered ? `<button class="ml-btn primary" onclick="Class10Engine.submitQuizAnswer()">${this.t('verifyBtn')}</button>` : ''}
              </div>
            `}

            ${qz.answered ? `
              <div class="c9-q-explain ${lastH?.isCorrect ? 'ok' : 'err'}">
                <div class="c9-q-exp-head">
                  ${lastH?.isTimeout
                    ? '⏱ Time Expired — Review Step Reasoning Below (No Penalty to Learning)'
                    : (lastH?.isCorrect ? '✓ Correct! (+10 Marks)' : `✕ Misconception Alert${q.misconception ? `: ${q.misconception}` : ''}`)}
                </div>
                <p>${H.escapeHtml(q.explain || '')}</p>
                <div style="margin-top:8px;">
                  <button class="ml-btn primary" onclick="Class10Engine.nextQuizQuestion()">
                    ${qz.qIndex + 1 >= qz.maxQuestions ? 'Finish & View Scorecard →' : 'Next Question →'}
                  </button>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }
  };

  if (global) global.Class10Engine = Class10Engine;
  if (typeof module !== 'undefined' && module.exports) module.exports = Class10Engine;
})(typeof window !== 'undefined' ? window : globalThis);
