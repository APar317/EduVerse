/**
 * EduVerse — Adaptive Post-Test Engine (DDA)
 * 20 Questions per Chapter • Total 100 Marks (+5 per correct, 0 for wrong/timeout)
 * Dynamic Difficulty Adaptation based on Speed and Accuracy:
 *  - Fast & Correct (<= 8s): Tier Up immediately!
 *  - Normal Correct: Streak +1, Tier Up after 2 consecutive correct.
 *  - Wrong or Time Expired (20s): Tier Down (more foundation questions), 0 Marks added,
 *    correct answer highlighted in green with detailed mathematical explanation.
 *  - Zero Question Repeating: session tracks asked IDs and excludes them.
 */

const adaptiveQuiz = {
  TOTAL_QUESTIONS: 20,
  MARKS_PER_QUESTION: 5,
  TOTAL_MARKS: 100,
  QUESTION_TIME_LIMIT: 60,

  sessionIndex: 0,
  sessionScore: 0,
  sessionAskedIds: [],
  sessionHistory: [],
  
  activeQuestion: null,
  timerSeconds: 60,
  timerInterval: null,
  startTime: 0,
  isAnswerSubmitted: false,
  selectedOptionIdx: -1,
  currentStreak: 0,
  currentTier: 1,

  escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  init() {
    this.restartSession();
    this.refreshTelemetry();
  },

  getStudentName() {
    return (window.app && app.studentName) ? app.studentName : (sessionStorage.getItem('eduverse_student') || 'Student');
  },

  restartSession() {
    clearInterval(this.timerInterval);
    this.sessionIndex = 0;
    this.sessionScore = 0;
    this.sessionAskedIds = [];
    this.sessionHistory = [];
    this.currentStreak = 0;
    this.currentTier = 1;

    // Show active container, hide final scorecard
    const activeBox = document.getElementById('quizActiveContainer');
    const scorecardBox = document.getElementById('quizScorecardContainer');
    if (activeBox) activeBox.classList.remove('hidden');
    if (scorecardBox) scorecardBox.classList.add('hidden');

    this.fetchNextQuestion();
  },

  async fetchNextQuestion() {
    clearInterval(this.timerInterval);

    // If 20 questions are already done, show final scorecard!
    if (this.sessionIndex >= this.TOTAL_QUESTIONS) {
      this.showFinalScorecard();
      return;
    }

    this.sessionIndex++;
    this.isAnswerSubmitted = false;
    this.selectedOptionIdx = -1;

    // Reset Answer Drawer
    const drawer = document.getElementById('quizAnswerDrawer');
    if (drawer) drawer.classList.add('hidden');

    // Update Progress Strip
    const progressPill = document.getElementById('quizProgressPill');
    const progressPct = document.getElementById('quizProgressPercent');
    const progressFill = document.getElementById('quizProgressBarFill');
    const qNumTag = document.getElementById('qNumberTag');

    const pct = Math.round((this.sessionIndex / this.TOTAL_QUESTIONS) * 100);
    if (progressPill) progressPill.textContent = `Question ${this.sessionIndex} of ${this.TOTAL_QUESTIONS}`;
    if (progressPct) progressPct.textContent = `${pct}% Completed`;
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (qNumTag) qNumTag.textContent = `Question ${this.sessionIndex}`;

    // Update Score Display (out of 100)
    const scoreText = document.getElementById('quizScoreText');
    if (scoreText) scoreText.textContent = `${this.sessionScore} / ${this.TOTAL_MARKS}`;

    const studentName = this.getStudentName();
    const qTitle = document.getElementById('qTitleText');
    const optionsContainer = document.getElementById('qOptionsContainer');

    if (qTitle) qTitle.textContent = 'Selecting next question...';
    if (optionsContainer) optionsContainer.innerHTML = '';

    try {
      const excludeStr = this.sessionAskedIds.join(',');
      const res = await fetch(`/api/quiz/next?student=${encodeURIComponent(studentName)}&exclude=${encodeURIComponent(excludeStr)}&tier=${this.currentTier}`);
      if (!res.ok) throw new Error('Network response not ok');
      const data = await res.json();

      this.activeQuestion = data;
      this.currentTier = data.tier || this.currentTier;
      if (!this.sessionAskedIds.includes(data.id)) {
        this.sessionAskedIds.push(data.id);
      }

      this.renderQuestion(data);
    } catch (err) {
      console.warn('Backend API error or offline, fallback question used:', err);
      this.useLocalAdaptiveFallback();
    }

    this.startQuestionTimer();
  },

  renderQuestion(q) {
    const qTitle = document.getElementById('qTitleText');
    const catBadge = document.getElementById('qCategoryBadge');
    const streakBadge = document.getElementById('qStreakBadge');
    const tierName = document.getElementById('quizTierName');
    const tierBadge = document.getElementById('quizTierBadge');
    const optionsContainer = document.getElementById('qOptionsContainer');

    if (qTitle) qTitle.textContent = q.question_text;
    if (catBadge) {
      catBadge.textContent = q.category === 'analytical' ? '🧠 Analytical Reasoning' : '📐 Numerical Problem';
      catBadge.className = `q-category-tag ${q.category}`;
    }
    if (streakBadge) {
      streakBadge.textContent = `🔥 Streak: ${this.currentStreak}`;
    }

    if (tierName && tierBadge) {
      const tierMap = {
        1: 'Level 1 (Foundation)',
        2: 'Level 2 (Intermediate)',
        3: 'Level 3 (Analytical Master)'
      };
      tierName.textContent = tierMap[this.currentTier] || `Level ${this.currentTier}`;
      tierBadge.className = `sketch-tier-badge tier-${this.currentTier}`;
    }

    // Render 4 Circular / Bubble Option Choices (matching sketch)
    if (optionsContainer && q.options) {
      optionsContainer.innerHTML = q.options.map((opt, idx) => `
        <button class="sketch-bubble-btn" id="bubbleBtn_${idx}" onclick="adaptiveQuiz.selectOption(${idx})">
          <span class="bubble-circle">${String.fromCharCode(65 + idx)}</span>
          <span class="bubble-text">${this.escapeHtml(opt)}</span>
        </button>
      `).join('');
    }

    // Reset Bottom Answer & Reason for Correct Answer Section (Matching User Sketch)
    const drawer = document.getElementById('quizAnswerDrawer');
    const resultBadge = document.getElementById('quizResultText');
    const timeSpent = document.getElementById('quizTimeSpentText');
    const explBox = document.getElementById('quizExplanationText');
    const nextRow = document.getElementById('quizNextActionRow');

    if (drawer) {
      drawer.className = 'sketch-bottom-answer-box';
    }
    if (resultBadge) {
      resultBadge.textContent = 'Answer \u2014 (Select an option above)';
      resultBadge.className = 'sketch-answer-status status-pending';
    }
    if (timeSpent) {
      timeSpent.textContent = '';
    }
    if (explBox) {
      explBox.innerHTML = `
        <p class="reason-placeholder-txt">
          <span class="reason-icon">\uD83D\uDCA1</span> Tap an option above. The step-by-step mathematical reasoning and verified formula calculation will appear here.
        </p>
      `;
    }
    if (nextRow) {
      nextRow.style.display = 'none';
    }
  },

  start20SecondTimer() {
    this.startQuestionTimer();
  },

  startQuestionTimer() {
    clearInterval(this.timerInterval);
    this.timerSeconds = this.QUESTION_TIME_LIMIT;
    this.startTime = performance.now();
    this.updateTimerDisplay();

    const timerOval = document.getElementById('quizTimerOval');
    if (timerOval) timerOval.classList.remove('timer-warning', 'timer-critical');

    this.timerInterval = setInterval(() => {
      const elapsedSec = Math.floor((performance.now() - this.startTime) / 1000);
      const remaining = Math.max(0, this.QUESTION_TIME_LIMIT - elapsedSec);
      if (remaining !== this.timerSeconds) {
        this.timerSeconds = remaining;
        this.updateTimerDisplay();
      }

      if (timerOval) {
        if (this.timerSeconds <= 10) {
          timerOval.classList.add('timer-critical');
        } else if (this.timerSeconds <= 20) {
          timerOval.classList.add('timer-warning');
        }
      }

      if (this.timerSeconds <= 0) {
        clearInterval(this.timerInterval);
        this.handleTimeout();
      }
    }, 250);
  },

  updateTimerDisplay() {
    const timerText = document.getElementById('quizTimerText');
    if (timerText) timerText.textContent = this.timerSeconds;
  },

  selectOption(idx) {
    if (this.isAnswerSubmitted) return;
    this.selectedOptionIdx = idx;
    this.submitAnswer();
  },

  handleTimeout() {
    if (this.isAnswerSubmitted) return;
    // Timeout: user did not select in 20 seconds
    this.selectedOptionIdx = -1;
    this.submitAnswer();
  },

  async submitAnswer() {
    if (this.isAnswerSubmitted) return;
    this.isAnswerSubmitted = true;
    clearInterval(this.timerInterval);

    const elapsed = Math.min(this.QUESTION_TIME_LIMIT, (performance.now() - this.startTime) / 1000.0);
    const studentName = this.getStudentName();

    try {
      const res = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_name: studentName,
          question_id: this.activeQuestion.id,
          selected_index: this.selectedOptionIdx,
          time_taken: parseFloat(elapsed.toFixed(1))
        })
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      this.displayResult(data);
      this.refreshTelemetry();
    } catch (err) {
      console.warn('Backend submit failed, evaluating locally:', err);
      this.evaluateLocally(elapsed);
    }
  },

    displayResult(data) {
    const isCorrect = data.is_correct;
    const correctIdx = data.correct_index;
    const explanation = data.explanation;
    const timeTaken = data.time_taken;
    const isTimeout = (data.feedback_type === 'TIMEOUT' || this.selectedOptionIdx === -1);
    const scoreEarned = data.score_earned || 0;

    // Highlight bubble buttons: Correct always gets highlighted in GREEN!
    for (let i = 0; i < 4; i++) {
      const btn = document.getElementById(`bubbleBtn_${i}`);
      if (!btn) continue;
      btn.disabled = true;

      if (i === correctIdx) {
        btn.classList.add('bubble-correct'); // ALWAYS GREEN!
      } else if (i === this.selectedOptionIdx && !isCorrect) {
        btn.classList.add('bubble-wrong');   // RED for wrong choice
      }
    }

    // Show Dedicated Bottom Answer & Reason Section (Matching Sketch Format)
    const drawer = document.getElementById('quizAnswerDrawer');
    const resultBadge = document.getElementById('quizResultText');
    const timeSpent = document.getElementById('quizTimeSpentText');
    const explBox = document.getElementById('quizExplanationText');
    const nextRow = document.getElementById('quizNextActionRow');

    if (drawer) {
      drawer.className = 'sketch-bottom-answer-box ' + (isCorrect ? 'answered-correct' : (isTimeout ? 'answered-timeout' : 'answered-wrong'));
    }

    if (resultBadge) {
      if (isTimeout) {
        resultBadge.textContent = 'Answer \u2014 Time Expired! (0 Marks Added)';
        resultBadge.className = 'sketch-answer-status status-timeout';
      } else if (isCorrect) {
        resultBadge.textContent = 'Answer \u2014 Correct! (+5 Marks)';
        resultBadge.className = 'sketch-answer-status status-correct';
      } else {
        resultBadge.textContent = 'Answer \u2014 Incorrect (0 Marks)';
        resultBadge.className = 'sketch-answer-status status-wrong';
      }
    }

    if (timeSpent) {
      if (isTimeout) {
        timeSpent.textContent = `Time Limit: ${this.QUESTION_TIME_LIMIT.toFixed(1)}s Reached`;
      } else {
        timeSpent.textContent = 'Time: ' + timeTaken.toFixed(1) + 's' + (timeTaken <= 8.0 && isCorrect ? ' \u26A1 Super Fast!' : '');
      }
    }

    // Format DDA adaptation feedback message
    let ddaNote = '';
    if (isTimeout) {
      ddaNote = '\u26A0\uFE0F Time Expired! 0 marks added. Correct answer is highlighted in green above. Adjusting difficulty to reinforce core fundamentals.';
    } else if (isCorrect) {
      if (timeTaken <= 8.0) {
        ddaNote = '\uD83D\uDE80 Fast response (' + timeTaken.toFixed(1) + 's)! Promoted to Level ' + data.new_tier + ' to challenge your analytical skills. (+5 Marks)';
      } else {
        ddaNote = '\u2705 Well done! (+5 Marks). Level ' + data.new_tier + ' active.';
      }
    } else {
      ddaNote = 'Adjusting difficulty to Level ' + data.new_tier + ' to strengthen core mathematical fundamentals. (0 Marks)';
    }

    if (explBox) {
      explBox.innerHTML = `
        <div class="reason-correct-pill">
          <span class="reason-check">\u2713</span>
          <span><strong>Correct Answer:</strong> Option ${String.fromCharCode(65 + correctIdx)} &mdash; <em>${this.escapeHtml(data.correct_option_text || '')}</em></span>
        </div>
        <div class="reason-solution-body">
          <span class="reason-step-label">Mathematical Step-by-Step Reason:</span>
          <p class="reason-body-p">${this.escapeHtml(explanation)}</p>
        </div>
        <div class="reason-dda-note ${isCorrect ? 'positive' : 'adaptive'}">
          ${this.escapeHtml(ddaNote)}
        </div>
      `;
    }

    if (nextRow) {
      nextRow.style.display = 'flex';
    }


    // Update Session State & Scores
    this.sessionScore += scoreEarned;
    this.currentStreak = data.streak || 0;
    this.currentTier = data.new_tier || this.currentTier;

    // Record attempt in session history for final scorecard
    this.sessionHistory.push({
      qNum: this.sessionIndex,
      tier: this.activeQuestion.tier || 1,
      category: this.activeQuestion.category,
      timeTaken: timeTaken,
      isCorrect: isCorrect,
      isTimeout: isTimeout,
      scoreEarned: scoreEarned
    });

    // Update UI Score
    const scoreText = document.getElementById('quizScoreText');
    if (scoreText) scoreText.textContent = `${this.sessionScore} / ${this.TOTAL_MARKS}`;
    const heroPts = document.getElementById('heroPointsVal');
    const heroStrk = document.getElementById('heroStreakVal');
    if (heroPts) heroPts.textContent = this.sessionScore;
    if (heroStrk) heroStrk.textContent = this.currentStreak;
    const streakBadge = document.getElementById('qStreakBadge');
    if (streakBadge) streakBadge.textContent = `🔥 Streak: ${this.currentStreak}`;

    // Update next button label
    const btnNext = document.getElementById('btnNextQuestion');
    if (btnNext) {
      if (this.sessionIndex >= this.TOTAL_QUESTIONS) {
        btnNext.innerHTML = '<span>Finish Test & View Scorecard &rarr;</span>';
      } else {
        btnNext.innerHTML = `<span>Next Question (${this.sessionIndex + 1}/${this.TOTAL_QUESTIONS}) &rarr;</span>`;
      }
    }
  },

  showFinalScorecard() {
    clearInterval(this.timerInterval);

    // Hide active quiz container, show final scorecard container
    const activeBox = document.getElementById('quizActiveContainer');
    const scorecardBox = document.getElementById('quizScorecardContainer');
    if (activeBox) activeBox.classList.add('hidden');
    if (scorecardBox) scorecardBox.classList.remove('hidden');

    const finalScoreEl = document.getElementById('scFinalScore');
    const gradeTag = document.getElementById('scGradeTag');
    const gradeDesc = document.getElementById('scGradeDesc');
    const accVal = document.getElementById('scAccuracyVal');
    const correctRatio = document.getElementById('scCorrectRatio');
    const tier1Count = document.getElementById('scTier1Count');
    const tier1Correct = document.getElementById('scTier1Correct');
    const tier2Count = document.getElementById('scTier2Count');
    const tier2Correct = document.getElementById('scTier2Correct');
    const tier3Count = document.getElementById('scTier3Count');
    const tier3Correct = document.getElementById('scTier3Correct');
    const avgSpeedVal = document.getElementById('scAvgSpeedVal');
    const bestStreakVal = document.getElementById('scBestStreakVal');

    const totalAttempted = this.sessionHistory.length;
    const totalCorrect = this.sessionHistory.filter(h => h.isCorrect).length;
    const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

    const t1Qs = this.sessionHistory.filter(h => h.tier === 1);
    const t2Qs = this.sessionHistory.filter(h => h.tier === 2);
    const t3Qs = this.sessionHistory.filter(h => h.tier === 3);

    const t1Cor = t1Qs.filter(h => h.isCorrect).length;
    const t2Cor = t2Qs.filter(h => h.isCorrect).length;
    const t3Cor = t3Qs.filter(h => h.isCorrect).length;

    const totalTime = this.sessionHistory.reduce((sum, h) => sum + h.timeTaken, 0);
    const avgTime = totalAttempted > 0 ? (totalTime / totalAttempted).toFixed(1) : '0.0';

    // Calculate best streak in this session
    let bestStreak = 0;
    let curr = 0;
    this.sessionHistory.forEach(h => {
      if (h.isCorrect) {
        curr++;
        if (curr > bestStreak) bestStreak = curr;
      } else {
        curr = 0;
      }
    });

    if (finalScoreEl) finalScoreEl.textContent = this.sessionScore;
    if (accVal) accVal.textContent = `${accuracy}%`;
    if (correctRatio) correctRatio.textContent = `${totalCorrect} of ${totalAttempted} Correct`;

    if (tier1Count) tier1Count.textContent = `${t1Qs.length} Qs`;
    if (tier1Correct) tier1Correct.textContent = `${t1Cor} Correct`;
    if (tier2Count) tier2Count.textContent = `${t2Qs.length} Qs`;
    if (tier2Correct) tier2Correct.textContent = `${t2Cor} Correct`;
    if (tier3Count) tier3Count.textContent = `${t3Qs.length} Qs`;
    if (tier3Correct) tier3Correct.textContent = `${t3Cor} Correct`;

    if (avgSpeedVal) avgSpeedVal.textContent = `${avgTime}s`;
    if (bestStreakVal) bestStreakVal.textContent = `${bestStreak}`;

    // Grade and Description
    if (gradeTag && gradeDesc) {
      if (this.sessionScore >= 90) {
        gradeTag.textContent = 'A+ (Geometry Master)';
        gradeTag.className = 'sc-grade-tag grade-master';
        gradeDesc.textContent = 'Exemplary performance! Flawless command over boundary perimeters, grid tile surface areas, and multi-step reasoning.';
      } else if (this.sessionScore >= 75) {
        gradeTag.textContent = 'A (Excellent Grasp)';
        gradeTag.className = 'sc-grade-tag grade-a';
        gradeDesc.textContent = 'Great work! Strong mathematical accuracy across both foundation and intermediate formulas.';
      } else if (this.sessionScore >= 50) {
        gradeTag.textContent = 'B (Good Foundation)';
        gradeTag.className = 'sc-grade-tag grade-b';
        gradeDesc.textContent = 'Good effort! Review Concept Videos 4 and 5 to strengthen area derivations and speed under timer pressure.';
      } else {
        gradeTag.textContent = 'C (Needs Practice)';
        gradeTag.className = 'sc-grade-tag grade-c';
        gradeDesc.textContent = 'Solid start! Spend 10 minutes in the Virtual Math Lab simulations and retake the 20-question quiz.';
      }
    }

    // Scroll smoothly to top of scorecard
    const quizScreen = document.getElementById('screenModuleQuiz');
    if (quizScreen) quizScreen.scrollIntoView({ behavior: 'smooth' });
  },

  async refreshTelemetry() {
    const studentName = this.getStudentName();
    const stNameEl = document.getElementById('telemetryStudentName');
    if (stNameEl) stNameEl.textContent = 'Active Student: ' + studentName;

    try {
      const res = await fetch('/api/student/' + encodeURIComponent(studentName) + '/analytics');
      if (res.ok) {
        const data = await res.json();
        const elAtt = document.getElementById('dbTotalAttempted');
        const elAcc = document.getElementById('dbAccuracy');
        const elSpd = document.getElementById('dbAvgSpeed');
        const elLvl = document.getElementById('dbCurrentLevel');

        if (elAtt) elAtt.textContent = data.total_attempted;
        if (elAcc) elAcc.textContent = data.accuracy_percent + '%';
        if (elSpd) elSpd.textContent = data.avg_speed_seconds + 's';
        if (elLvl) elLvl.textContent = data.current_tier_label;
        return;
      }
    } catch (_) {}

    const totalAtt = this.sessionHistory.length;
    const totalCor = this.sessionHistory.filter(h => h.isCorrect).length;
    const acc = totalAtt > 0 ? Math.round((totalCor / totalAtt) * 100) : 0;
    const totalTime = this.sessionHistory.reduce((acc, h) => acc + h.timeTaken, 0);
    const avgSpd = totalAtt > 0 ? (totalTime / totalAtt).toFixed(1) : '0.0';
    const tierLabels = { 1: 'Level 1: Foundation', 2: 'Level 2: Intermediate', 3: 'Level 3: Analytical Master' };

    const elAtt = document.getElementById('dbTotalAttempted');
    const elAcc = document.getElementById('dbAccuracy');
    const elSpd = document.getElementById('dbAvgSpeed');
    const elLvl = document.getElementById('dbCurrentLevel');

    if (elAtt) elAtt.textContent = totalAtt;
    if (elAcc) elAcc.textContent = acc + '%';
    if (elSpd) elSpd.textContent = avgSpd + 's';
    if (elLvl) elLvl.textContent = tierLabels[this.currentTier] || 'Level 1';
  },

  // Fallback offline generator if backend server is unreachable
  useLocalAdaptiveFallback() {
    const fallbackBank = [
  {
    "id": 16,
    "tier": 1,
    "category": "numerical",
    "question_text": "What is the area of a rectangle with length 6 cm and breadth 3 cm?",
    "options": [
      "12 cm²",
      "18 cm²",
      "24 cm²",
      "36 cm²"
    ],
    "correct_index": 1,
    "explanation": "Area of Rectangle = Length × Breadth = 6 cm × 3 cm = 18 cm² (18 unit square tiles enclosed)."
  },
  {
    "id": 17,
    "tier": 1,
    "category": "analytical",
    "question_text": "If a square has a total perimeter of 20 cm, how is its side length determined?",
    "options": [
      "Multiply 20 by 4 = 80 cm",
      "Divide 20 by 4 = 5 cm",
      "Divide 20 by 2 = 10 cm",
      "Square 20 to get 400 cm"
    ],
    "correct_index": 1,
    "explanation": "A square has 4 equal sides. Perimeter = 4 × Side. Therefore, Side = Perimeter ÷ 4 = 20 ÷ 4 = 5 cm."
  },
  {
    "id": 18,
    "tier": 1,
    "category": "numerical",
    "question_text": "A square photo frame has each side equal to 7 cm. What is the total length of the wooden border enclosing it?",
    "options": [
      "14 cm",
      "21 cm",
      "28 cm",
      "49 cm"
    ],
    "correct_index": 2,
    "explanation": "Perimeter of Square = 4 × Side = 4 × 7 cm = 28 cm."
  },
  {
    "id": 19,
    "tier": 1,
    "category": "analytical",
    "question_text": "Why is the area of a playground measured in square units (m² or cm²) whereas its perimeter is measured in linear units (m or cm)?",
    "options": [
      "Area is always numerically larger than perimeter",
      "Perimeter is a 1D boundary path, while Area measures 2D tile surface coverage",
      "Perimeter requires a compass, while area requires a scale",
      "Because squares have 4 right angles"
    ],
    "correct_index": 1,
    "explanation": "Perimeter is a one-dimensional distance walked along the outer edge. Area measures two-dimensional flat space covered by 1×1 unit tiles."
  },
  {
    "id": 20,
    "tier": 1,
    "category": "numerical",
    "question_text": "A triangular park has three boundary sides measuring 6 m, 8 m, and 10 m. What is the perimeter of this park?",
    "options": [
      "24 m",
      "48 m",
      "30 m",
      "12 m"
    ],
    "correct_index": 0,
    "explanation": "Perimeter of triangle = Sum of all 3 sides = 6 m + 8 m + 10 m = 24 m."
  },
  {
    "id": 21,
    "tier": 1,
    "category": "numerical",
    "question_text": "What is the perimeter of a regular pentagon having each side of length 4 cm?",
    "options": [
      "16 cm",
      "20 cm",
      "24 cm",
      "25 cm"
    ],
    "correct_index": 1,
    "explanation": "A regular pentagon has 5 equal sides. Perimeter = 5 × Side = 5 × 4 cm = 20 cm."
  },
  {
    "id": 22,
    "tier": 1,
    "category": "analytical",
    "question_text": "Which geometric formula correctly calculates the perimeter of a rectangle with length 'l' and breadth 'b'?",
    "options": [
      "l × b",
      "2 × (l + b)",
      "4 × (l + b)",
      "l² + b²"
    ],
    "correct_index": 1,
    "explanation": "Perimeter is the sum of all 4 sides: l + b + l + b = 2l + 2b = 2 × (l + b)."
  },
  {
    "id": 23,
    "tier": 1,
    "category": "numerical",
    "question_text": "A postage stamp measures 3 cm in length and 2 cm in breadth. How many 1 cm² unit grid squares does it cover?",
    "options": [
      "5 squares",
      "6 squares",
      "10 squares",
      "12 squares"
    ],
    "correct_index": 1,
    "explanation": "Number of unit squares = Area = Length × Breadth = 3 × 2 = 6 squares (6 cm²)."
  },
  {
    "id": 24,
    "tier": 1,
    "category": "numerical",
    "question_text": "An equilateral triangle has a perimeter of 18 cm. What is the length of each of its three equal sides?",
    "options": [
      "3 cm",
      "6 cm",
      "9 cm",
      "12 cm"
    ],
    "correct_index": 1,
    "explanation": "An equilateral triangle has 3 equal sides. Side = Perimeter ÷ 3 = 18 ÷ 3 = 6 cm."
  },
  {
    "id": 25,
    "tier": 1,
    "category": "numerical",
    "question_text": "What is the surface area of a square tile with side length 9 cm?",
    "options": [
      "18 cm²",
      "36 cm²",
      "81 cm²",
      "72 cm²"
    ],
    "correct_index": 2,
    "explanation": "Area of Square = Side × Side = 9 cm × 9 cm = 81 cm²."
  },
  {
    "id": 26,
    "tier": 1,
    "category": "numerical",
    "question_text": "If a person walks completely around the boundary of a rectangular field of 25 m by 15 m once, what total distance did they walk?",
    "options": [
      "40 m",
      "80 m",
      "375 m",
      "100 m"
    ],
    "correct_index": 1,
    "explanation": "Distance walked = Perimeter = 2 × (Length + Breadth) = 2 × (25 + 15) = 2 × 40 = 80 m."
  },
  {
    "id": 27,
    "tier": 1,
    "category": "numerical",
    "question_text": "A table top has length 2 m and breadth 1.5 m. What is its perimeter?",
    "options": [
      "3.5 m",
      "5 m",
      "7 m",
      "3 m"
    ],
    "correct_index": 2,
    "explanation": "Perimeter = 2 × (2 m + 1.5 m) = 2 × 3.5 m = 7 m."
  },
  {
    "id": 28,
    "tier": 1,
    "category": "analytical",
    "question_text": "If 16 unit squares (each 1 cm²) are arranged to form a large square, what is the side length of this square?",
    "options": [
      "2 cm",
      "4 cm",
      "8 cm",
      "16 cm"
    ],
    "correct_index": 1,
    "explanation": "Area of large square = 16 cm². Side × Side = 16 => Side = 4 cm (a 4×4 grid of tiles)."
  },
  {
    "id": 29,
    "tier": 1,
    "category": "numerical",
    "question_text": "What is the perimeter of a regular hexagon having each side equal to 6 cm?",
    "options": [
      "24 cm",
      "30 cm",
      "36 cm",
      "42 cm"
    ],
    "correct_index": 2,
    "explanation": "A regular hexagon has 6 equal sides. Perimeter = 6 × Side = 6 × 6 cm = 36 cm."
  },
  {
    "id": 30,
    "tier": 1,
    "category": "analytical",
    "question_text": "Can the perimeter of a geometric figure be determined if it is NOT a closed shape?",
    "options": [
      "Yes, just add any two sides",
      "No, perimeter is defined ONLY for closed figures enclosing an interior",
      "Yes, by doubling the longest line",
      "Perimeter exists for open lines as well"
    ],
    "correct_index": 1,
    "explanation": "Perimeter is defined strictly as the continuous closed path around an enclosed 2D region. An open curve has length, but no enclosed perimeter."
  },
  {
    "id": 31,
    "tier": 2,
    "category": "numerical",
    "question_text": "A wire of length 36 cm is bent to form a rectangle of breadth 6 cm. What is the length of this rectangle?",
    "options": [
      "12 cm",
      "15 cm",
      "18 cm",
      "24 cm"
    ],
    "correct_index": 0,
    "explanation": "Perimeter = 2 × (Length + Breadth) => 36 = 2 × (L + 6) => L + 6 = 18 => Length = 18 - 6 = 12 cm."
  },
  {
    "id": 32,
    "tier": 2,
    "category": "analytical",
    "question_text": "A square and a rectangle both have the exact same perimeter of 20 cm. The rectangle has dimensions 7 cm × 3 cm. Which shape encloses MORE area?",
    "options": [
      "Square (25 cm² vs 21 cm²)",
      "Rectangle (21 cm² vs 20 cm²)",
      "Both enclose identical areas",
      "Cannot be determined without height"
    ],
    "correct_index": 0,
    "explanation": "Square side = 20 / 4 = 5 cm => Area = 5 × 5 = 25 cm². Rectangle Area = 7 × 3 = 21 cm². For any fixed perimeter, a square ALWAYS encloses more area than a rectangle!"
  },
  {
    "id": 33,
    "tier": 2,
    "category": "numerical",
    "question_text": "A rectangular room is 12 m long and 8 m wide. How many 1 m² square carpet tiles are needed to cover the entire floor?",
    "options": [
      "20 tiles",
      "40 tiles",
      "96 tiles",
      "192 tiles"
    ],
    "correct_index": 2,
    "explanation": "Area = Length × Breadth = 12 m × 8 m = 96 m². Each tile covers 1 m², so exactly 96 tiles are required."
  },
  {
    "id": 34,
    "tier": 2,
    "category": "analytical",
    "question_text": "A triangle has base 8 cm and perpendicular height 5 cm. Why do we multiply by ½ in the formula: Area = ½ × Base × Height?",
    "options": [
      "Because a triangle has only 3 sides",
      "Because any triangle covers exactly HALF (½) the area of its enclosing bounding rectangle",
      "Because height is perpendicular to the base",
      "Because perimeter was halved"
    ],
    "correct_index": 1,
    "explanation": "Two identical copies of any triangle can be joined to create a rectangle or parallelogram of Base × Height. Hence, one triangle is exactly ½ of that bounding box."
  },
  {
    "id": 35,
    "tier": 2,
    "category": "numerical",
    "question_text": "A square garden of side 15 m is to be fenced with wire. If fencing wire costs ₹20 per meter, what is the total cost of fencing?",
    "options": [
      "₹300",
      "₹600",
      "₹1,200",
      "₹4,500"
    ],
    "correct_index": 2,
    "explanation": "Perimeter of square = 4 × 15 m = 60 m. Total Cost = 60 m × ₹20/m = ₹1,200."
  },
  {
    "id": 36,
    "tier": 2,
    "category": "numerical",
    "question_text": "The area of a rectangle is 96 cm² and its breadth is 8 cm. What is the PERIMETER of this rectangle?",
    "options": [
      "20 cm",
      "28 cm",
      "40 cm",
      "48 cm"
    ],
    "correct_index": 2,
    "explanation": "Length = Area / Breadth = 96 / 8 = 12 cm. Perimeter = 2 × (Length + Breadth) = 2 × (12 + 8) = 2 × 20 = 40 cm."
  },
  {
    "id": 37,
    "tier": 2,
    "category": "numerical",
    "question_text": "A piece of string 48 cm long is formed into an equilateral triangle. What is the length of each side?",
    "options": [
      "12 cm",
      "16 cm",
      "24 cm",
      "8 cm"
    ],
    "correct_index": 1,
    "explanation": "Side = Perimeter ÷ 3 = 48 ÷ 3 = 16 cm."
  },
  {
    "id": 38,
    "tier": 2,
    "category": "numerical",
    "question_text": "A floor measuring 5 m by 4 m is to be paved with square tiles of side 50 cm (0.5 m). How many tiles are needed?",
    "options": [
      "40 tiles",
      "80 tiles",
      "100 tiles",
      "200 tiles"
    ],
    "correct_index": 1,
    "explanation": "Floor Area = 5 × 4 = 20 m². Tile Area = 0.5 × 0.5 = 0.25 m². Number of tiles = 20 / 0.25 = 80 tiles."
  },
  {
    "id": 39,
    "tier": 2,
    "category": "numerical",
    "question_text": "A square field has an area of 144 m². What is the perimeter of this field?",
    "options": [
      "24 m",
      "36 m",
      "48 m",
      "72 m"
    ],
    "correct_index": 2,
    "explanation": "Side = √144 = 12 m. Perimeter = 4 × Side = 4 × 12 = 48 m."
  },
  {
    "id": 40,
    "tier": 2,
    "category": "numerical",
    "question_text": "A rectangular sheet of paper has length 22 cm and breadth 14 cm. If a strip of 2 cm width is cut off all around its border, what is the area of the remaining inner rectangle?",
    "options": [
      "150 cm²",
      "180 cm²",
      "200 cm²",
      "240 cm²"
    ],
    "correct_index": 1,
    "explanation": "Inner Length = 22 - 2(2) = 18 cm. Inner Breadth = 14 - 2(2) = 10 cm. Inner Area = 18 × 10 = 180 cm²."
  },
  {
    "id": 41,
    "tier": 2,
    "category": "numerical",
    "question_text": "If the perimeter of a rectangle is 50 cm and its length is 15 cm, what is its AREA?",
    "options": [
      "100 cm²",
      "150 cm²",
      "225 cm²",
      "300 cm²"
    ],
    "correct_index": 1,
    "explanation": "2 × (15 + Breadth) = 50 => 15 + Breadth = 25 => Breadth = 10 cm. Area = 15 × 10 = 150 cm²."
  },
  {
    "id": 42,
    "tier": 2,
    "category": "numerical",
    "question_text": "A runner takes 5 rounds around a rectangular track of length 40 m and breadth 20 m. What is the total distance covered?",
    "options": [
      "300 m",
      "600 m",
      "1,200 m",
      "2,400 m"
    ],
    "correct_index": 1,
    "explanation": "One round = Perimeter = 2 × (40 + 20) = 120 m. Total distance = 5 × 120 m = 600 m."
  },
  {
    "id": 43,
    "tier": 2,
    "category": "analytical",
    "question_text": "On a square grid of 1 cm² squares, an irregular leaf shape covers 6 full squares and 8 half squares. What is its estimated area?",
    "options": [
      "8 cm²",
      "10 cm²",
      "12 cm²",
      "14 cm²"
    ],
    "correct_index": 1,
    "explanation": "Estimated Area = Full squares + (Half squares ÷ 2) = 6 + (8 ÷ 2) = 6 + 4 = 10 cm²."
  },
  {
    "id": 44,
    "tier": 2,
    "category": "numerical",
    "question_text": "A rectangular hall is 18 m long and 10 m wide. The cost of polishing its wooden floor at ₹15 per square meter is:",
    "options": [
      "₹840",
      "₹1,800",
      "₹2,700",
      "₹3,600"
    ],
    "correct_index": 2,
    "explanation": "Floor Area = 18 m × 10 m = 180 m². Total Cost = 180 m² × ₹15/m² = ₹2,700."
  },
  {
    "id": 45,
    "tier": 2,
    "category": "analytical",
    "question_text": "Why is finding the cost of fencing based on PERIMETER while the cost of carpeting is based on AREA?",
    "options": [
      "Fencing wire is cheaper than carpet",
      "Fencing covers outer boundary (1D) whereas carpeting covers inner floor surface (2D)",
      "Fences are made of metal, carpets of fabric",
      "Because perimeter uses multiplication while area uses addition"
    ],
    "correct_index": 1,
    "explanation": "Fencing wire runs along the 1D outer boundary line (Perimeter), while carpet covers the 2D planar floor surface (Area)."
  },
  {
    "id": 46,
    "tier": 3,
    "category": "analytical",
    "question_text": "If the length of a rectangle is doubled (2×) and its breadth is halved (½×), what happens to its total area?",
    "options": [
      "Area is doubled",
      "Area remains completely unchanged: (2L) × (B/2) = L × B",
      "Area is halved",
      "Area increases by 4 times"
    ],
    "correct_index": 1,
    "explanation": "New Area = (2 × L) × (B / 2) = (2 / 2) × (L × B) = L × B. The factors of 2 cancel out, so the area stays exactly the same!"
  },
  {
    "id": 47,
    "tier": 3,
    "category": "analytical",
    "question_text": "A surveyor needs to fence a triangular plot. Which of the following sets of fence side lengths is GEOMETRICALLY IMPOSSIBLE to close into a triangle?",
    "options": [
      "5 m, 6 m, 7 m",
      "3 m, 4 m, 8 m",
      "6 m, 8 m, 10 m",
      "7 m, 7 m, 7 m"
    ],
    "correct_index": 1,
    "explanation": "By the Triangle Inequality Theorem, the sum of any two sides must strictly exceed the third. Here, 3 + 4 = 7, which is LESS than 8! These two sides can never meet to close the triangle."
  },
  {
    "id": 48,
    "tier": 3,
    "category": "numerical",
    "question_text": "Two identical square tiles of side 6 cm are glued together edge-to-edge to form a single rectangle. What is the PERIMETER of this new rectangle?",
    "options": [
      "48 cm",
      "36 cm",
      "30 cm",
      "24 cm"
    ],
    "correct_index": 1,
    "explanation": "The new rectangle has Length = 6 + 6 = 12 cm and Breadth = 6 cm. Perimeter = 2 × (12 + 6) = 2 × 18 = 36 cm. (Notice two inner 6 cm edges are hidden inside)."
  },
  {
    "id": 49,
    "tier": 3,
    "category": "analytical",
    "question_text": "If you double every side of a square (side becomes 2s), its perimeter doubles (2×). By what factor does its AREA increase?",
    "options": [
      "2 times",
      "4 times: (2s)² = 4s²",
      "8 times",
      "Area does not change"
    ],
    "correct_index": 1,
    "explanation": "Original Area = s². New Area = (2s) × (2s) = 4s². Doubling the side multiplies the 2D surface area by 4 (the square of the scale factor)!"
  },
  {
    "id": 50,
    "tier": 3,
    "category": "numerical",
    "question_text": "A rectangular vegetable garden has an area of 72 m² and a length of 12 m. What is the PERIMETER of this garden?",
    "options": [
      "18 m",
      "30 m",
      "36 m",
      "48 m"
    ],
    "correct_index": 2,
    "explanation": "Breadth = Area / Length = 72 / 12 = 6 m. Perimeter = 2 × (Length + Breadth) = 2 × (12 + 6) = 2 × 18 = 36 m."
  },
  {
    "id": 51,
    "tier": 3,
    "category": "numerical",
    "question_text": "A square garden of side 20 m has a walking path of uniform width 2 m built along the INSIDE of its boundary. What is the area of this walking path?",
    "options": [
      "76 m²",
      "144 m²",
      "160 m²",
      "256 m²"
    ],
    "correct_index": 1,
    "explanation": "Outer Area = 20 × 20 = 400 m². Inner unpaved square side = 20 - 2(2) = 16 m. Inner Area = 16 × 16 = 256 m². Path Area = 400 - 256 = 144 m²."
  },
  {
    "id": 52,
    "tier": 3,
    "category": "analytical",
    "question_text": "Two rectangles have the exact same area of 36 cm². Rectangle A is 6 cm × 6 cm (a square), and Rectangle B is 12 cm × 3 cm. Which one requires MORE border ribbon (perimeter)?",
    "options": [
      "Rectangle A (Square)",
      "Rectangle B (Long Rectangle)",
      "Both require the exact same ribbon length",
      "Cannot be determined without diagonal"
    ],
    "correct_index": 1,
    "explanation": "Perimeter of A = 4 × 6 = 24 cm. Perimeter of B = 2 × (12 + 3) = 30 cm. For shapes with the same area, elongated rectangles ALWAYS have a larger perimeter than a square!"
  },
  {
    "id": 53,
    "tier": 3,
    "category": "analytical",
    "question_text": "A farmer has 100 meters of fencing wire. Which rectangular garden shape will give him the MAXIMUM POSSIBLE area to plant crops?",
    "options": [
      "A long rectangle of 40 m × 10 m (400 m²)",
      "A rectangle of 30 m × 20 m (600 m²)",
      "A perfect square of 25 m × 25 m (625 m²)",
      "A very long strip of 49 m × 1 m (49 m²)"
    ],
    "correct_index": 2,
    "explanation": "For any fixed perimeter, the rectangle with equal sides (a SQUARE) always maximizes the enclosed area! 25 × 25 = 625 m²."
  },
  {
    "id": 54,
    "tier": 3,
    "category": "numerical",
    "question_text": "A square lawn of side 30 m is surrounded by an outside path of width 2 m. What is the area of this path?",
    "options": [
      "240 m²",
      "256 m²",
      "264 m²",
      "280 m²"
    ],
    "correct_index": 1,
    "explanation": "Outer side = 30 + 2(2) = 34 m. Outer Area = 34 × 34 = 1156 m². Inner Area = 30 × 30 = 900 m². Path Area = 1156 - 900 = 256 m²."
  },
  {
    "id": 55,
    "tier": 3,
    "category": "numerical",
    "question_text": "A right-angled triangle has perpendicular sides 6 cm and 8 cm (and hypotenuse 10 cm). What is the AREA of this triangle?",
    "options": [
      "24 cm²",
      "30 cm²",
      "40 cm²",
      "48 cm²"
    ],
    "correct_index": 0,
    "explanation": "In a right triangle, the two perpendicular sides serve as Base and Height. Area = ½ × Base × Height = ½ × 6 × 8 = 24 cm²."
  },
  {
    "id": 56,
    "tier": 3,
    "category": "analytical",
    "question_text": "If the perimeter of a square is numerically equal to its area (in cm and cm²), what is the side length of this square?",
    "options": [
      "2 units",
      "4 units",
      "8 units",
      "16 units"
    ],
    "correct_index": 1,
    "explanation": "Perimeter = 4s, Area = s². Setting 4s = s² => s² - 4s = 0 => s(s - 4) = 0. Since s > 0, side = 4 units."
  },
  {
    "id": 57,
    "tier": 3,
    "category": "analytical",
    "question_text": "Four square tiles each of side 5 cm are placed together in a 2×2 grid to form a larger square. What is the ratio of the perimeter of the larger square to the perimeter of one small tile?",
    "options": [
      "1 : 1",
      "2 : 1",
      "4 : 1",
      "16 : 1"
    ],
    "correct_index": 1,
    "explanation": "One small tile has Perimeter = 4 × 5 = 20 cm. Large square has side = 10 cm, Perimeter = 4 × 10 = 40 cm. Ratio = 40 : 20 = 2 : 1."
  },
  {
    "id": 58,
    "tier": 3,
    "category": "numerical",
    "question_text": "A rectangular courtyard 20 m long and 15 m broad is to be paved with bricks measuring 25 cm (0.25 m) by 12 cm (0.12 m). How many bricks are needed?",
    "options": [
      "5,000 bricks",
      "10,000 bricks",
      "12,500 bricks",
      "15,000 bricks"
    ],
    "correct_index": 1,
    "explanation": "Courtyard Area = 20 × 15 = 300 m². Brick Area = 0.25 × 0.12 = 0.03 m². Bricks needed = 300 / 0.03 = 10,000 bricks."
  },
  {
    "id": 59,
    "tier": 3,
    "category": "numerical",
    "question_text": "A wire in the shape of a square of side 22 cm is rebent into the shape of a circle. What is the radius of this circle? (Use π = 22/7)",
    "options": [
      "7 cm",
      "14 cm",
      "21 cm",
      "28 cm"
    ],
    "correct_index": 1,
    "explanation": "Wire length = Perimeter of square = 4 × 22 = 88 cm. Circumference of circle = 2 × π × r = 88 => 2 × (22/7) × r = 88 => (44/7) × r = 88 => r = 88 × (7/44) = 14 cm."
  },
  {
    "id": 60,
    "tier": 3,
    "category": "analytical",
    "question_text": "If a rectangle has perimeter P and area A, what happens to P and A when all its linear side lengths are scaled up by a factor of k?",
    "options": [
      "P becomes kP and A becomes k²A",
      "Both P and A become k times larger",
      "P becomes k²P and A becomes kA",
      "Neither P nor A change"
    ],
    "correct_index": 0,
    "explanation": "Perimeter is a 1-dimensional measurement, so it scales linearly by k (kP). Area is a 2-dimensional measurement, so it scales quadratically by k² (k²A)."
  }
];

    // 1. Try to find an unasked question matching the current active tier
    let candidates = fallbackBank.filter(q => q.tier === this.currentTier && !this.sessionAskedIds.includes(q.id));
    
    // 2. If tier exhausted, pick any unasked question
    if (candidates.length === 0) {
      candidates = fallbackBank.filter(q => !this.sessionAskedIds.includes(q.id));
    }
    
    // 3. Fallback to first if all 45 exhausted
    const q = candidates.length > 0 ? candidates[Math.floor(Math.random() * candidates.length)] : fallbackBank[0];
    
    this.activeQuestion = q;
    if (!this.sessionAskedIds.includes(q.id)) {
      this.sessionAskedIds.push(q.id);
    }
    this.renderQuestion(q);
  },

  evaluateLocally(elapsed) {
    const isTimeout = (this.selectedOptionIdx === -1);
    const isCorrect = !isTimeout && (this.selectedOptionIdx === this.activeQuestion.correct_index);
    const scoreEarned = isCorrect ? this.MARKS_PER_QUESTION : 0;

    let newTier = this.currentTier;
    let feedback = '';

    if (isTimeout) {
      feedback = 'TIMEOUT';
      if (newTier > 1) newTier--;
    } else if (isCorrect) {
      if (elapsed <= 8.0) {
        feedback = 'SUPER_FAST';
        if (newTier < 3) newTier++;
      } else {
        feedback = 'CORRECT';
        if (this.currentStreak >= 2 && newTier < 3) newTier++;
      }
    } else {
      feedback = 'WRONG';
      if (newTier > 1) newTier--;
    }

    this.displayResult({
      is_correct: isCorrect,
      correct_index: this.activeQuestion.correct_index || 0,
      correct_option_text: this.activeQuestion.options[this.activeQuestion.correct_index || 0],
      explanation: this.activeQuestion.explanation || 'Calculated step by step.',
      time_taken: elapsed,
      score_earned: scoreEarned,
      total_score: this.sessionScore + scoreEarned,
      streak: isCorrect ? this.currentStreak + 1 : 0,
      new_tier: newTier,
      feedback_type: feedback
    });
  }
};

window.adaptiveQuiz = adaptiveQuiz;
