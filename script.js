const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');

async function toggleMusic() {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add('is-playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicToggle.setAttribute('aria-label', 'Pause background music');
      musicLabel.textContent = 'Pause our song';
    } catch (error) {
      musicLabel.textContent = 'Tap to play music';
    }
  } else {
    music.pause();
    musicToggle.classList.remove('is-playing');
    musicToggle.setAttribute('aria-pressed', 'false');
    musicToggle.setAttribute('aria-label', 'Play background music');
    musicLabel.textContent = 'Play our song';
  }
}
musicToggle.addEventListener('click', toggleMusic);

document.getElementById('openSurprise').addEventListener('click', async () => {
  document.getElementById('surprise').scrollIntoView({ behavior: 'smooth' });
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add('is-playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicToggle.setAttribute('aria-label', 'Pause background music');
      musicLabel.textContent = 'Pause our song';
    } catch (error) {
      musicLabel.textContent = 'Tap to play music';
    }
  }
  heartBurst(window.innerWidth * 0.5, window.innerHeight * 0.55);
});

const reminders = [
  "You don't have to do everything today. Rest is productive, too.",
  "Drink a little water, get cozy, and take things one step at a time.",
  "It's okay to have a slow day. Be extra kind to yourself.",
  "A gentle reminder: you deserve the same care you give to others.",
  "Hope today feels a little lighter than yesterday. ♡"
];
let reminderIndex = 0;
document.getElementById('kindnessButton').addEventListener('click', () => {
  const message = document.getElementById('kindnessMessage');
  message.textContent = reminders[reminderIndex % reminders.length];
  reminderIndex++;
  heartBurst(eventPointX(), eventPointY());
});

const flowerNotes = {
  lily: "A lily for a fresh start and a softer, brighter day. ♡",
  rose: "A red rose, because you deserve a little extra love and kindness.",
  peony: "A peony for a day filled with gentle things and happy surprises."
};
document.querySelectorAll('[data-flower]').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('flowerMessage').textContent = flowerNotes[button.dataset.flower];
    heartBurstFrom(button);
  });
});

const chocolateNotes = {
  toblerone: "A little mountain of chocolate goodness, just for you. ⛰",
  cadbury: "One sweet reminder that little treats can make a day better."
};
document.querySelectorAll('[data-chocolate]').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('chocolateMessage').textContent = chocolateNotes[button.dataset.chocolate];
    heartBurstFrom(button);
  });
});

const catMessages = [
  "Meow. I brought you a tiny hug.",
  "The cat says: cancel your plans and get some rest.",
  "Purr-sonally, I think you're doing amazing.",
  "Tiny paws, big reminder: take care of yourself.",
  "Sending one soft head bump and a whole lot of good vibes.",
  "The kitty has officially prescribed more cozy time."
];
let catIndex = 0;
function petCat() {
  document.getElementById('catMessage').textContent = catMessages[catIndex % catMessages.length];
  catIndex++;
  const cat = document.querySelector('.cat-svg');
  cat.classList.remove('cat-bounce');
  void cat.offsetWidth;
  cat.classList.add('cat-bounce');
  heartBurstFrom(document.getElementById('catStage'));
}
document.getElementById('catButton').addEventListener('click', petCat);
document.getElementById('catStage').addEventListener('click', petCat);

const envelope = document.getElementById('envelopeButton');
const letter = document.getElementById('letterPaper');
envelope.addEventListener('click', () => {
  const isOpen = envelope.classList.toggle('open');
  envelope.setAttribute('aria-expanded', String(isOpen));
  envelope.querySelector('.envelope-hint').textContent = isOpen ? 'Your note is open' : 'Tap to open';
  letter.hidden = !isOpen;
  if (isOpen) {
    setTimeout(() => letter.scrollIntoView({ behavior: 'smooth', block: 'center' }), 250);
    heartBurstFrom(envelope);
  }
});

document.getElementById('finalButton').addEventListener('click', () => {
  document.getElementById('finalMessage').textContent = "P.S. I hope this made you smile, even just a little. Get well soon, Sophia. ♡";
  heartBurst(window.innerWidth / 2, window.innerHeight * 0.72);
});

function eventPointX() { return window.innerWidth / 2; }
function eventPointY() { return window.innerHeight * 0.55; }
function heartBurstFrom(element) {
  const rect = element.getBoundingClientRect();
  heartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
}
function heartBurst(x, y) {
  const symbols = ['♡', '✦', '♥'];
  for (let i = 0; i < 5; i++) {
    const heart = document.createElement('span');
    heart.className = 'heart-pop';
    heart.textContent = symbols[i % symbols.length];
    heart.style.left = `${x + (Math.random() - 0.5) * 90}px`;
    heart.style.top = `${y + (Math.random() - 0.5) * 25}px`;
    heart.style.animationDelay = `${i * 70}ms`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1500);
  }
}

// Small entrance reveal for sections, with a graceful fallback when unsupported.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.flower-card,.polaroid,.beauty-product').forEach(el => observer.observe(el));
}
