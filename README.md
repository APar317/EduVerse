# EduVerse: Commercial-Grade NCERT STEM Gamified Web Platform
**Engineered as a $10k Production-Ready Product for Web & Google Play Store (Android)**

---

## 🌟 Executive Overview
EduVerse converts standard NCERT textbook pedagogy (Classes 6 to 10) into an active, game-first educational ecosystem designed to replace passive reel/shorts doomscrolling.

This frontend implements:
1. **Class Navigation (Classes 6 to 10)**
2. **Subject Selection (Maths & Science)**
3. **Chapter Navigation & Hub (Pilot: Class 6 Maths Chapter 1: Area & Perimeter)**
4. **The 3 Core Pedagogical Pillars:**
   - **🎬 Part 1: Concept Video:** 35-second animated micro-lesson canvas with formula summaries.
   - **🔬 Part 2: Tactile Simulation:** "Farm Fencing & Tiling Explorer" with real-time perimeter ($P = 2(L+B)$), area ($A = L \times B$), costs, and draggable handles.
   - **⚡ Part 3: Adaptive Post-Test (DDA Engine):**
     - Active 20-second circular countdown timer per question.
     - Fast solvers ($< 10\text{s}$) trigger combo multipliers and level up (Easy $\to$ Medium $\to$ Hard).
     - Wrong or slow answers trigger remedial foundation questions of the same concept type with step-by-step explanations.
5. **Personalized Parent Guardian Portal:**
   - Child's response latency tracking.
   - Concept Mastery Heatmap (Mastered, In Progress, Needs Attention).
   - Actionable AI Diagnostics.

---

## 🚀 How to Run the Website Immediately

### Method 1: 1-Click Launch
Double-click `run_website.bat` in `D:\EduVerse_Web\`.

### Method 2: Direct File Open
Open `D:\EduVerse_Web\index.html` in any web browser (Google Chrome, Microsoft Edge, Brave, etc.).

---

## 📱 How to Convert this Website to an Android APK for Play Store?
This codebase is structured with **Single Page Architecture (SPA)** and responsive CSS, making it 100% compatible with **Capacitor.js** or **PWA**:

```bash
# In the project directory:
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init EduVerse com.eduverse.app --web-dir .
npx cap add android
npx cap open android
# Click 'Build APK' in Android Studio!
```

---

## 📁 Architecture Directory
```
D:\EduVerse_Web\
├── index.html          # Main Single-Page Application (SPA)
├── styles.css          # $10k Obsidian Classic Dark Theme Design System
├── app.js              # State Machine, Class/Subject/Chapter Router
├── concept_video.js    # Part 1: 35-Second Animated Micro-Video Engine
├── simulation.js       # Part 2: Tactile Farm Fencing & Tiling Simulation
├── adaptive_quiz.js    # Part 3: Adaptive 20s Post-Test (DDA Engine)
├── parent_portal.js    # View 5: Parent Telemetry & Cognitive Diagnostics
├── run_website.bat     # 1-Click Browser Launcher
└── README.md           # Product & Technical Documentation
```
