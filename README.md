# Developer Portfolio — Minimalist Editorial Edition

A responsive, high-performance developer portfolio webpage built using pure, clean, standard **HTML5**, **CSS3**, and modern **vanilla JavaScript** (zero external build tools or heavy CSS frameworks required).

Based in **Banjarmasin, Indonesia** with active local WITA (UTC+08:00) real-time clock.

---

## 📐 Design Philosophy & Aesthetic

- **Design System**: Terminal Editorial
- **Atmosphere**: Deep, contemplative, intellectual void with high functional contrast.
- **Graphic Identity**: Crisp 1-pixel architectural hairline borders (`#26262B`), disciplined layout grids, and calibrated negative space with **zero drop shadows**.
- **Accents**: Surgical use of acid lime (`#C6F135`) for interactive micro-cues, status pulses, and active states (strictly limited to <5% viewport area).
- **Typography Trichotomy**:
  - **Headlines & Display**: `Space Grotesk` (sharp, authoritative modernist editorial tone).
  - **Body & Paragraphs**: `Inter` (neutral, high legibility across long-form reading).
  - **Metadata, Tags & Terminal Output**: `JetBrains Mono` (precise monospaced metrics).

---

## 📁 Project Directory Structure

```
editorial-developer-portfolio/
├── index.html              # Clean semantic HTML5 structure with accessibility attributes
├── css/
│   └── style.css           # Pure modular CSS3 with CSS variables & responsive queries
├── js/
│   └── main.js             # Vanilla JS: live WITA clock, IntersectionObserver reveals, drawer
├── assets/
│   ├── favicon.svg         # SVG vector terminal glyph icon
│   ├── cv.pdf              # Curriculum Vitae PDF file (ready for download)
│   ├── project-storefront.svg # Project 01 interface preview
│   ├── project-dashboard.svg  # Project 02 interface preview
│   └── project-editorial.svg  # Project 03 interface preview
└── README.md               # Project documentation and specifications
```

---

## ✨ Features & Refinements

1. **3-Column Horizontal Projects Grid**:
   - Desktop displays 3 projects per row (`grid-template-columns: repeat(3, 1fr)`). Additional projects wrap naturally.
   - Consistent card height, 16:10 image ratio preview, title, description, minimalist tech badges, and pinned bottom action buttons (Live Demo & Source Code).
   - Fully responsive: 2 columns on tablet, 1 column on mobile.
2. **Download CV (PDF) on Contact**:
   - Integrated Download CV action button in the Contact section with download icon.
   - Triggers direct download of `assets/cv.pdf` (`download="CV-Developer-Banjarmasin.pdf"`). Easily replaceable with your actual resume.
3. **Smooth Lateral Slide-in Text Animations**:
   - Applied selectively to the 2 most suitable sections:
     - **About Section**: Left index column slides in from the left (`reveal-slide-left`), while prose and facts slide in from the right (`reveal-slide-right`).
     - **Contact Section**: Lead headline and actions slide in from the left, while contact channel cards slide in from the right.
   - Respects `prefers-reduced-motion: reduce`.
4. **Focused Skills Presentation**:
   - Strictly organized into:
     - **Programming Languages**: HTML, CSS, JavaScript, Python, PHP.
     - **Framework**: Laravel (Frontend Architecture & Blade Components).
   - Zero subjective progress bars or unmeasurable percentage dials.
5. **Real-time Live Clock (Banjarmasin / WITA)**:
   - Formatted in `Asia/Makassar` (WITA / UTC+08:00) with 1-second interval refresh.
6. **One-Click Clipboard Copy with Toast Feedback**:
   - Direct click-to-copy on email (`your.email@example.com`) with animated notification toast.

---

## 🚀 How to Run & Preview

Open `index.html` directly in any modern web browser:

```powershell
Start-Process "C:\Users\ASUS\.gemini\antigravity\scratch\editorial-developer-portfolio\index.html"
```

Or serve with any static web server (e.g. Python):

```powershell
cd "C:\Users\ASUS\.gemini\antigravity\scratch\editorial-developer-portfolio"
python -m http.server 3000
```
Then visit `http://localhost:3000`.
