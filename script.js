const rotatingLine = document.querySelector(".type-line");
const revealTargets = document.querySelectorAll(
  ".section, .project-card, .about-card, .skill-column, .highlight-card, .edu-card, .contact-card"
);

const phrases = rotatingLine?.dataset.rotate
  ? rotatingLine.dataset.rotate.split("|")
  : [];
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

const tick = () => {
  if (!rotatingLine || phrases.length === 0) {
    return;
  }

  const current = phrases[phraseIndex];
  const nextText = deleting
    ? current.slice(0, charIndex - 1)
    : current.slice(0, charIndex + 1);

  rotatingLine.textContent = nextText;

  if (!deleting && nextText === current) {
    deleting = true;
    setTimeout(tick, 1200);
    return;
  }

  if (deleting && nextText === "") {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }

  charIndex = deleting ? charIndex - 1 : charIndex + 1;
  setTimeout(tick, deleting ? 50 : 90);
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.2 }
);

revealTargets.forEach((el, index) => {
  el.classList.add("reveal");
  el.style.transitionDelay = `${index * 40}ms`;
  observer.observe(el);
});

tick();
