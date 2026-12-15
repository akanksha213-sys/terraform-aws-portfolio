document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Responsive Mobile Navigation
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Hero Terminal Typing Animation
  const typingEl = document.getElementById('typingText');
  const commands = [
    'terraform apply -auto-approve',
    'aws s3 sync ./dist s3://portfolio-bucket',
    'aws cloudfront create-invalidation --paths "/*"'
  ];
  let cmdIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!typingEl) return;
    const current = commands[cmdIndex];

    if (isDeleting) {
      typingEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charIndex === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      cmdIndex = (cmdIndex + 1) % commands.length;
      delay = 400;
    }

    setTimeout(typeLoop, delay);
  }

  typeLoop();

  // 4. Expandable Project Details
  document.querySelectorAll('.btn-expand').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      const details = card.querySelector('.project-details');
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      btn.setAttribute('aria-expanded', String(!isExpanded));
      btn.querySelector('span').textContent = isExpanded ? 'View Details' : 'Hide Details';
      details.hidden = isExpanded;
    });
  });

  // 5. Interactive AWS Architecture Diagrams
  const archTabs = document.querySelectorAll('.arch-tab');
  const archDiagrams = document.querySelectorAll('.arch-diagram');
  const inspectorTitle = document.getElementById('inspectorTitle');
  const inspectorDetail = document.getElementById('inspectorDetail');

  function updateInspector(node) {
    if (!node || !inspectorTitle || !inspectorDetail) return;
    inspectorTitle.textContent = node.dataset.title || '';
    inspectorDetail.textContent = node.dataset.detail || '';
  }

  archTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = `arch-${tab.dataset.arch}`;

      archTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      archDiagrams.forEach((diag) => {
        const isTarget = diag.id === targetId;
        diag.classList.toggle('active', isTarget);
        if (isTarget) {
          const activeNode = diag.querySelector('.arch-node.active') || diag.querySelector('.arch-node');
          updateInspector(activeNode);
        }
      });
    });
  });

  document.querySelectorAll('.arch-node').forEach((node) => {
    node.addEventListener('click', () => {
      const parentDiagram = node.closest('.arch-diagram');
      parentDiagram.querySelectorAll('.arch-node').forEach((n) => n.classList.remove('active'));
      node.classList.add('active');
      updateInspector(node);
    });
  });

  // 6. Scroll Reveal Animation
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
});
