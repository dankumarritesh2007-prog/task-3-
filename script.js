/* =====================================================
   LUMEN — Task 3 Script
   Vanilla JavaScript only. No dependencies.
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTypingEffect();
  initScrollReveal();
  initBackToTop();
  initQuiz();
  initWeather();
  document.getElementById('year').textContent = new Date().getFullYear();
});

/* =====================================================
   TOAST NOTIFICATIONS
   ===================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3200);
}

/* =====================================================
   NAVBAR: scroll shadow + mobile toggle + active link
   ===================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  // Add/remove translucent background once user scrolls
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Hamburger toggle for mobile
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu + set active link on click
  links.forEach((link) => {
    link.addEventListener('click', () => {
      links.forEach((l) => l.classList.remove('active-link'));
      link.classList.add('active-link');
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

/* =====================================================
   HERO TYPING EFFECT
   ===================================================== */
function initTypingEffect() {
  const target = document.getElementById('typedText');
  const words = ['Get real answers.', 'Live weather too.', 'All in one page.'];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const currentWord = words[wordIndex];

    if (!deleting) {
      charIndex++;
      target.textContent = currentWord.slice(0, charIndex);
      if (charIndex === currentWord.length) {
        deleting = true;
        setTimeout(tick, 1400); // pause at full word
        return;
      }
    } else {
      charIndex--;
      target.textContent = currentWord.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(tick, deleting ? 40 : 70);
  }

  tick();
}

/* =====================================================
   SCROLL REVEAL (IntersectionObserver)
   ===================================================== */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* =====================================================
   BACK TO TOP BUTTON
   ===================================================== */
