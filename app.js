/**
 * EduVerse — Core Web Platform Controller
 * PhysicsWallah (PW) App Reference & CBSE Progressive Learning Architecture
 * 
 * Progressive Flow (Matches Notebook Drawings 1, 2, 3):
 * 1. Login Page -> Student signs in with Name, Email, Password, Class
 * 2. Class 6 Selected -> Left: Class 6 | Right: Subjects (Maths, Science)
 * 3. Subject Selected -> Left: Class 6 + Maths | Right: Chapter (Only Ch 6: Perimeter & Area!)
 * 4. Chapter Selected -> Left: Class 6 + Maths + Ch 6 | Right: 3 Options (Concept Video, Animation, Quizzes)
 * 5. Concept Video Clicked -> Right: Concepts 1 to 6 horizontal cards
 *                             Click card -> Opens video player INSIDE that card (Inline accordion, no flashing!)
 */

const app = {
  studentName: '',
  studentEmail: '',
  activeClass: 6,
  selectedLoginGrade: 6,
  authMode: 'login', // 'login' or 'register'
  activeSubject: null,
  activeChapter: null,
  activeModule: null,
  isSidebarOpenMobile: false,

  init() {
    this.applySavedTheme();

    // Check if user is logged in for current session
    const isAuth = sessionStorage.getItem('eduverse_auth');
    if (isAuth === 'true') {
      const savedName = sessionStorage.getItem('eduverse_student');
      const savedEmail = sessionStorage.getItem('eduverse_email');
      const savedClass = sessionStorage.getItem('eduverse_class');
      if (savedName) this.studentName = savedName;
      if (savedEmail) this.studentEmail = savedEmail;
      if (savedClass) this.activeClass = parseInt(savedClass, 10) || 6;
      this.updateUserProfile();
      this.goToSubjects();
    } else {
      // Whenever website opens without an active session, always ask for login/registration!
      this.showLogin();
    }

    if (window.mathLab) {
      mathLab.init();
    }
    if (window.adaptiveQuiz) {
      adaptiveQuiz.refreshTelemetry();
    }
  },

  // =========================================================================
  // AUTHENTICATION: LOGIN & REGISTRATION (PW Style, No Auto-Fill)
  // =========================================================================
  showLogin() {
    document.body.classList.add('on-login-view');
    this.hideAllScreens();
    const loginEl = document.getElementById('screenLogin');
    if (loginEl) loginEl.classList.remove('hidden');
    this.updateBreadcrumb('Student Authentication Portal');

    // Ensure inputs start clean with zero auto-fill
    this.clearAuthInputs();
    this.setAuthMode('login');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  clearAuthInputs() {
    const nameInput = document.getElementById('loginStudentName');
    const emailInput = document.getElementById('loginStudentEmail');
    const passInput = document.getElementById('loginStudentPassword');
    if (nameInput) nameInput.value = '';
    if (emailInput) emailInput.value = '';
    if (passInput) passInput.value = '';
    const notice = document.getElementById('authNoticeBanner');
    if (notice) notice.classList.add('hidden');
  },

  setAuthMode(mode) {
    this.authMode = mode;
    const tabLogin = document.getElementById('tabAuthLogin');
    const tabRegister = document.getElementById('tabAuthRegister');
    const groupName = document.getElementById('groupStudentName');
    const inputName = document.getElementById('loginStudentName');
    const labelEmail = document.getElementById('labelStudentEmail');
    const heading = document.getElementById('authHeading');
    const subheading = document.getElementById('authSubheading');
    const btnSubmit = document.getElementById('btnAuthSubmit');
    const switchPrompt = document.getElementById('authSwitchPrompt');
    const btnSwitch = document.getElementById('btnSwitchAuth');

    if (mode === 'register') {
      if (tabLogin) tabLogin.classList.remove('active');
      if (tabRegister) tabRegister.classList.add('active');
      if (groupName) groupName.style.display = 'flex';
      if (inputName) inputName.required = true;
      if (labelEmail) labelEmail.innerHTML = 'Email Address <span class="req-star">*</span>';
      if (heading) heading.textContent = 'Create Your Student Account';
      if (subheading) subheading.textContent = 'Join EduVerse to access interactive geometry simulations, micro-lectures, and personalized assessments.';
      if (btnSubmit) btnSubmit.innerHTML = '<span>Create Account & Enter Lab &rarr;</span>';
      if (switchPrompt) switchPrompt.textContent = 'Already have an account?';
      if (btnSwitch) btnSwitch.innerHTML = 'Sign In here &rarr;';
    } else {
      if (tabLogin) tabLogin.classList.add('active');
      if (tabRegister) tabRegister.classList.remove('active');
      if (groupName) groupName.style.display = 'none';
      if (inputName) inputName.required = false;
      if (labelEmail) labelEmail.innerHTML = 'Email Address or Username <span class="req-star">*</span>';
      if (heading) heading.textContent = 'Welcome to EduVerse';
      if (subheading) subheading.textContent = 'Sign in with your email or username to access interactive laboratory simulations and real-time assessments.';
      if (btnSubmit) btnSubmit.innerHTML = '<span>Sign In & Enter Learning Lab &rarr;</span>';
      if (switchPrompt) switchPrompt.textContent = 'First time visiting EduVerse?';
      if (btnSwitch) btnSwitch.innerHTML = 'Create an Account &rarr;';
    }
  },

  toggleAuthMode() {
    this.setAuthMode(this.authMode === 'login' ? 'register' : 'login');
  },

  setLoginGrade(grade) {
    this.selectedLoginGrade = grade;
    for (let g = 6; g <= 10; g++) {
      const card = document.getElementById(`loginCard_${g}`);
      if (card) {
        if (g === grade) card.classList.add('active');
        else card.classList.remove('active');
      }
    }
  },

  async handleAuthSubmit(e) {
    if (e) e.preventDefault();

    const nameInput = document.getElementById('loginStudentName');
    const emailInput = document.getElementById('loginStudentEmail');
    const passInput = document.getElementById('loginStudentPassword');
    const btnSubmit = document.getElementById('btnAuthSubmit');

    const email = emailInput ? emailInput.value.trim() : '';
    const password = passInput ? passInput.value.trim() : '';
    const classGrade = this.selectedLoginGrade || 6;

    if (!email || !password) {
      this.showAuthNotice('Please fill in both email/username and password.', 'error');
      return;
    }

    const originalBtnText = btnSubmit ? btnSubmit.innerHTML : '<span>Submit</span>';
    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.innerHTML = '<span>Verifying credentials...</span>';
    }

    try {
      if (this.authMode === 'register') {
        const fullName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : '';
        if (!fullName) {
          this.showAuthNotice('Please enter your full name to register.', 'error');
          if (btnSubmit) {
            btnSubmit.disabled = false;
            btnSubmit.innerHTML = originalBtnText;
          }
          return;
        }

        // Call backend registration endpoint (saved to SQLite database)
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: fullName,
            email: email,
            password: password,
            grade: classGrade
          })
        });

        const data = await res.json();
        if (!res.ok) {
          this.showAuthNotice(data.error || 'Registration failed. Please check details.', 'error');
          if (btnSubmit) {
            btnSubmit.disabled = false;
            btnSubmit.innerHTML = originalBtnText;
          }
          return;
        }

        // Registration successful! Log in new user
        this.showAuthNotice(`Registration successful! Welcome, ${data.user.name}.`, 'success');
        this.studentName = data.user.name;
        this.studentEmail = data.user.email;
        this.activeClass = data.user.grade || classGrade;

        sessionStorage.setItem('eduverse_auth', 'true');
        sessionStorage.setItem('eduverse_student', this.studentName);
        sessionStorage.setItem('eduverse_email', this.studentEmail);
        sessionStorage.setItem('eduverse_class', String(this.activeClass));

        this.updateUserProfile();
        if (window.adaptiveQuiz) {
          adaptiveQuiz.refreshTelemetry();
        }

        setTimeout(() => {
          this.goToSubjects();
        }, 400);

      } else {
        // Log In mode: Strictly verify against database users table!
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identifier: email,
            password: password
          })
        });

        const data = await res.json();
        if (!res.ok) {
          // STRICTLY PREVENT LOGIN: User does not exist or password mismatch
          this.showAuthNotice(data.error || 'Invalid credentials. User not found or incorrect password.', 'error');
          if (passInput) {
            passInput.classList.add('input-error-shake');
            setTimeout(() => passInput.classList.remove('input-error-shake'), 600);
          }
          if (btnSubmit) {
            btnSubmit.disabled = false;
            btnSubmit.innerHTML = originalBtnText;
          }
          return; // STOP! DO NOT NAVIGATE OR LOG IN!
        }

        // Login verified successfully from database!
        this.showAuthNotice(`Welcome back, ${data.user.name}!`, 'success');
        this.studentName = data.user.name;
        this.studentEmail = data.user.email;
        this.activeClass = data.user.grade || classGrade;

        sessionStorage.setItem('eduverse_auth', 'true');
        sessionStorage.setItem('eduverse_student', this.studentName);
        sessionStorage.setItem('eduverse_email', this.studentEmail);
        sessionStorage.setItem('eduverse_class', String(this.activeClass));

        this.updateUserProfile();
        if (window.adaptiveQuiz) {
          adaptiveQuiz.refreshTelemetry();
        }

        setTimeout(() => {
          this.goToSubjects();
        }, 400);
      }
    } catch (err) {
      console.warn('Backend unavailable, running in client demo mode:', err);
      // Demo / Vercel In-Browser Authentication Handler
      const preseeded = [
        { name: 'apar saran', email: 'apar@eduverse.org', password: 'apar123', grade: 6 },
        { name: 'apar saran1721', email: 'aparsaran1721@eduverse.org', password: 'apar123', grade: 6 },
        { name: 'Aarav Sharma', email: 'aarav@eduverse.org', password: 'aarav123', grade: 6 }
      ];

      let stored = [];
      try {
        stored = JSON.parse(localStorage.getItem('eduverse_demo_students') || '[]');
      } catch (_) { stored = []; }

      const allUsers = [...preseeded, ...stored];

      if (this.authMode === 'register') {
        const fullName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : '';
        if (!fullName) {
          this.showAuthNotice('Please enter your full name to register.', 'error');
          return;
        }

        const exists = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase() || u.name.toLowerCase() === fullName.toLowerCase());
        if (exists) {
          this.showAuthNotice('An account with this email or name already exists. Please sign in.', 'error');
          return;
        }

        const newUser = { name: fullName, email: email, password: password, grade: classGrade };
        stored.push(newUser);
        localStorage.setItem('eduverse_demo_students', JSON.stringify(stored));

        this.showAuthNotice('Account created! Welcome, ' + fullName + '.', 'success');
        this.studentName = fullName;
        this.studentEmail = email;
        this.activeClass = classGrade;

        sessionStorage.setItem('eduverse_auth', 'true');
        sessionStorage.setItem('eduverse_student', this.studentName);
        sessionStorage.setItem('eduverse_email', this.studentEmail);
        sessionStorage.setItem('eduverse_class', String(this.activeClass));

        this.updateUserProfile();
        if (window.adaptiveQuiz) adaptiveQuiz.refreshTelemetry();
        setTimeout(() => this.goToSubjects(), 350);
      } else {
        const match = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase() || u.name.toLowerCase() === email.toLowerCase());
        if (!match) {
          this.showAuthNotice('Account ' + email + ' not found. Please verify details or click Create Account first.', 'error');
          if (passInput) {
            passInput.classList.add('input-error-shake');
            setTimeout(() => passInput.classList.remove('input-error-shake'), 600);
          }
          return;
        }

        if (match.password !== password) {
          this.showAuthNotice('Incorrect password. Please verify and try again.', 'error');
          if (passInput) {
            passInput.classList.add('input-error-shake');
            setTimeout(() => passInput.classList.remove('input-error-shake'), 600);
          }
          return;
        }

        this.showAuthNotice('Welcome back, ' + match.name + '!', 'success');
        this.studentName = match.name;
        this.studentEmail = match.email;
        this.activeClass = match.grade || classGrade;

        sessionStorage.setItem('eduverse_auth', 'true');
        sessionStorage.setItem('eduverse_student', this.studentName);
        sessionStorage.setItem('eduverse_email', this.studentEmail);
        sessionStorage.setItem('eduverse_class', String(this.activeClass));

        this.updateUserProfile();
        if (window.adaptiveQuiz) adaptiveQuiz.refreshTelemetry();
        setTimeout(() => this.goToSubjects(), 350);
      }
    } finally {
      if (btnSubmit) {
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = originalBtnText;
      }
    }
  },

  showAuthNotice(msg, type = 'error') {
    const banner = document.getElementById('authNoticeBanner');
    if (!banner) return;
    banner.textContent = msg;
    banner.className = `auth-notice-banner ${type}`;
    banner.classList.remove('hidden');
  },

  updateUserProfile() {
    const sidebarName = document.getElementById('sidebarUserName');
    if (sidebarName) sidebarName.textContent = `${this.studentName} !`;

    const navUser = document.getElementById('userNameDisplay');
    if (navUser) navUser.textContent = this.studentName;

    const heroName = document.getElementById('welcomeHeroName');
    if (heroName) heroName.textContent = `${this.studentName} !`;

    const telemetryName = document.getElementById('telemetryStudentName');
    if (telemetryName) telemetryName.textContent = `Student: ${this.studentName}`;
  },

  logout() {
    sessionStorage.removeItem('eduverse_auth');
    sessionStorage.removeItem('eduverse_student');
    sessionStorage.removeItem('eduverse_email');
    sessionStorage.removeItem('eduverse_class');
    this.studentName = '';
    this.studentEmail = '';
    this.pauseAllVideos();
    this.showLogin();
  },

  pauseAllVideos() {
    for (let i = 1; i <= 6; i++) {
      const v = document.getElementById(`conceptVideoPlayer_${i}`);
      if (v && !v.paused) v.pause();
    }
  },

  // =========================================================================
  // STEP 1: CLASS LEVEL (Drawing 1: Left: Class 6 | Right: Subjects)
  // =========================================================================
  goToSubjects() {
    this.closeMobileSidebar();
    this.activeSubject = null;
    this.activeChapter = null;
    this.activeModule = null;

    document.body.classList.remove('on-login-view');
    this.hideAllScreens();
    const scr = document.getElementById('screenSubjectSelect');
    if (scr) scr.classList.remove('hidden');

    this.renderLeftSidebar();
    this.updateBreadcrumb(`Class ${this.activeClass} / Subjects`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // Switch between Class 6, 7, 8, 9, 10
  switchClass(classNum) {
    this.activeClass = classNum;
    sessionStorage.setItem('eduverse_class', String(classNum));
    this.goToSubjects();
  },

  // =========================================================================
  // STEP 2: SUBJECT LEVEL (Drawing 2: Left: Class 6 + Maths | Right: Chapters)
  // =========================================================================
  selectSubject(subjectName) {
    this.activeSubject = subjectName;
    this.activeChapter = null;
    this.activeModule = null;

    this.hideAllScreens();
    const scr = document.getElementById('screenChapterSelect');
    if (scr) scr.classList.remove('hidden');

    const titleEl = document.getElementById('chapterSelectHeaderTitle');
    if (titleEl) {
      titleEl.textContent = `Class ${this.activeClass} • ${subjectName === 'Maths' ? 'Mathematics' : subjectName}`;
    }

    const container = document.getElementById('chapterSelectContainer');
    if (container) {
      if (this.activeClass === 6 && subjectName === 'Maths') {
        // ONLY REAL CHAPTER (Area & Perimeter) - All fake chapters removed!
        container.innerHTML = `
          <div class="card-chapter-primary" onclick="app.openChapter('Chapter 6: Perimeter and Area')">
            <div class="ch-badge-row">
              <span class="ch-badge-live">⚡ NCERT Chapter 6</span>
              <span class="ch-badge-status">Interactive Laboratory Ready</span>
            </div>
            <h2 class="ch-primary-title">Chapter 6: Perimeter and Area</h2>
            <p class="ch-primary-desc">Ganita Prakash (NCERT Class 6). Visual discovery of boundary fencing vs inner surface tile covering for Rectangles, Squares, and Triangles.</p>
            <div class="ch-primary-footer">
              <span class="ch-modules-count">3 Modules: Concept 1 Video • Animation • Quizzes</span>
              <span class="btn-open-ch">Open Chapter &rarr;</span>
            </div>
          </div>
        `;
      } else if (this.activeClass !== 6) {
        container.innerHTML = `
          <div class="card-chapter-empty">
            <div class="empty-icon">📚</div>
            <h3>Class ${this.activeClass} Curriculum in Preparation</h3>
            <p>Class ${this.activeClass} interactive modules will be added soon. Class 6 Ganita Prakash is fully live!</p>
            <button class="btn-back-inline" onclick="app.switchClass(6)">&larr; Switch to Live Class 6 Lab</button>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div class="card-chapter-empty">
            <div class="empty-icon">🔬</div>
            <h3>Science Modules Coming Soon</h3>
            <p>Class 6 Science (Curiosity) interactive chapters are currently in preparation.</p>
            <button class="btn-back-inline" onclick="app.selectSubject('Maths')">&larr; Switch to Mathematics</button>
          </div>
        `;
      }
    }

    this.renderLeftSidebar();
    this.updateBreadcrumb(`Class ${this.activeClass} / ${subjectName}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // =========================================================================
  // STEP 3: CHAPTER LEVEL (Drawing 3: Left: Class 6 + Maths + Ch 6 | Right: 3 Options)
  // =========================================================================
  openChapter(chName) {
    this.closeMobileSidebar();
    this.activeChapter = chName;
    this.activeModule = 'modules';

    this.hideAllScreens();
    const scr = document.getElementById('screenChapterModules');
    if (scr) scr.classList.remove('hidden');

    this.renderLeftSidebar();
    this.updateBreadcrumb(`Class ${this.activeClass} / ${this.activeSubject || 'Mathematics'} / Perimeter & Area`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // =========================================================================
  // STEP 4: THE 3 MODULES (Concept Video, Animation, Quizzes)
  // =========================================================================
  openModule(moduleName) {
    this.activeModule = moduleName;
    this.closeMobileSidebar();
    this.hideAllScreens();

    if (moduleName === 'video') {
      const scr = document.getElementById('screenModuleVideo');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Concepts 1–6 Video Lessons`);
    } else if (moduleName === 'animation') {
      const scr = document.getElementById('screenModuleAnimation');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Animation (Virtual Lab)`);
      setTimeout(() => {
        if (window.mathLab) {
          mathLab.adjustCanvasSize();
          mathLab.calculate();
        }
      }, 50);
    } else if (moduleName === 'quizzes') {
      const scr = document.getElementById('screenModuleQuiz');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Adaptive Quiz`);
      if (window.adaptiveQuiz) adaptiveQuiz.init();
    } else if (moduleName === 'garden') {
      if (!this.activeSubject) this.activeSubject = 'Maths';
      if (!this.activeChapter) this.activeChapter = 'Chapter 6: Perimeter and Area';
      const scr = document.getElementById('screenModuleDreamGarden');
      if (scr) scr.classList.remove('hidden');
      this.updateBreadcrumb(`Class ${this.activeClass} / Mathematics / Perimeter & Area / Dream Garden Project`);
      if (window.DreamGardenApp && !DreamGardenApp.state) {
        DreamGardenApp.init('#dreamGardenAppRoot');
      } else if (window.DreamGardenApp) {
        DreamGardenApp.updateHUD();
      }
    }

    this.renderLeftSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // =========================================================================
  // CONCEPTS 1 TO 6 INLINE ACCORDION (No Flashing, Plays INSIDE the Card)
  // =========================================================================
  toggleConceptAccordion(conceptId) {
    const targetCard = document.getElementById(`conceptCard_${conceptId}`);
    const targetBody = document.getElementById(`conceptBody_${conceptId}`);
    const targetChevron = document.getElementById(`chevronIcon_${conceptId}`);
    const targetVideo = document.getElementById(`conceptVideoPlayer_${conceptId}`);
    if (!targetCard || !targetBody) return;

    const isAlreadyOpen = !targetBody.classList.contains('hidden');

    // Close all other concept cards & pause any playing video
    for (let i = 1; i <= 6; i++) {
      const card = document.getElementById(`conceptCard_${i}`);
      const body = document.getElementById(`conceptBody_${i}`);
      const chevron = document.getElementById(`chevronIcon_${i}`);
      const video = document.getElementById(`conceptVideoPlayer_${i}`);

      if (card) card.classList.remove('expanded');
      if (body) body.classList.add('hidden');
      if (chevron) chevron.textContent = '▼';
      if (video && !video.paused) {
        video.pause();
      }
    }

    // If it was closed, expand INSIDE this card!
    if (!isAlreadyOpen) {
      targetCard.classList.add('expanded');
      targetBody.classList.remove('hidden');
      if (targetChevron) targetChevron.textContent = '▲';
      if (targetVideo && targetVideo.paused) {
        targetVideo.play().catch(() => {});
      }
    }
  },

  // Local MP4 video file loader for any of the 6 concepts
  loadLocalVideo(conceptId, event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const videoEl = document.getElementById(`conceptVideoPlayer_${conceptId}`);
    const tagEl = document.getElementById(`statusTag_${conceptId}`);
    const badgeEl = document.getElementById(`playingBadge_${conceptId}`);

    if (videoEl) {
      videoEl.src = url;
      videoEl.load();
      videoEl.play().catch(() => {});
    }
    if (tagEl) {
      tagEl.textContent = '🟢 Local Video Loaded';
      tagEl.classList.add('ready');
    }
    if (badgeEl) {
      badgeEl.textContent = `Now Playing: ${file.name}`;
    }
  },

  // =========================================================================
  // DYNAMIC LEFT SIDEBAR RENDERING (Exact match to Drawings 1, 2, 3)
  // =========================================================================
  renderLeftSidebar() {
    const container = document.getElementById('sidebarProgressiveTree');
    if (!container) return;

    let html = '';

    // Class Switcher Quick Bar (for Classes 6, 7, 8, 9, 10)
    html += `
      <div class="sidebar-class-selector-wrap">
        <div class="sidebar-group-header">CLASS SELECTOR (6 TO 10)</div>
        <div class="sidebar-pill-selector grid-classes-5">
          ${[6, 7, 8, 9, 10].map(c => `
            <button class="nav-class-pill ${this.activeClass === c ? 'active' : ''}" onclick="app.switchClass(${c})">
              <span>Cl ${c}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    // 1. CLASS LEVEL (Notebook Drawing 1)
    html += `
      <div class="sidebar-item-box active-class-box" onclick="app.goToSubjects()" title="Click to view Class ${this.activeClass} subjects">
        <div class="box-header">
          <span class="box-step-tag">GRADE</span>
          <span class="box-badge-active">Class ${this.activeClass}</span>
        </div>
        <div class="box-content-row">
          <span class="class-num-badge">${this.activeClass}</span>
          <div class="box-titles">
            <strong>Class ${this.activeClass}</strong>
            <span>CBSE • ${this.activeClass === 6 ? 'Ganita Prakash' : 'NCERT'}</span>
          </div>
        </div>
      </div>
    `;

    // 2. SUBJECT LEVEL (Notebook Drawing 2)
    if (this.activeSubject) {
      html += `
        <div class="sidebar-item-box active-subject-box" onclick="app.selectSubject('${this.activeSubject}')" title="Click to view chapters">
          <div class="box-header">
            <span class="box-step-tag">SUBJECT</span>
            <span class="box-link">Selected</span>
          </div>
          <div class="box-content-row">
            <span class="subject-icon-badge">${this.activeSubject === 'Maths' ? '📐' : '🔬'}</span>
            <div class="box-titles">
              <strong>${this.activeSubject === 'Maths' ? 'Mathematics' : 'Science'}</strong>
              <span>NCERT Curriculum</span>
            </div>
          </div>
        </div>
      `;
    }

    // 3. CHAPTER LEVEL (Notebook Drawing 3)
    if (this.activeChapter) {
      html += `
        <div class="sidebar-item-box active-chapter-box" onclick="app.openChapter('${this.activeChapter}')" title="Click to view 4 modules">
          <div class="box-header">
            <span class="box-step-tag">CHAPTER</span>
            <span class="box-link">4 Modules</span>
          </div>
          <div class="box-content-row">
            <span class="chapter-num-badge">1.</span>
            <div class="box-titles">
              <strong>Perimeter & Area</strong>
              <span class="ch-badge-mini">NCERT Chapter 6</span>
            </div>
          </div>
        </div>
      `;

      // 4. THE 3 MODULES SUBMENU (Concept Video, Animation, Quizzes)
      html += `
        <div class="sidebar-modules-menu">
          <div class="menu-label">CHAPTER MODULES</div>
          <button class="side-module-btn ${this.activeModule === 'video' ? 'active' : ''}" onclick="app.openModule('video')">
            <span class="mod-num">1</span>
            <span class="icon">▶️</span>
            <span>Concept 1 Video</span>
          </button>
          <button class="side-module-btn ${this.activeModule === 'animation' ? 'active' : ''}" onclick="app.openModule('animation')">
            <span class="mod-num">2</span>
            <span class="icon">🔬</span>
            <span>Animation (Lab)</span>
            <span class="active-pulse-mini"></span>
          </button>
          <button class="side-module-btn ${this.activeModule === 'quizzes' ? 'active' : ''}" onclick="app.openModule('quizzes')">
            <span class="mod-num">3</span>
            <span class="icon">📝</span>
            <span>Quizzes</span>
          </button>
          <button class="side-module-btn ${this.activeModule === 'garden' ? 'active' : ''}" onclick="app.openModule('garden')">
            <span class="mod-num">4</span>
            <span class="icon">🏡</span>
            <span>Dream Garden Game</span>
          </button>
        </div>
      `;
    }

    container.innerHTML = html;

    // Update student name in sidebar profile
    this.updateUserProfile();
  },

  hideAllScreens() {
    const screens = [
      'screenLogin',
      'screenSubjectSelect',
      'screenChapterSelect',
      'screenChapterModules',
      'screenModuleVideo',
      'screenModuleAnimation',
      'screenModuleQuiz',
      'screenModuleDreamGarden'
    ];
    screens.forEach(s => {
      const el = document.getElementById(s);
      if (el) el.classList.add('hidden');
    });

    // Pause all concept videos if leaving video module
    if (this.activeModule !== 'video') {
      this.pauseAllVideos();
    }
  },

  updateBreadcrumb(txt) {
    const b = document.getElementById('breadcrumbNav');
    if (b) b.textContent = txt;
  },

  toggleTheme() {
    const isLight = document.body.classList.toggle('light-theme');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');
    if (isLight) {
      if (themeIcon) themeIcon.textContent = '🌙';
      if (themeText) themeText.textContent = 'Dark';
      localStorage.setItem('eduverse_theme', 'light');
    } else {
      if (themeIcon) themeIcon.textContent = '☀️';
      if (themeText) themeText.textContent = 'Light';
      localStorage.setItem('eduverse_theme', 'dark');
    }
    if (window.mathLab && mathLab.drawCanvas) {
      mathLab.drawCanvas(mathLab.animProgress || 1);
    }
  },

  applySavedTheme() {
    const saved = localStorage.getItem('eduverse_theme');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');
    if (saved === 'light') {
      document.body.classList.add('light-theme');
      if (themeIcon) themeIcon.textContent = '🌙';
      if (themeText) themeText.textContent = 'Dark';
    } else {
      document.body.classList.remove('light-theme');
      if (themeIcon) themeIcon.textContent = '☀️';
      if (themeText) themeText.textContent = 'Light';
    }
  },

  closeMobileSidebar() {
    const s = document.getElementById('appSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (s && s.classList.contains('mobile-open')) {
      s.classList.remove('mobile-open');
      if (backdrop) backdrop.classList.remove('active');
    }
  },

  toggleSidebar() {
    const s = document.getElementById('appSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (s) {
      const isOpen = s.classList.toggle('mobile-open');
      if (backdrop) {
        if (isOpen) backdrop.classList.add('active');
        else backdrop.classList.remove('active');
      }
    }
  }
};

window.app = app;

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => { app.init(); });
} else {
  app.init();
}
