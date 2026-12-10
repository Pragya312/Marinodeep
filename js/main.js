// MarinoDeep - interactions

document.addEventListener("DOMContentLoaded", () => {
  // Sticky navigation background on scroll
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const setMenu = (open) => {
    links.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Background video: hide it if the file is missing so the animated ocean fallback shows
  const video = document.getElementById("heroVideo");
  if (video) {
    const source = video.querySelector("source");
    const hide = () => video.classList.add("is-hidden");
    video.addEventListener("error", hide);
    if (source) source.addEventListener("error", hide);
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === "function") playAttempt.catch(() => {});
  }

  // Highlight the menu link for the section in view
  const navAnchors = Array.from(links.querySelectorAll('a:not(.nav__cta)'));
  const targets = navAnchors
    .map((a) => {
      const href = a.getAttribute("href") || "";
      return href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
    })
    .filter((t) => t && t.tagName === "SECTION");
  const spy = () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = targets[0];
    targets.forEach((t) => {
      if (t.getBoundingClientRect().top + window.scrollY <= y) current = t;
    });
    navAnchors.forEach((a) =>
      a.classList.toggle("is-active", current && a.getAttribute("href") === "#" + current.id)
    );
  };
  spy();
  window.addEventListener("scroll", spy, { passive: true });

  // Reveal sections on scroll
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add("is-visible"));
  }
});
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('imgModal');
  const modalImg = document.getElementById('imgModalPreview');
  const modalCaption = document.getElementById('imgModalCaption');
  const closeBtn = document.getElementById('imgModalClose');

  // Har "View Image" button par click listener
  document.querySelectorAll('.card__img-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      modalImg.src = btn.getAttribute('data-image');
      modalImg.alt = btn.getAttribute('data-title');
      modalCaption.textContent = btn.getAttribute('data-title');
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  // Modal band karne ka function
  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
  };

  closeBtn.addEventListener('click', closeModal);

  // Dark background par click karne se band ho
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Escape key se band ho
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
});
    /* =========================================
   Custom Globe Language Switcher Logic
   ========================================= */

// Google Translate Initialization (Global scope mein hona zaroori hai)
function googleTranslateElementInit() {
  new google.translate.TranslateElement({
    pageLanguage: 'en',
    autoDisplay: false
  }, 'google_translate_element');
}

document.addEventListener('DOMContentLoaded', function () {
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');
  const langMenu = document.getElementById('langMenu');
  const langSearch = document.getElementById('langSearch');

  // Agar page par language switcher elements maujood hain tabhi run karein
  if (!langBtn || !langDropdown || !langMenu || !langSearch) return;

  // Google ke hidden select box se saari world languages copy karna
  const loadAllLanguages = setInterval(function () {
    const googleSelect = document.querySelector('.goog-te-combo');
    if (googleSelect && googleSelect.options.length > 1) {
      clearInterval(loadAllLanguages);
      langMenu.innerHTML = '';

      // Top par English option
      const enLi = document.createElement('li');
      enLi.textContent = 'English';
      enLi.setAttribute('data-lang', 'en');
      langMenu.appendChild(enLi);

      // Baaki saari world languages
      Array.from(googleSelect.options).forEach(function (opt) {
        if (opt.value && opt.value !== 'en') {
          const li = document.createElement('li');
          li.textContent = opt.text;
          li.setAttribute('data-lang', opt.value);
          langMenu.appendChild(li);
        }
      });

      // Language select karne par page translate karna
      langMenu.querySelectorAll('li').forEach(function (item) {
        item.addEventListener('click', function () {
          const langCode = this.getAttribute('data-lang');
          googleSelect.value = langCode;
          googleSelect.dispatchEvent(new Event('change'));
          langDropdown.classList.remove('is-open');
        });
      });
    }
  }, 300);

  // Globe button click se dropdown kholna/band karna
  langBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    langDropdown.classList.toggle('is-open');
    if (langDropdown.classList.contains('is-open')) {
      langSearch.value = '';
      filterLanguages('');
      langSearch.focus();
    }
  });

  // Dropdown ke andar click karne par band na ho
  langDropdown.addEventListener('click', function (e) {
    e.stopPropagation();
  });

  // Screen par kahin bhi bahar click karne par dropdown band ho
  document.addEventListener('click', function () {
    langDropdown.classList.remove('is-open');
  });

  // Search box se language filter karna
  function filterLanguages(query) {
    const q = query.toLowerCase();
    langMenu.querySelectorAll('li').forEach(function (li) {
      li.style.display = li.textContent.toLowerCase().includes(q) ? 'block' : 'none';
    });
  }

  langSearch.addEventListener('input', function () {
    filterLanguages(this.value);
  });
});
/* =========================================
   Registration Popup + Ask Marino (?) + Smooth Scroll Logic
   ========================================= */
