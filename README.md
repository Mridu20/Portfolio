# Mridu — Engineering Portfolio

A personal portfolio website built with a warm, book-inspired editorial aesthetic (`Cormorant Garamond`, `Plus Jakarta Sans`, and `JetBrains Mono`) using semantic HTML, CSS, and vanilla JavaScript—no build tools or external frameworks required.

## Sections

- **Hero & Quick Highlights:** Introduction, **View My Projects** / **Get in Touch** / **Download Resume** actions, profile links (`LinkedIn`, `GitHub`, `LeetCode`, `Codeforces`, `CodeChef`), and an *Ex Libris* Quick Highlights card featuring your upcoming **LinkedIn Summer 2027** internship, 2×2 highlight grid, and technical interests.
- **Academic Foundation (`#education`):** B.Tech in Computer Science and Engineering (Artificial Intelligence) at **IIIT Bhopal** (`9.44 / 10.0` CGPA) with relevant coursework.
- **Professional Experience (`#experience`):** Reverse-chronological timeline covering **Incoming Software Engineering Intern (LinkedIn)**, **LinkedIn CoachIn Mentee**, **Competitive Programming Executive (Codame, IIIT Bhopal)**, and **Event Coordinator (IEEE CS SBC, IIIT Bhopal)**.
- **Featured Projects (`#projects`):** **KAVACH AI** (flagship workbench), **CodeVoir**, and **Booksyy**, presented with descriptions, key contributions, and technology stacks.
- **Skills & Technical Toolkit (`#skills`):** Six categorized index cards covering programming languages, AI/ML & agentic systems, frameworks & development, databases & tools, libraries, and core computer science.
- **Achievements (`#achievements`):** Competitive programming ratings (`LeetCode 1907`, `CodeChef 1638`, `Codeforces 1295`, `600+` challenges solved) alongside hackathon, mentorship, and certification recognition.
- **Contact (`#contact`):** Interactive **Send a message** modal (supporting **Send via Gmail**, **Open Mail App**, and **Copy email**), one-click email/phone copy buttons with toast feedback, and social links.

## Features

- **Daylight Paper & Cozy Candlelight Modes:** Light/dark theme toggle persisted via `localStorage` (`mridu-book-theme`).
- **Interactive Compose Modal:** **Send a message** opens a compose dialog that launches a pre-filled Gmail compose tab or default `mailto:` client.
- **Responsive Navigation:** Fixed frosted-glass navigation bar with active-section scroll spy on desktop and a slide-down drawer on mobile (`Escape` and backdrop-click dismissible).
- **Zero-Dependency Static Bundle:** Works directly from local files or any static host.

## Project Structure

```text
portfolio/
├── index.html          # Semantic HTML structure and portfolio content
├── styles.css          # Theme variables, responsive layout, and typography
├── script.js           # Theme toggle, mobile drawer, scroll spy, modal, and clipboard copy
├── Mridu_Resume.pdf    # Resume PDF linked to the Download Resume button
└── README.md           # Project documentation
```

## Local Preview

Open [index.html](index.html) directly in your browser, or serve the folder locally:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8000` (or the port printed in your terminal).

## Deploying to GitHub Pages

1. Push the contents of this folder to a GitHub repository (for example, `portfolio` under `Mridu20`).
2. Open the repository **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select your `main` branch and `/ (root)` folder, and click **Save**.
4. Your live portfolio will be available at `https://mridu20.github.io/portfolio/` (or `https://mridu20.github.io/` if using a `Mridu20.github.io` repository).
