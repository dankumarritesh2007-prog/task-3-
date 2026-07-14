# Lumen — Interactive Quiz & Live Weather

A single-page, premium web experience built for **ApexPlanet Software Pvt. Ltd. — Web Development Internship, Task 3**. Lumen combines a fully responsive layout, a five-question interactive quiz, and a real-time weather lookup into one clean, glassmorphic interface — built with nothing but semantic HTML, modern CSS, and vanilla JavaScript.

---

## 📌 Project Description

Lumen was designed to meet all three core requirements of Task 3 in a single cohesive product rather than three disconnected demos:

1. **Responsive design** using CSS Grid, Flexbox, and media queries across desktop, tablet, and mobile breakpoints.
2. **An interactive JavaScript quiz** with scoring, instant feedback, and a restart flow.
3. **Live data from a public API** — real-time weather for any city on Earth via [wttr.in](https://wttr.in), which requires no API key.

The visual language borrows from modern product sites (Apple / Linear / Vercel): a light, airy glass surface, soft ambient gradient blobs, restrained motion, and a single consistent type family (Poppins).

---

## ✨ Features

### Core
- Responsive sticky navbar with animated mobile hamburger menu
- Hero section with a rotating typing effect and ambient gradient background
- Feature card grid (CSS Grid + Flexbox) that reflows from 4 → 2 → 1 columns
- Fully responsive across **desktop, tablet, and mobile** via media queries at `1024px`, `768px`, and `480px`

### Interactive Quiz
- 5 hand-written questions on web fundamentals
- One correct answer per question, enforced in the data model
- Live score counter updated after every answer
- Correct answer highlighted green, incorrect selection highlighted red
- All option buttons disable immediately after a selection is made
- Animated progress bar and "Next Question" flow
- Final score screen with a dynamic message based on performance
- One-click "Restart Quiz" that resets state cleanly

### Live Weather
- Search any city worldwide, no sign-up or API key required
- Pulls current temperature, "feels like" temperature, humidity, wind speed, visibility, and a text description
- Animated loading spinner while the request is in flight
- Graceful error state for misspelled or unknown cities
- Pre-loads a default city on first visit so the section never looks empty

### Bonus / Polish
- Animated gradient "aurora" blobs in the hero
- Scroll-reveal animations powered by `IntersectionObserver`
- Smooth scrolling navigation
- Floating "Back to Top" button that appears after scrolling
- Toast notifications for weather search success/failure
- Hover micro-interactions on every card, button, and stat chip
- Respects `prefers-reduced-motion` for accessibility

---

## 🛠️ Technologies Used

| Layer      | Technology                              |
|------------|------------------------------------------|
| Markup     | Semantic HTML5                           |
| Styling    | Vanilla CSS3 (Grid, Flexbox, custom properties, media queries) |
| Behavior   | Vanilla JavaScript (ES6+, `fetch`, `IntersectionObserver`) |
| Font       | Google Fonts — Poppins                   |
| Data       | [wttr.in](https://wttr.in) public weather API (JSON, key-less) |

No frameworks, no build tools, no dependencies. Open the HTML file and it runs.

---

## 🚀 How to Run

1. Download or clone this folder (`Task-3/`).
2. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).
   - Or, for the best experience with the weather API (some browsers restrict `fetch` on the `file://` protocol), serve it locally:
     ```bash
     # Using Python
     python -m http.server 5500

     # Using Node (http-server)
     npx http-server -p 5500
     ```
     Then visit `http://localhost:5500` in your browser.
3. No build step, no installs, no API keys required.

---

## 🗂️ File Structure

```
Task-3/
├── index.html      # Markup for all sections (navbar, hero, quiz, weather, footer)
├── style.css       # All styling, tokens, animations, and media queries
├── script.js       # Navbar, typing effect, scroll reveal, quiz logic, weather fetch
├── images/         # Reserved for any static image assets
└── README.md       # This file
```

---

## 📸 Screenshots

> Add screenshots of the live site here before publishing to GitHub.

| Section | Preview |
|---------|---------|
| Hero    | `images/screenshot-hero.png` |
| Quiz    | `images/screenshot-quiz.png` |
| Weather | `images/screenshot-weather.png` |
| Mobile  | `images/screenshot-mobile.png` |

---

## 🔭 Future Improvements

- Add a dark-mode toggle alongside the current light theme
- Expand the quiz bank and randomize question order per attempt
- Add a 5-day weather forecast view using wttr.in's extended data
- Persist quiz high scores and last-searched city with `localStorage`
- Add unit tests for the quiz scoring logic
- Support geolocation-based "weather near me" on first load

---

## 👤 Author

Built by **Ritesh Kumar Dan** as part of the ApexPlanet Software Pvt. Ltd. Web Development Internship (Task 3).
