// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Intersection Observer for scroll-triggered animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, observerOptions);

// Observe all elements with animate-on-scroll class
document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});

// Parallax effect for hero background
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Loading animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Add loading class to body initially
document.body.classList.add('loading');

// Remove loading class after a short delay
setTimeout(() => {
  document.body.classList.remove('loading');
  document.body.classList.add('loaded');
}, 500);

// Particle animation for hero section
function createParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 10 + 's';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    hero.appendChild(particle);
  }
}

createParticles();

// Add particle styles dynamically
const particleStyles = `
  .particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    pointer-events: none;
    animation: float 10s infinite linear;
  }

  @keyframes float {
    0% {
      transform: translateY(100vh) rotate(0deg);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translateY(-100vh) rotate(360deg);
      opacity: 0;
    }
  }

  .loading {
    opacity: 0;
  }

  .loaded {
    animation: fadeInBody 0.5s ease-out;
  }

  @keyframes fadeInBody {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = particleStyles;
document.head.appendChild(styleSheet);

// Contact form submission (placeholder)
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
  });
}

// Add hover effects to feature cards
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.05) rotate(2deg)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1) rotate(0deg)';
  });
});

// Typing effect for hero text (optional enhancement)
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = '';
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// Apply typing effect to hero title
const heroTitle = document.querySelector('.hero h1');
if (heroTitle) {
  const originalText = heroTitle.textContent;
  heroTitle.textContent = '';
  setTimeout(() => {
    typeWriter(heroTitle, originalText, 150);
  }, 500);
}

// Solubility Calculator Logic
function calculateSolubility(solute, temperature) {
  let S;
  switch (solute) {
    case 'NaCl':
      S = 35.65 + 0.0354 * temperature;
      break;
    case 'KCl':
      S = 28.13 + 0.2827 * temperature;
      break;
    case 'LiCl':
      S = 69.0 + 0.59 * temperature;
      break;
    default:
      return null;
  }
  return S;
}

// Calculator logic with real-time updates
function updateCalculation() {
  const solute = document.getElementById('solute').value;
  const temperature = parseFloat(document.getElementById('temperature').value);
  const currentAmount = parseFloat(document.getElementById('current-amount').value);
  const resultDiv = document.getElementById('result');

  if (!solute || isNaN(temperature) || isNaN(currentAmount)) {
    resultDiv.innerHTML = '<p style="color: #666;">Fill in all fields to see results.</p>';
    return;
  }

  const saturationSolubility = calculateSolubility(solute, temperature);
  if (saturationSolubility === null) {
    resultDiv.innerHTML = '<p style="color: red;">Invalid solute selected.</p>';
    return;
  }

  const additionalNeeded = saturationSolubility - currentAmount;
  let message;
  if (additionalNeeded > 0) {
    message = `Saturation solubility at ${temperature}°C is ${saturationSolubility.toFixed(2)} g per 100g water. You need to add ${additionalNeeded.toFixed(2)} g more solute to reach saturation.`;
  } else if (additionalNeeded === 0) {
    message = `The solution is already saturated at ${temperature}°C.`;
  } else {
    message = `The solution is supersaturated at ${temperature}°C. Saturation solubility is ${saturationSolubility.toFixed(2)} g per 100g water.`;
  }

  resultDiv.innerHTML = `<p>${message}</p>`;
}

const calculatorForm = document.getElementById('calculator-form');
if (calculatorForm) {
  calculatorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    updateCalculation();
  });

  // Real-time updates
  const soluteSelect = document.getElementById('solute');
  const temperatureInput = document.getElementById('temperature');
  const temperatureSlider = document.getElementById('temperature-slider');
  const currentAmountInput = document.getElementById('current-amount');

  if (temperatureSlider && temperatureInput) {
    temperatureSlider.addEventListener('input', () => {
      temperatureInput.value = temperatureSlider.value;
      updateCalculation();
    });
    temperatureInput.addEventListener('input', () => {
      temperatureSlider.value = temperatureInput.value;
      updateCalculation();
    });
  }

  soluteSelect.addEventListener('change', updateCalculation);
  currentAmountInput.addEventListener('input', updateCalculation);
}

// Solubility Quiz Logic
const quizQuestions = [
  {
    question: "What is solubility?",
    answers: [
      { text: "The ability of a substance to dissolve in a solvent", correct: true },
      { text: "The temperature at which a substance melts", correct: false },
      { text: "The pressure exerted by a gas", correct: false },
      { text: "The speed of light in a vacuum", correct: false }
    ]
  },
  {
    question: "Which factor does NOT affect solubility?",
    answers: [
      { text: "Temperature", correct: false },
      { text: "Pressure", correct: false },
      { text: "Stirring speed", correct: true },
      { text: "Nature of solute and solvent", correct: false }
    ]
  },
  {
    question: "What happens to the solubility of most solids in water as temperature increases?",
    answers: [
      { text: "It decreases", correct: false },
      { text: "It stays the same", correct: false },
      { text: "It increases", correct: true },
      { text: "It becomes zero", correct: false }
    ]
  },
  {
    question: "A saturated solution is one that:",
    answers: [
      { text: "Contains more solute than it can normally hold", correct: false },
      { text: "Contains less solute than it can normally hold", correct: false },
      { text: "Contains the maximum amount of solute it can hold at a given temperature", correct: true },
      { text: "Has no solute dissolved in it", correct: false }
    ]
  },
  {
    question: "Which of the following is an example of a supersaturated solution?",
    answers: [
      { text: "Salt water at room temperature", correct: false },
      { text: "A solution that holds more solute than normal due to cooling slowly", correct: true },
      { text: "Pure water", correct: false },
      { text: "Air at standard pressure", correct: false }
    ]
  }
];

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  document.getElementById('quiz-container').style.display = 'block';
  document.getElementById('result-container').style.display = 'none';
  showQuestion();
}

function showQuestion() {
  const questionElement = document.getElementById('question');
  const answerButtonsElement = document.getElementById('answer-buttons');
  const currentQuestion = quizQuestions[currentQuestionIndex];

  questionElement.innerText = currentQuestion.question;

  answerButtonsElement.innerHTML = '';
  currentQuestion.answers.forEach(answer => {
    const button = document.createElement('button');
    button.innerText = answer.text;
    button.classList.add('btn');
    button.addEventListener('click', () => selectAnswer(answer.correct));
    answerButtonsElement.appendChild(button);
  });
}

function selectAnswer(correct) {
  if (correct) {
    score++;
  }
  currentQuestionIndex++;
  if (currentQuestionIndex < quizQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  document.getElementById('quiz-container').style.display = 'none';
  document.getElementById('result-container').style.display = 'block';
  document.getElementById('score').innerText = `Your score: ${score} out of ${quizQuestions.length}`;
}

const nextButton = document.getElementById('next-btn');
if (nextButton) {
  nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  });
}

const restartButton = document.getElementById('restart-btn');
if (restartButton) {
  restartButton.addEventListener('click', startQuiz);
}

// Initialize quiz if on quiz page
if (document.getElementById('quiz-container')) {
  startQuiz();
}

// Dark Mode Toggle
const darkModeToggle = document.getElementById('dark-mode-toggle');
if (darkModeToggle) {
  darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
    localStorage.setItem('darkMode', isDarkMode);
  });

  // Load dark mode preference
  const savedDarkMode = localStorage.getItem('darkMode');
  if (savedDarkMode === 'true') {
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
  }
}

// Expandable Sections
document.querySelectorAll('.expand-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const section = toggle.parentElement;
    const content = section.querySelector('.expand-content');
    const icon = toggle.querySelector('.toggle-icon');

    if (content.style.display === 'block') {
      content.style.display = 'none';
      icon.textContent = '+';
    } else {
      content.style.display = 'block';
      icon.textContent = '-';
    }
  });
});

// Navigation hover animations
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('mouseenter', () => {
    link.style.transform = 'scale(1.1)';
    link.style.transition = 'transform 0.3s ease';
  });

  link.addEventListener('mouseleave', () => {
    link.style.transform = 'scale(1)';
  });
});

// Active navigation state
const currentPage = window.location.pathname.split('/').pop();
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});
