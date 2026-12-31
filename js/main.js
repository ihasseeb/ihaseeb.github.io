// ===== Preloader =====
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('done');
    setTimeout(() => preloader.remove(), 900);
  }, 900);
});

// ===== AOS init =====
if (window.AOS) {
  AOS.init({
    duration: 800,
    once: false,
    mirror: true,
    easing: 'ease-out-cubic',
    offset: 80
  });
}

// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Navbar scroll effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ===== Mobile menu =====
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  navLinks.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ===== Typed role text =====
const roles = [
  "Full Stack Developer",
  "AI Engineer"
];
let roleIndex = 0, charIndex = 0, deleting = false;
const typedEl = document.getElementById('typedRole');

function typeLoop() {
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1500);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

// ===== Cursor glow =====
const glow = document.getElementById('cursorGlow');
if (window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

// ===== Tilt effect on skill cards =====
document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
  });
});

// ===== Render Projects =====
const grid = document.getElementById('projectsGrid');
const modalOverlay = document.getElementById('modalOverlay');
const modalBox = document.getElementById('modalBox');

function renderProjects() {
  // cycle through directional scroll-in animations for a dynamic feel
  const directions = ["fade-left", "fade-up", "fade-right", "fade-down", "zoom-in"];

  PROJECTS.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'project-card tilt';
    card.setAttribute('data-aos', directions[i % directions.length]);
    card.setAttribute('data-aos-delay', String((i % 3) * 100));
    card.setAttribute('data-aos-duration', '800');
    card.setAttribute('data-aos-easing', 'ease-out-back');
    card.style.setProperty('--accent', p.color);

    card.innerHTML = `
      <div class="pc-rank">0${i + 1}</div>
      <div class="pc-icon">${p.icon}</div>
      <h3>${p.title}</h3>
      <p class="pc-sub">${p.subtitle}</p>
      <p class="pc-summary">${p.summary}</p>
      <div class="pc-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
      <div class="pc-actions">
        <button class="btn btn-small btn-outline pc-details">Details</button>
        <a class="btn btn-small btn-primary" href="${p.link}" target="_blank" rel="noopener">GitHub ↗</a>
      </div>
    `;

    card.querySelector('.pc-details').addEventListener('click', () => openModal(p));
    grid.appendChild(card);
  });

  // re-run tilt on newly added cards
  document.querySelectorAll('.project-card.tilt').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -6;
      const rotateY = ((x - cx) / cx) * 6;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

function openModal(p) {
  modalBox.style.setProperty('--accent', p.color);
  modalBox.innerHTML = `
    <button class="modal-close" id="modalClose">✕</button>
    <div class="modal-icon">${p.icon}</div>
    <h2>${p.title}</h2>
    <p class="modal-sub">${p.subtitle}</p>
    <div class="pc-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
    <ul class="modal-points">
      ${p.points.map(pt => `<li>${pt}</li>`).join('')}
    </ul>
    <a class="btn btn-primary" href="${p.link}" target="_blank" rel="noopener">View on GitHub ↗</a>
  `;
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').addEventListener('click', closeModal);
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

renderProjects();

// ===== Contact form =====
const form = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');
const contactStatus = document.getElementById('contactStatus');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  sendBtn.textContent = 'Sending...';
  sendBtn.disabled = true;
  contactStatus.textContent = '';

  fetch(form.action, {
    method: 'POST',
    headers: {
      Accept: 'application/json'
    },
    body: new FormData(form)
  })
    .then(async (response) => {
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send the message.');
      }

      sendBtn.textContent = 'Message Sent ✓';
      contactStatus.textContent = 'Thanks! Your message has been sent.';
      form.reset();
    })
    .catch((error) => {
      sendBtn.textContent = 'Try Again';
      contactStatus.textContent = error.message || 'Network error. Please try again.';
    })
    .finally(() => {
      sendBtn.disabled = false;
      setTimeout(() => {
        sendBtn.textContent = 'Send Message';
      }, 3000);
    });
});
