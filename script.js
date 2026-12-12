(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const copyButtons = document.querySelectorAll('.copy-btn');
  const sendMessageBtn = document.getElementById('send-message-btn');
  const messageModal = document.getElementById('message-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const messageForm = document.getElementById('message-form');
  const sendMailtoBtn = document.getElementById('send-mailto-btn');
  const msgNameInput = document.getElementById('msg-name');
  const msgSubjectInput = document.getElementById('msg-subject');
  const msgBodyInput = document.getElementById('msg-body');
  const toast = document.getElementById('toast');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme management (defaults to warm daylight parchment)
  const savedTheme = localStorage.getItem('mridu-book-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('mridu-book-theme', next);
    });
  }

  // Mobile drawer
  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.classList.contains('open');
      setDrawerOpen(isOpen);
    });

    mobileDrawer.addEventListener('click', (event) => {
      if (event.target === mobileDrawer) {
        setDrawerOpen(false);
      }
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        setModalOpen(false);
      }
    });
  }

  // Send a message modal
  function setModalOpen(isOpen) {
    if (!messageModal) return;
    messageModal.classList.toggle('open', isOpen);
    messageModal.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen && msgSubjectInput) {
      msgSubjectInput.focus();
    }
  }

  function buildMessageParams() {
    const name = msgNameInput ? msgNameInput.value.trim() : '';
    const subject = msgSubjectInput ? msgSubjectInput.value.trim() : '';
    const bodyText = msgBodyInput ? msgBodyInput.value.trim() : '';
    const fullBody = name ? `${bodyText}\n\n— ${name}` : bodyText;
    return {
      subject: subject || 'Connecting from your portfolio',
      body: fullBody
    };
  }

  if (sendMessageBtn && messageModal) {
    sendMessageBtn.addEventListener('click', () => setModalOpen(true));
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => setModalOpen(false));
  }

  if (messageModal) {
    messageModal.addEventListener('click', (event) => {
      if (event.target === messageModal) {
        setModalOpen(false);
      }
    });
  }

  if (messageForm) {
    messageForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const { subject, body } = buildMessageParams();
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=mriduixb7454@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      setModalOpen(false);
      showToast('Opening Gmail compose...');
    });
  }

  if (sendMailtoBtn) {
    sendMailtoBtn.addEventListener('click', () => {
      const { subject, body } = buildMessageParams();
      window.location.href = `mailto:mriduixb7454@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setModalOpen(false);
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Scroll spy for active nav link
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  // Copy to clipboard + toast
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(`Copy failed — ${value}`);
      }
    });
  });
})();
