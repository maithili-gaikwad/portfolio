// ============================================================
// Maithili Balaji Gaikwad — Portfolio Interactions
// ============================================================

(function () {
  const html = document.documentElement;

  // 1. Theme Toggle (Light / Dark) with safe localStorage persistence
  const themeToggle = document.getElementById('themeToggle');
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('portfolio-theme');
  } catch {
    savedTheme = null;
  }
  if (savedTheme === 'dark' || savedTheme === 'light') {
    html.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
  }

  themeToggle?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      // Ignore storage errors in restricted environments
    }
  });

  // 2. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. Scroll Progress Bar & Active Section Highlight
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link[href^="#"]');

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) {
      scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }

    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        currentId = sec.id;
      }
    });

    navAnchors.forEach((a) => {
      const target = a.getAttribute('href')?.slice(1);
      a.classList.toggle('active', target === currentId);
    });
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 4. Reveal on Scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 5. Skill Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillGroups = document.querySelectorAll('.skill-group');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      skillGroups.forEach((group) => {
        const match = filter === 'all' || group.dataset.category === filter;
        group.classList.toggle('hidden', !match);
      });
    });
  });

  // 6. Project Details Modal
  const projectData = {
    payroll: {
      category: 'AI & HR Automation',
      title: 'AI-Powered Payroll System',
      description:
        'An automated, AI-assisted payroll and HR management platform designed to eliminate manual spreadsheet errors and streamline day-to-day workforce operations.',
      highlights: [
        'Dedicated modules for Employee Profiles, Leave Requests, Salary Computation, and Attendance Tracking.',
        'Integrated secure authentication to protect sensitive employee and compensation records.',
        'Built-in Document Center for centralized storage and quick access to HR records.',
        'Focused on automated HR operations and high payroll data accuracy.'
      ],
      tags: ['AI Automation', 'HR Modules', 'Authentication', 'Document Center', 'SQL']
    },
    farmers: {
      category: 'E-Commerce & AgriTech',
      title: "Digital Farmer's Market",
      description:
        'A direct-to-consumer agricultural web platform built to connect farmers directly with buyers, promoting transparent pricing, fair earnings, and sustainable farming practices.',
      highlights: [
        'Product listing catalog allowing farmers to showcase fresh produce directly to consumers.',
        'Order tracking and real-time inventory management modules.',
        'Secure payment integration and user authentication for buyers and sellers.',
        'Simplifies communication and reduces middleman dependency in agricultural trade.'
      ],
      tags: ['Full-Stack Web', 'Inventory Management', 'Secure Payments', 'User Auth', 'Database']
    },
    artofliving: {
      category: 'Web Portal & Admin Panel',
      title: 'Art of Living — Events & Admin Site',
      description:
        'An informative wellness portal and administrative dashboard highlighting yoga, meditation, and self-development programs for teenagers and adults.',
      highlights: [
        'Event information portal covering yoga, meditation, and mindfulness workshops.',
        'Admin site designed to organize and update program schedules smoothly.',
        'Created to support good health, stress reduction, and improved self-confidence.'
      ],
      tags: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'Admin Dashboard']
    },
    'ai-data': {
      category: 'AI Training Data & QA',
      title: 'NSL & RM Data Validation Workflows',
      description:
        'Practical apprenticeship work preparing high-precision labeled datasets essential for reliable AI model training and evaluation.',
      highlights: [
        'Worked on NSL (New Sign Labeler) data validation and structured processing.',
        'Assisted in RM (Read Marking) data classification and multi-step quality verification.',
        'Applied quality assurance checklists, basic risk analysis, and strong attention to detail.'
      ],
      tags: ['Data Annotation', 'NSL Validation', 'RM Classification', 'Quality Assurance', 'AI Data Prep']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  const openModal = (key) => {
    const data = projectData[key];
    if (!data || !modal) return;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    modalHighlights.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
    modalTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(btn.dataset.project);
    });
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  // 7. Copy Email & Toast Helper
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard!');
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  // 8. Static Contact Form -> Opens Pre-filled Mail Client
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const subject = document.getElementById('senderSubject').value.trim();
    const message = document.getElementById('senderMessage').value.trim();

    const mailSubject = encodeURIComponent(`[Portfolio] ${subject} — from ${name}`);
    const mailBody = encodeURIComponent(`Hi Maithili,\n\n${message}\n\nBest regards,\n${name}`);
    window.location.href = `mailto:maithiligaikwad822@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    showToast('Opening your email app...');
  });

  // 9. Footer Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