function initBackToTop() {
  const btn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =====================================================
   QUIZ LOGIC
   ===================================================== */
function initQuiz() {
  const questions = [
    {
      question: 'Which HTML tag is used to link an external CSS file?',
      options: ['<style>', '<link>', '<script>', '<css>'],
      answer: 1,
    },
    {
      question: 'Which CSS property is used to create a flexible box layout?',
      options: ['display: block', 'display: flex', 'display: grid-row', 'position: flex'],
      answer: 1,
    },
    {
      question: 'In JavaScript, which method converts a JSON string into an object?',
      options: ['JSON.stringify()', 'JSON.toObject()', 'JSON.parse()', 'Object.fromJSON()'],
      answer: 2,
    },
    {
      question: 'Which CSS at-rule allows responsive design based on screen size?',
      options: ['@font-face', '@media', '@keyframes', '@supports'],
      answer: 1,
    },
    {
      question: 'Which fetch() method call correctly retrieves data with the default request type?',
      options: [
        'fetch(url).then(res => res.json())',
        'fetch.get(url)',
        'axios.fetch(url)',
        'request(url).json()',
      ],
      answer: 0,
    },
  ];

  const startPanel = document.getElementById('quizStart');
  const activePanel = document.getElementById('quizActive');
  const resultPanel = document.getElementById('quizResult');

  const startBtn = document.getElementById('startQuizBtn');
  const restartBtn = document.getElementById('restartQuizBtn');
  const nextBtn = document.getElementById('nextBtn');

  const questionText = document.getElementById('questionText');
  const optionsWrap = document.getElementById('quizOptions');
  const qCurrentEl = document.getElementById('qCurrent');
  const qTotalEl = document.getElementById('qTotal');
  const qScoreEl = document.getElementById('qScore');
  const progressFill = document.getElementById('progressFill');

  const finalScoreEl = document.getElementById('finalScore');
  const finalTotalEl = document.getElementById('finalTotal');
  const resultMessageEl = document.getElementById('resultMessage');
  const resultIconEl = document.getElementById('resultIcon');

  let currentIndex = 0;
  let score = 0;
  let answered = false;

  qTotalEl.textContent = questions.length;
  finalTotalEl.textContent = questions.length;

  function showPanel(panel) {
    [startPanel, activePanel, resultPanel].forEach((p) => p.classList.add('hidden'));
    panel.classList.remove('hidden');
  }

  function renderQuestion() {
    answered = false;
    nextBtn.classList.add('hidden');

    const q = questions[currentIndex];
    qCurrentEl.textContent = currentIndex + 1;
    qScoreEl.textContent = score;
    progressFill.style.width = `${((currentIndex) / questions.length) * 100 + (100 / questions.length)}%`;

    questionText.textContent = q.question;
    optionsWrap.innerHTML = '';

    q.options.forEach((optionText, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = optionText;
      btn.addEventListener('click', () => selectAnswer(i, btn));
      optionsWrap.appendChild(btn);
    });
  }

  function selectAnswer(selectedIndex, selectedBtn) {
    if (answered) return; // prevent double answering
    answered = true;

    const q = questions[currentIndex];
    const allOptionButtons = optionsWrap.querySelectorAll('.quiz-option');

    allOptionButtons.forEach((btn, i) => {
      btn.disabled = true; // disable all buttons after selection
      if (i === q.answer) {
        btn.classList.add('correct');
      } else if (i === selectedIndex) {
        btn.classList.add('wrong');
      }
    });

    if (selectedIndex === q.answer) {
      score++;
      qScoreEl.textContent = score;
    }

    nextBtn.classList.remove('hidden');
    nextBtn.textContent = currentIndex === questions.length - 1 ? 'See Results' : 'Next Question';
  }

  function nextQuestion() {
    currentIndex++;
    if (currentIndex < questions.length) {
      renderQuestion();
    } else {
      showResults();
    }
  }

  function showResults() {
    showPanel(resultPanel);
    finalScoreEl.textContent = score;

    const ratio = score / questions.length;
    if (ratio === 1) {
      resultIconEl.textContent = '🏆';
      resultMessageEl.textContent = 'Perfect score! You know your web fundamentals cold.';
    } else if (ratio >= 0.6) {
      resultMessageEl.textContent = 'Solid work — a little more practice and you\'ll ace it.';
      resultIconEl.textContent = '🎯';
    } else {
      resultIconEl.textContent = '📘';
      resultMessageEl.textContent = 'Good attempt — review the basics and try again.';
    }
  }

  function startQuiz() {
    currentIndex = 0;
    score = 0;
    showPanel(activePanel);
    renderQuestion();
  }

  startBtn.addEventListener('click', startQuiz);
  restartBtn.addEventListener('click', startQuiz);
  nextBtn.addEventListener('click', nextQuestion);
}

/* =====================================================
   WEATHER: wttr.in (no API key required)
   ===================================================== */
function initWeather() {
  const form = document.getElementById('weatherForm');
  const input = document.getElementById('cityInput');
  const searchBtn = document.getElementById('searchBtn');

  const loadingEl = document.getElementById('weatherLoading');
  const errorEl = document.getElementById('weatherError');
  const errorTextEl = document.getElementById('weatherErrorText');
  const resultEl = document.getElementById('weatherResult');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = input.value.trim();
    if (!city) return;
    fetchWeather(city);
  });

  async function fetchWeather(city) {
    // Reset UI state
    resultEl.classList.add('hidden');
    errorEl.classList.add('hidden');
    loadingEl.classList.remove('hidden');
    searchBtn.disabled = true;

    try {
      const response = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      renderWeather(data, city);
      showToast(`Weather updated for ${city}`, 'success');
    } catch (err) {
      loadingEl.classList.add('hidden');
      errorEl.classList.remove('hidden');
      errorTextEl.textContent = 'Could not find that city. Check the spelling and try again.';
      showToast('Weather lookup failed', 'error');
    } finally {
      searchBtn.disabled = false;
    }
  }

  function renderWeather(data, cityQuery) {
    loadingEl.classList.add('hidden');

    const current = data.current_condition && data.current_condition[0];
    const areaInfo = data.nearest_area && data.nearest_area[0];

    if (!current) {
      errorEl.classList.remove('hidden');
      errorTextEl.textContent = 'Unexpected response from the weather service. Try another city.';
      return;
    }

    const displayName = areaInfo
      ? `${areaInfo.areaName[0].value}, ${areaInfo.country[0].value}`
      : cityQuery;

    document.getElementById('cityName').textContent = displayName;
    document.getElementById('weatherDesc').textContent = current.weatherDesc[0].value;
    document.getElementById('weatherTemp').textContent = `${current.temp_C}°C`;
    document.getElementById('feelsLike').textContent = `${current.FeelsLikeC}°C`;
    document.getElementById('humidity').textContent = `${current.humidity}%`;
    document.getElementById('windSpeed').textContent = `${current.windspeedKmph} km/h`;
    document.getElementById('visibility').textContent = `${current.visibility} km`;

    resultEl.classList.remove('hidden');
  }

  // Pre-load a default city on first visit for an immediate "wow" moment
  fetchWeather('Patna');
}
