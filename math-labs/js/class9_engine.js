/**
 * EduVerse — Class 9 Ganita Manjari Engine
 * Adds Mode 1 (Explore), Mode 2 (Learn Guided), Mode 3 (Challenge),
 * Reflection Prompts, Chapter Assessment Quizzes (60s wall-clock timer),
 * and genuine XP/Badge/Streak Gamification on top of MathLabCore.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'eduverse_cl9_progress_v1';

  const BADGES = [
    { id: 'first_step', icon: '🌟', name: 'First Discovery', desc: 'Complete your first Guided Learn or Challenge in Class 9.' },
    { id: 'coord_scout', icon: '🧭', name: 'Coordinate Navigator', desc: 'Solve a Chapter 1 Coordinates Challenge.' },
    { id: 'algebra_architect', icon: '🧮', name: 'Algebra Architect', desc: 'Solve a Challenge in Polynomials (Ch 2) or Identities (Ch 4).' },
    { id: 'circle_sage', icon: '⭕', name: 'Geometry & Circle Sage', desc: 'Solve a Challenge in Circles (Ch 5) or Quadrilaterals (Ch 12).' },
    { id: 'chance_analyst', icon: '🎲', name: 'Probability Analyst', desc: 'Solve a Probability Challenge in Chapter 7.' },
    { id: 'logic_verifier', icon: '⚙️', name: 'Logic & Algorithm Prover', desc: 'Solve a Challenge in Propositions (Ch 9) or Algorithms (Ch 11).' },
    { id: 'quiz_ace', icon: '🏆', name: 'Quiz Master', desc: 'Score 80% or higher on any Class 9 Chapter Quiz.' },
    { id: 'ganita_scholar', icon: '🎓', name: 'Ganita Manjari Scholar', desc: 'Earn 250+ XP from verified learning activities.' }
  ];

  function defaultStore() {
    return {
      xp: 0,
      streak: 0,
      bestStreak: 0,
      learned: {},      // modId -> true
      challenged: {},   // modId -> true
      reflections: {},  // modId -> selectedIdx
      quizMastery: {},  // qId -> true
      chapterBest: {},  // chNum -> pct
      badges: []
    };
  }

  const Class9Engine = {
    mode: 'explore', // 'explore' | 'learn' | 'challenge' | 'quiz'
    learnStepIdx: {}, // modId -> step idx
    challengeFeedback: {}, // modId -> { ok, msg, showHint }
    showBadgesDrawer: false,
    stepVisibleCount: null, // null = show all live; number = animated reveal
    stepAnimTimer: null,

    // Chapter Quiz runtime state
    quiz: {
      active: false,
      chNum: 1,
      tierFilter: 'all',
      questions: [],
      idx: 0,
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

    loadStore() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultStore();
        const parsed = JSON.parse(raw);
        return Object.assign(defaultStore(), parsed || {});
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
      if (!store.badges.includes(id)) {
        store.badges.push(id);
      }
    },

    checkBadges(store, chNum) {
      const anyDone = Object.keys(store.learned).length > 0 || Object.keys(store.challenged).length > 0;
      if (anyDone) this.awardBadge(store, 'first_step');
      if (chNum === 1 && Object.keys(store.challenged).some(k => k.startsWith('9.1.'))) this.awardBadge(store, 'coord_scout');
      if ((chNum === 2 || chNum === 4) && Object.keys(store.challenged).some(k => k.startsWith('9.2.') || k.startsWith('9.4.'))) this.awardBadge(store, 'algebra_architect');
      if ((chNum === 5 || chNum === 12) && Object.keys(store.challenged).some(k => k.startsWith('9.5.') || k.startsWith('9.12.'))) this.awardBadge(store, 'circle_sage');
      if (chNum === 7 && Object.keys(store.challenged).some(k => k.startsWith('9.7.'))) this.awardBadge(store, 'chance_analyst');
      if ((chNum === 9 || chNum === 11) && Object.keys(store.challenged).some(k => k.startsWith('9.9.') || k.startsWith('9.11.'))) this.awardBadge(store, 'logic_verifier');
      if (Object.values(store.chapterBest).some(v => v >= 80)) this.awardBadge(store, 'quiz_ace');
      if (store.xp >= 250) this.awardBadge(store, 'ganita_scholar');
    },

    stopQuizTimer() {
      if (this.quiz.timerId) {
        clearInterval(this.quiz.timerId);
        this.quiz.timerId = null;
      }
    },

    onModuleChange() {
      this.stopQuizTimer();
      this.stopStepAnim();
      this.stepVisibleCount = null;
      if (this.mode === 'quiz') this.mode = 'explore';
      this.showBadgesDrawer = false;
    },

    stopStepAnim() {
      if (this.stepAnimTimer) {
        clearInterval(this.stepAnimTimer);
        this.stepAnimTimer = null;
      }
    },

    animateSteps() {
      this.stopStepAnim();
      const core = global.MathLabCore;
      if (!core) return;
      const mod = core.getModule();
      const st = core.getState();
      const steps = this.getModuleSteps(mod, st, global.MathLabHelpers);
      if (!steps.length) return;
      this.stepVisibleCount = 1;
      core.renderWorkspaceOnly();
      this.stepAnimTimer = setInterval(() => {
        if (this.stepVisibleCount === null || this.stepVisibleCount >= steps.length) {
          this.stopStepAnim();
          this.stepVisibleCount = null;
          core.renderWorkspaceOnly();
          return;
        }
        this.stepVisibleCount += 1;
        core.renderWorkspaceOnly();
      }, 850);
    },

    showAllSteps() {
      this.stopStepAnim();
      this.stepVisibleCount = null;
      if (global.MathLabCore) global.MathLabCore.renderWorkspaceOnly();
    },

    getModuleSteps(mod, st, H) {
      if (mod && typeof mod.getSteps === 'function') {
        const list = mod.getSteps(st, H);
        if (Array.isArray(list) && list.length) return list;
      }
      const pills = (mod && typeof mod.getReadout === 'function') ? (mod.getReadout(st, H) || []) : [];
      const obs = (mod && typeof mod.getObservation === 'function') ? mod.getObservation(st, H) : '';
      const steps = [];
      if (mod && mod.explore) {
        steps.push({ title: 'Concept & Model Setup', formula: mod.keyTerms || mod.shortTitle || 'Live Simulation', sub: mod.explore, result: 'Model Active' });
      }
      if (pills.length) {
        steps.push({
          title: 'Live Computed Values',
          formula: pills.map(p => p.text).join('  |  '),
          sub: 'Changing any slider or dragging a handle recalculates these values immediately.',
          result: pills[pills.length - 1].text
        });
      }
      if (obs) {
        steps.push({ title: 'Why It Works (Mathematical Rule)', formula: 'Result Check', sub: obs, result: 'Verified' });
      }
      return steps;
    },

    renderStepsPanel(ch, mod, st, H) {
      const steps = this.getModuleSteps(mod, st, H);
      if (!steps.length) return '';
      const limit = this.stepVisibleCount === null ? steps.length : Math.min(steps.length, this.stepVisibleCount);
      const isAnim = this.stepAnimTimer !== null;
      return `
        <div class="c9-steps-panel" aria-label="Step-by-Step Calculation Breakdown">
          <div class="c9-steps-head">
            <div>
              <span class="c9-steps-kicker">STEP-BY-STEP WORKING &amp; WHAT HAPPENS</span>
              <span class="c9-steps-count">${limit} of ${steps.length} steps shown</span>
            </div>
            <div class="c9-steps-btns">
              <button class="ml-btn ${isAnim ? 'active' : ''}" onclick="Class9Engine.animateSteps()">▶ Animate Steps</button>
              ${this.stepVisibleCount !== null ? `<button class="ml-btn" onclick="Class9Engine.showAllSteps()">Show All</button>` : ''}
            </div>
          </div>
          <div class="c9-steps-grid">
            ${steps.slice(0, limit).map((s, idx) => `
              <div class="c9-calc-step ${idx === limit - 1 && isAnim ? 'highlight' : ''}">
                <div class="c9-calc-top">
                  <span class="c9-calc-num">Step ${idx + 1}</span>
                  <strong class="c9-calc-title">${H.escapeHtml(s.title)}</strong>
                  ${s.result ? `<span class="c9-calc-res">${H.escapeHtml(s.result)}</span>` : ''}
                </div>
                ${s.formula ? `<div class="c9-calc-formula">${H.escapeHtml(s.formula)}</div>` : ''}
                ${s.sub ? `<div class="c9-calc-sub">${H.escapeHtml(s.sub)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    },

    setMode(nextMode) {
      this.stopQuizTimer();
      this.mode = nextMode;
      this.showBadgesDrawer = false;
      if (nextMode === 'quiz') {
        const ch = global.MathLabCore && global.MathLabCore.getChapter();
        if (ch) this.startQuiz(ch.num, this.quiz.tierFilter || 'all');
      }
      if (global.MathLabCore) {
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
        { id: 'explore', icon: '🔬', label: 'Explore' },
        { id: 'learn', icon: '📘', label: 'Learn (Guided)' },
        { id: 'challenge', icon: '🎯', label: 'Challenge' },
        { id: 'quiz', icon: '📝', label: 'Chapter Quiz' }
      ];
      return `
        <div class="c9-top-bar" role="region" aria-label="Class 9 Learning Modes and Progress">
          <div class="c9-mode-tabs" role="tablist" aria-label="Learning Modes">
            ${modes.map(m => `
              <button class="c9-mode-btn ${this.mode === m.id ? 'active' : ''}"
                role="tab" aria-selected="${this.mode === m.id ? 'true' : 'false'}"
                onclick="Class9Engine.setMode('${m.id}')">
                <span>${m.icon}</span><span>${m.label}</span>
              </button>
            `).join('')}
          </div>
          <div class="c9-gamify-bar">
            <span class="c9-stat-pill xp" title="Verified Experience Points">⚡ ${store.xp} XP</span>
            <span class="c9-stat-pill streak" title="Current Correct Streak">🔥 ${store.streak}</span>
            <span class="c9-stat-pill prog" title="Chapter Mastery">${prog.done}/${prog.total} Modules (${prog.pct}%)</span>
            <button class="c9-badge-btn ${this.showBadgesDrawer ? 'active' : ''}" onclick="Class9Engine.toggleBadges()">
              🏅 Badges (${store.badges.length}/${BADGES.length})
            </button>
          </div>
        </div>
        ${this.showBadgesDrawer ? this.renderBadgesDrawer(store) : ''}
      `;
    },

    renderBadgesDrawer(store) {
      return `
        <div class="c9-badges-drawer">
          <div class="c9-badges-head">
            <div>
              <strong>Ganita Manjari Achievements &amp; Mastery</strong>
              <span class="c9-badges-sub">Best Streak: ${store.bestStreak} • Modules Learned: ${Object.keys(store.learned).length} • Challenges Solved: ${Object.keys(store.challenged).length}</span>
            </div>
            <button class="ml-btn" onclick="Class9Engine.toggleBadges()">Close</button>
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
      if (this.mode === 'learn') {
        const steps = this.getGuidedSteps(mod);
        const curIdx = Math.min(steps.length - 1, this.learnStepIdx[mod.id] || 0);
        const store = this.loadStore();
        const isLearned = !!store.learned[mod.id];
        el.innerHTML = `
          <h3 class="ml-topic-heading">${H.escapeHtml(mod.title)}</h3>
          <div class="ml-box ml-box-blue">
            <strong class="ml-box-lbl">Guided Discovery (${curIdx + 1} of ${steps.length})</strong>
            Follow each step and watch the live visual model update.
          </div>
          <div class="c9-steps-list">
            ${steps.map((s, idx) => `
              <div class="c9-step-card ${idx === curIdx ? 'active' : idx < curIdx ? 'done' : ''}">
                <div class="c9-step-head" onclick="Class9Engine.goLearnStep('${mod.id}', ${idx})">
                  <span class="c9-step-num">${idx < curIdx || isLearned ? '✓' : idx + 1}</span>
                  <strong>${H.escapeHtml(s.title)}</strong>
                </div>
                ${idx === curIdx ? `
                  <p class="c9-step-body">${H.escapeHtml(s.text)}</p>
                  ${s.actionName ? `<button class="ml-btn primary" onclick="Class9Engine.applyStepAction('${mod.id}', ${idx})">▶ Try This on Canvas</button>` : ''}
                ` : ''}
              </div>
            `).join('')}
          </div>
          <div class="ml-btn-row">
            <button class="ml-btn" ${curIdx <= 0 ? 'disabled' : ''} onclick="Class9Engine.goLearnStep('${mod.id}', ${curIdx - 1})">&larr; Prev</button>
            ${curIdx < steps.length - 1
              ? `<button class="ml-btn primary" onclick="Class9Engine.goLearnStep('${mod.id}', ${curIdx + 1})">Next Step &rarr;</button>`
              : `<button class="ml-btn green" onclick="Class9Engine.completeLearn('${mod.id}', ${ch.num})">${isLearned ? '✓ Learned (+10 XP)' : 'Complete Guided Lesson (+10 XP)'}</button>`
            }
          </div>
          ${this.renderReflectionBox(mod, store, H)}
        `;
        return true;
      }

      // Default Explore / Challenge / Quiz left panel
      const store = this.loadStore();
      el.innerHTML = `
        <h3 class="ml-topic-heading">${H.escapeHtml(mod.title)}</h3>
        <div class="ml-box ml-box-blue">
          <strong class="ml-box-lbl">Concept Introduction</strong>
          ${H.escapeHtml(mod.explore || '')}
        </div>
        ${mod.realWorld ? `
          <div class="ml-box ml-box-green">
            <strong class="ml-box-lbl">Real-World Relevance</strong>
            ${H.escapeHtml(mod.realWorld)}
          </div>
        ` : ''}
        ${mod.keyTerms ? `
          <div class="ml-box ml-box-purple">
            <strong class="ml-box-lbl">Key Terms</strong>
            ${H.escapeHtml(mod.keyTerms)}
          </div>
        ` : ''}
        ${mod.instruction ? `
          <div class="ml-box ml-box-orange">
            <strong class="ml-box-lbl">How to Experiment</strong>
            ${H.escapeHtml(mod.instruction)}
          </div>
        ` : ''}
        ${this.renderReflectionBox(mod, store, H)}
      `;
      return true;
    },

    renderReflectionBox(mod, store, H) {
      const ref = mod.reflection || {
        question: 'What changed in the visual model when you adjusted the controls, and what rule stayed constant?',
        options: [
          'Only the visual numbers changed randomly with no mathematical pattern.',
          'The core mathematical relationship / invariant held true across every valid value tested.'
        ],
        correct: 1
      };
      const picked = store.reflections[mod.id];
      return `
        <div class="c9-reflect-box">
          <strong class="ml-box-lbl">Reflection Check</strong>
          <p class="c9-reflect-q">${H.escapeHtml(ref.question)}</p>
          <div class="c9-reflect-opts">
            ${ref.options.map((opt, idx) => {
              const cls = picked === idx ? (idx === ref.correct ? 'correct' : 'wrong') : '';
              return `<button class="c9-reflect-opt ${cls}" onclick="Class9Engine.pickReflection('${mod.id}', ${idx}, ${ref.correct})">${H.escapeHtml(opt)}</button>`;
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
        { title: 'Observe the Starting Model', text: mod.explore || 'Study the initial mathematical model and read the live values above the canvas.' },
        { title: 'Manipulate Key Variables', text: mod.instruction || 'Adjust the controls on the right to see how the diagram and calculations respond together.' },
        { title: 'Verify the Mathematical Rule', text: 'Check the Notice & Observation bar below the canvas and answer the Reflection Check.' }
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

    renderStageOverlay(ch, mod, H) {
      if (this.mode !== 'challenge') return '';
      const chObj = mod.challenge || {
        prompt: 'Experiment with the controls to discover an interesting boundary or special case, then explain the relationship.',
        type: 'state',
        hint: mod.instruction || 'Try extreme or balanced values using the controls.',
        verify: () => ({ ok: true, msg: 'Explored! Verified live simulation state.' })
      };
      const store = this.loadStore();
      const solved = !!store.challenged[mod.id];
      const fb = this.challengeFeedback[mod.id] || {};
      return `
        <div class="c9-challenge-banner ${solved ? 'solved' : ''}">
          <div class="c9-ch-top">
            <span class="c9-ch-tag">${solved ? '✓ Challenge Solved (+25 XP)' : '🎯 Independent Challenge'}</span>
            <button class="ml-btn" onclick="Class9Engine.toggleHint('${mod.id}')">${fb.showHint ? 'Hide Hint' : '💡 Hint'}</button>
          </div>
          <p class="c9-ch-prompt">${H.escapeHtml(chObj.prompt)}</p>
          ${fb.showHint ? `<div class="c9-ch-hint"><strong>Hint:</strong> ${H.escapeHtml(chObj.hint || '')}</div>` : ''}
          <div class="c9-ch-actions">
            ${chObj.type === 'numeric' || chObj.type === 'text' ? `
              <input class="ml-input c9-ch-input" id="c9ChallengeInput" type="${chObj.type === 'numeric' ? 'number' : 'text'}"
                step="any" placeholder="${H.escapeHtml(chObj.placeholder || 'Enter your answer...')}" aria-label="Challenge answer">
            ` : ''}
            <button class="ml-btn primary" onclick="Class9Engine.verifyChallenge()">Verify Solution</button>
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
      if (!ch || !mod) return;
      const chObj = mod.challenge;
      if (!chObj || typeof chObj.verify !== 'function') return;

      const inp = core.mountEl && core.mountEl.querySelector('#c9ChallengeInput');
      const rawVal = inp ? inp.value.trim() : '';
      if ((chObj.type === 'numeric' || chObj.type === 'text') && !rawVal) {
        this.challengeFeedback[mod.id] = { ...(this.challengeFeedback[mod.id] || {}), ok: false, msg: 'Please enter an answer before verifying.' };
        core.renderWorkspaceOnly();
        return;
      }
      const res = chObj.verify(st, rawVal, global.MathLabHelpers);
      const ok = !!(res && res.ok);
      const msg = (res && res.msg) || (ok ? 'Correct! Well reasoned.' : 'Not quite yet — adjust the simulation and try again.');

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
    // CHAPTER ASSESSMENT QUIZ ENGINE (60s wall-clock timer + Foundation/Med/Hard)
    // =========================================================================
    startQuiz(chNum, tierFilter = 'all') {
      this.stopQuizTimer();
      const bank = (global.Class9Quizzes && global.Class9Quizzes[chNum]) || [];
      const filtered = tierFilter === 'all' ? bank : bank.filter(q => q.tier === tierFilter);
      const questions = (filtered.length ? filtered : bank).slice();
      this.quiz = {
        active: true,
        chNum,
        tierFilter,
        questions,
        idx: 0,
        score: 0,
        correctCount: 0,
        answered: false,
        selectedVal: null,
        startTime: performance.now(),
        remainingSec: 60,
        timerId: null,
        history: [],
        finished: questions.length === 0
      };
      if (questions.length > 0) this.beginQuestionTimer();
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

    changeQuizTier(tier) {
      this.startQuiz(this.quiz.chNum, tier);
      if (global.MathLabCore) global.MathLabCore.renderWorkspaceOnly();
    },

    submitQuizAnswer(val, isTimeout = false) {
      if (this.quiz.answered || this.quiz.finished) return;
      const q = this.quiz.questions[this.quiz.idx];
      if (!q) return;

      let userAns = val;
      if (!isTimeout && (q.type === 'numeric' || q.type === 'fill')) {
        const inp = document.getElementById('c9QuizTextAns');
        userAns = inp ? inp.value.trim() : '';
        if (!userAns) return;
      }

      this.stopQuizTimer();
      this.quiz.answered = true;
      this.quiz.selectedVal = isTimeout ? null : userAns;
      const elapsedSec = Math.min(60, Math.round((performance.now() - this.quiz.startTime) / 100) / 10);

      let isCorrect = false;
      if (!isTimeout) {
        if (q.type === 'mcq' || q.type === 'tf') {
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
      if (isCorrect) {
        this.quiz.correctCount += 1;
        this.quiz.score += 10;
        const qKey = `${this.quiz.chNum}:${this.quiz.idx}:${q.q.slice(0, 24)}`;
        if (!store.quizMastery[qKey]) {
          store.quizMastery[qKey] = true;
          store.xp += 10;
        }
        store.streak += 1;
        if (store.streak > store.bestStreak) store.bestStreak = store.streak;
      } else {
        store.streak = 0;
      }
      this.checkBadges(store, this.quiz.chNum);
      this.saveStore(store);

      this.quiz.history.push({
        tier: q.tier,
        topic: q.topic || 'Concept',
        isCorrect,
        isTimeout,
        time: elapsedSec
      });

      if (global.MathLabCore) global.MathLabCore.renderShell();
    },

    nextQuizQuestion() {
      if (this.quiz.idx + 1 >= this.quiz.questions.length) {
        this.quiz.finished = true;
        this.stopQuizTimer();
        const total = this.quiz.questions.length;
        const pct = total ? Math.round((this.quiz.correctCount / total) * 100) : 0;
        const store = this.loadStore();
        const prev = store.chapterBest[this.quiz.chNum] || 0;
        if (pct > prev) store.chapterBest[this.quiz.chNum] = pct;
        this.checkBadges(store, this.quiz.chNum);
        this.saveStore(store);
      } else {
        this.quiz.idx += 1;
        this.quiz.answered = false;
        this.quiz.selectedVal = null;
        this.beginQuestionTimer();
      }
      if (global.MathLabCore) global.MathLabCore.renderShell();
    },

    renderQuizStage(ch, H) {
      const qz = this.quiz;
      if (qz.chNum !== ch.num) {
        this.startQuiz(ch.num, qz.tierFilter || 'all');
      }

      if (qz.finished || qz.questions.length === 0) {
        const total = qz.questions.length;
        const pct = total ? Math.round((qz.correctCount / total) * 100) : 0;
        const tiers = ['foundation', 'medium', 'hard'].map(t => {
          const list = qz.history.filter(h => h.tier === t);
          const cor = list.filter(h => h.isCorrect).length;
          return { t, count: list.length, cor };
        });
        return `
          <div class="c9-quiz-wrap">
            <div class="c9-quiz-scorecard">
              <div class="c9-sc-badge">${pct >= 80 ? '🏆' : pct >= 50 ? '📘' : '🎯'}</div>
              <h3>Chapter ${ch.num} Assessment Complete</h3>
              <p>${qz.correctCount} of ${total} Correct (${pct}%) &bull; Score: ${qz.score} / ${total * 10}</p>
              <div class="c9-tier-breakdown">
                ${tiers.map(x => `
                  <div class="c9-tb-card">
                    <span class="c9-tb-lbl">${x.t}</span>
                    <strong>${x.cor} / ${x.count}</strong>
                  </div>
                `).join('')}
              </div>
              <div class="ml-btn-row" style="justify-content:center;margin-top:12px;">
                <button class="ml-btn primary" onclick="Class9Engine.startQuiz(${ch.num}, '${qz.tierFilter}'); MathLabCore.renderWorkspaceOnly();">↺ Retake Chapter Quiz</button>
                <button class="ml-btn" onclick="Class9Engine.setMode('explore')">🔬 Back to Simulations</button>
              </div>
            </div>
          </div>
        `;
      }

      const q = qz.questions[qz.idx];
      const tierBadge = q.tier === 'hard' ? 'Hard' : q.tier === 'medium' ? 'Medium' : 'Foundation';
      return `
        <div class="c9-quiz-wrap">
          <div class="c9-quiz-top">
            <div class="c9-q-meta">
              <span class="c9-q-num">Question ${qz.idx + 1} / ${qz.questions.length}</span>
              <span class="c9-q-tier ${q.tier}">${tierBadge}</span>
              <span class="c9-q-topic">${H.escapeHtml(q.topic || ch.title)}</span>
            </div>
            <div class="c9-q-controls">
              <select class="ml-select c9-tier-sel" aria-label="Filter difficulty tier" onchange="Class9Engine.changeQuizTier(this.value)">
                <option value="all" ${qz.tierFilter === 'all' ? 'selected' : ''}>All Tiers</option>
                <option value="foundation" ${qz.tierFilter === 'foundation' ? 'selected' : ''}>Foundation</option>
                <option value="medium" ${qz.tierFilter === 'medium' ? 'selected' : ''}>Medium</option>
                <option value="hard" ${qz.tierFilter === 'hard' ? 'selected' : ''}>Hard</option>
              </select>
              <span class="c9-q-timer ${qz.remainingSec <= 10 ? 'crit' : qz.remainingSec <= 20 ? 'warn' : ''}" id="c9QuizTimerNum">${qz.remainingSec}s</span>
            </div>
          </div>

          <div class="c9-q-card">
            <div class="c9-q-text">${H.escapeHtml(q.q)}</div>

            ${(q.type === 'mcq' || q.type === 'tf') ? `
              <div class="c9-q-opts">
                ${(q.type === 'tf' ? ['True', 'False'] : q.options).map((opt, idx) => {
                  let cls = '';
                  if (qz.answered) {
                    if (idx === Number(q.answer)) cls = 'correct';
                    else if (qz.selectedVal !== null && idx === Number(qz.selectedVal)) cls = 'wrong';
                  }
                  return `
                    <button class="c9-q-opt ${cls}" ${qz.answered ? 'disabled' : ''} onclick="Class9Engine.submitQuizAnswer(${idx})">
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
                  placeholder="${q.type === 'numeric' ? 'Enter numerical value...' : 'Type your answer...'}"
                  aria-label="Quiz answer input"
                  onkeydown="if(event.key==='Enter')Class9Engine.submitQuizAnswer()">
                ${!qz.answered ? `<button class="ml-btn primary" onclick="Class9Engine.submitQuizAnswer()">Submit Answer</button>` : ''}
              </div>
            `}

            ${qz.answered ? `
              <div class="c9-q-explain ${qz.history[qz.history.length - 1]?.isCorrect ? 'ok' : 'err'}">
                <div class="c9-q-exp-head">
                  ${qz.history[qz.history.length - 1]?.isTimeout
                    ? '⏱ Time Expired (0 Marks)'
                    : (qz.history[qz.history.length - 1]?.isCorrect ? '✓ Correct! (+10 Marks)' : '✕ Incorrect (0 Marks)')}
                </div>
                <p>${H.escapeHtml(q.explain || '')}</p>
                <div style="margin-top:8px;">
                  <button class="ml-btn primary" onclick="Class9Engine.nextQuizQuestion()">
                    ${qz.idx + 1 >= qz.questions.length ? 'Finish & View Scorecard →' : 'Next Question →'}
                  </button>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }
  };

  if (global) {
    global.Class9Engine = Class9Engine;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Class9Engine;
  }
})(typeof window !== 'undefined' ? window : globalThis);