document.addEventListener('DOMContentLoaded', function () {
  const regGate = document.getElementById('regGate');
  const regForm = document.getElementById('regGateForm');
  const regSubmitBtn = document.getElementById('regSubmitBtn');

  const askPage = document.getElementById('askMarinoPage');
  const directForm = document.getElementById('askDirectForm');
  const askSubmitBtn = document.getElementById('askSubmitBtn');
  const askStatusMsg = document.getElementById('askStatusMsg');

  let openAskAfterReg = false; // Track karega ki user ne (?) dabaya tha ya nahi

  function getSavedUser() {
    try {
      return JSON.parse(localStorage.getItem('marinodeep_user') || 'null');
    } catch (e) {
      return null;
    }
  }

  function isUserRegistered() {
    const user = getSavedUser();
    return Boolean(user && user.email);
  }
  

  function showRegPopup() {
    if (regGate && !regGate.classList.contains('is-visible')) {
      regGate.classList.add('is-visible');
      document.body.style.overflow = 'hidden';
    }
  }

  function openAskMarinoModal() {
    if (!askPage) return;
    const savedUser = getSavedUser();
    if (savedUser) {
      const hName = document.getElementById('hiddenQueryName');
      const hPhone = document.getElementById('hiddenQueryPhone');
      const hEmail = document.getElementById('hiddenQueryEmail');
      if (hName) hName.value = savedUser.name || '';
      if (hPhone) hPhone.value = savedUser.phone || '';
      if (hEmail) hEmail.value = savedUser.email || '';
    }
    if (askStatusMsg) askStatusMsg.textContent = '';
    askPage.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeAskMarinoModal() {
    if (!askPage) return;
    askPage.classList.remove('is-open');
    document.body.style.overflow = '';
  }
   

  // Global Click Handler (Ask Marino + Smooth Scroll)
  document.addEventListener('click', function (e) {
    // 1. Agar (?) Ask Marino button par click hua
    const askBtn = e.target.closest('#openAskMarino');
    if (askBtn) {
      e.preventDefault();
      if (!isUserRegistered() && regGate) {
        openAskAfterReg = true;
        showRegPopup();
      } else {
        openAskMarinoModal();
      }
      return;
    }

    // 2. Agar "Back to Site" close button par click hua
    const closeBtn = e.target.closest('#closeAskMarino');
    if (closeBtn) {
      e.preventDefault();
      closeAskMarinoModal();
      return;
    }

    // 3. Kisi bhi Anchor Link (#about, #services, #trade, #contact, etc.) par Smooth Scroll
    const anchor = e.target.closest('a[href^="#"]');
    if (anchor) {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          e.preventDefault();

          // Agar user registered nahi hai aur #home ke alawa kisi section par ja raha hai
          if (!isUserRegistered() && targetId !== '#home' && regGate) {
            openAskAfterReg = false;
            showRegPopup();
            return;
          }

          // Smooth Scroll to Section
          targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });

          // Mobile menu khula ho toh band kar dein
          const navLinks = document.getElementById('navLinks');
          if (navLinks) navLinks.classList.remove('is-open');
        }
      }
    }
  });

  // Scroll karne par Registration Popup (350px ke baad)
  window.addEventListener('scroll', function () {
    if (!isUserRegistered() && regGate && window.scrollY > 350) {
      if (!regGate.classList.contains('is-visible')) {
        openAskAfterReg = false;
        showRegPopup();
      }
    }
  });

  // ESC key se Ask Marino band ho
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && askPage && askPage.classList.contains('is-open')) {
      closeAskMarinoModal();
    }
  });

  // Registration Form Submit
  if (regForm) {
    regForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (regSubmitBtn) {
        regSubmitBtn.textContent = 'Unlocking...';
        regSubmitBtn.disabled = true;
      }

      const userData = {
        name: document.getElementById('regName').value.trim(),
        phone: document.getElementById('regPhone').value.trim(),
        email: document.getElementById('regEmail').value.trim()
      };

      try {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: new FormData(regForm)
        });
      } catch (err) {}

      localStorage.setItem('marinodeep_user', JSON.stringify(userData));

      if (regGate) regGate.classList.remove('is-visible');
      document.body.style.overflow = '';

      if (regSubmitBtn) {
        regSubmitBtn.textContent = 'Register & Continue';
        regSubmitBtn.disabled = false;
      }

      // Agar user ne (?) dabaya tha toh register hote hi Ask Marino khol dein
      if (openAskAfterReg) {
        openAskAfterReg = false;
        openAskMarinoModal();
      }
    });
  }

  // Ask Marino Query Submit
  if (directForm) {
    directForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (askSubmitBtn) {
        askSubmitBtn.textContent = 'Sending Query...';
        askSubmitBtn.disabled = true;
      }
      if (askStatusMsg) askStatusMsg.textContent = '';

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: new FormData(directForm)
        });
        const result = await response.json();

        if (result.success) {
          if (askStatusMsg) {
            askStatusMsg.style.color = '#4ade80';
            askStatusMsg.textContent = 'Thank you! Your query has been sent to MarinoDeep.';
          }
          document.getElementById('queryMessage').value = '';
        } else {
          if (askStatusMsg) {
            askStatusMsg.style.color = '#f87171';
            askStatusMsg.textContent = 'Error sending query. Please email Operations@marinodeep.com.';
          }
        }
      } catch (err) {
        if (askStatusMsg) {
          askStatusMsg.style.color = '#f87171';
          askStatusMsg.textContent = 'Network error. Please email Operations@marinodeep.com.';
        }
      }

      if (askSubmitBtn) {
        askSubmitBtn.textContent = 'Send Query to MarinoDeep';
        askSubmitBtn.disabled = false;
      }
    });
  }
});
const regGate = document.getElementById('regGate');
const closeRegGate = document.getElementById('closeRegGate');

if (closeRegGate && regGate) {
  closeRegGate.addEventListener('click', () => {
    regGate.classList.remove('is-open'); // Agar aapki CSS mein popup dikhane ke liye koi aur class (jaise 'active' ya 'show') hai, toh wahi class yahan likhein
    regGate.style.display = 'none';
    regGate.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Agar popup khulne par page scroll lock hota hai toh use unlock karne ke liye
    sessionStorage.setItem('regGateDismissed', 'true');
  });
}