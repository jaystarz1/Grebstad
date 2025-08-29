// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Simple parallax for hero background (use background position to avoid layout shift)
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  if (hero && window.matchMedia('(min-width: 768px)').matches) {
    hero.style.transform = '';
    hero.style.backgroundPosition = `center ${Math.round(scrolled * 0.3)}px`;
  }
});

// Fade in animation for timeline items on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
    }
  });
}, observerOptions);

document.querySelectorAll('.timeline-item, .story-card').forEach(item => {
  observer.observe(item);
});

// Sharing: floating menu + native share
document.addEventListener('DOMContentLoaded', function() {
  const shareBtn = document.querySelector('.floating-share-btn');
  const shareMenu = document.querySelector('.share-menu');
  const copyLinkBtn = document.querySelector('.copy-link');
  const slackBtn = document.querySelector('.share-slack');

  if (shareBtn) {
    shareBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const url = window.location.href;
      const title = document.title || 'A Confluence of Destinies';
      const text = 'A Confluence of Destinies — The Winnipeg Falcons\' Olympic Triumph';

      if (navigator.share) {
        navigator.share({ title, text, url }).catch(() => {
          // If user cancels or share fails, fall back to menu toggle
          toggleMenu();
        });
      } else {
        toggleMenu();
      }
    });
  }

  function toggleMenu() {
    if (!shareMenu || !shareBtn) return;
    const nowActive = !shareMenu.classList.contains('active');
    shareBtn.classList.toggle('active', nowActive);
    shareMenu.classList.toggle('active', nowActive);
    shareMenu.hidden = !nowActive;
    shareBtn.setAttribute('aria-expanded', String(nowActive));
  }

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (shareMenu && shareBtn && !e.target.closest('.floating-share-container')) {
      shareBtn.classList.remove('active');
      shareMenu.classList.remove('active');
      shareMenu.hidden = true;
      shareBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Copy link functionality
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const url = window.location.href;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => flashCopied(copyLinkBtn));
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = url;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        flashCopied(copyLinkBtn);
      }
    });
  }

  // Slack share: try native share; else deep link to Slack app with graceful fallback
  if (slackBtn) {
    slackBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const url = window.location.href;
      const title = document.title || 'A Confluence of Destinies';
      const text = 'A Confluence of Destinies — The Winnipeg Falcons\' Olympic Triumph';
      if (navigator.share) {
        navigator.share({ title, text, url }).catch(() => {
          attemptSlackDeepLink();
        });
      } else {
        attemptSlackDeepLink();
      }
    });
  }

  function attemptSlackDeepLink() {
    const start = Date.now();
    const deepLink = 'slack://open';
    // Attempt to open Slack app
    window.location.href = deepLink;
    // After a short delay, if still visible, open generic Slack sign-in
    setTimeout(() => {
      if (document.visibilityState === 'visible' && Date.now() - start < 2000) {
        window.open('https://slack.com/signin', '_blank', 'noopener,noreferrer');
      }
    }, 1200);
  }

  function flashCopied(el) {
    const original = el.textContent;
    el.textContent = '✓';
    el.style.background = 'var(--heritage-gold)';
    el.style.color = 'white';
    setTimeout(() => {
      el.textContent = original;
      el.style.background = '';
      el.style.color = '';
    }, 1200);
  }
});
