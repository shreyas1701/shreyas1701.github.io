(function () {
  var root = document.documentElement;
  var toggleBtn = document.getElementById('theme-toggle');
  var yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function syncToggleState(theme) {
    if (!toggleBtn) return;
    var isDark = theme === 'dark';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  var initialTheme = root.getAttribute('data-theme') || 'light';
  syncToggleState(initialTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      syncToggleState(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        // Ignore storage restrictions
      }
    });
  }

  // Interactive Food & More photo slider
  var slider = document.querySelector('[data-food-slider]');
  if (slider) {
    var slides = slider.querySelectorAll('.food-slide');
    var dots = slider.querySelectorAll('[data-slider-dot]');
    var prevBtn = slider.querySelector('[data-slider-prev]');
    var nextBtn = slider.querySelector('[data-slider-next]');
    var counterEl = slider.querySelector('[data-slider-counter]');
    var activeIndex = 0;

    function showSlide(nextIdx) {
      if (!slides.length) return;
      activeIndex = (nextIdx + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        var isCurrent = idx === activeIndex;
        slide.hidden = !isCurrent;
        slide.classList.toggle('is-active', isCurrent);
      });
      dots.forEach(function (dot, idx) {
        var isCurrent = idx === activeIndex;
        dot.classList.toggle('is-active', isCurrent);
        dot.setAttribute('aria-selected', String(isCurrent));
      });
      if (counterEl) {
        counterEl.textContent = (activeIndex + 1) + ' / ' + slides.length;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        showSlide(activeIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        showSlide(activeIndex + 1);
      });
    }
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-slider-dot'), 10);
        if (!isNaN(idx)) showSlide(idx);
      });
    });
    slider.addEventListener('keydown', function (evt) {
      if (evt.key === 'ArrowLeft') showSlide(activeIndex - 1);
      if (evt.key === 'ArrowRight') showSlide(activeIndex + 1);
    });
  }

  // Recent Threads sidebar loader (/data/threads.json) on Food & More
  var threadsContainer = document.querySelector('[data-threads-feed]');
  if (threadsContainer && window.fetch) {
    fetch('/data/threads.json', { cache: 'no-store' })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (data) {
        if (!data || !Array.isArray(data.posts) || data.posts.length === 0) {
          return;
        }
        var list = document.createElement('ul');
        list.className = 'threads-post-list';
        data.posts.slice(0, 5).forEach(function (post) {
          var item = document.createElement('li');
          item.className = 'threads-post-card';

          var textEl = document.createElement('p');
          textEl.className = 'threads-post-text';
          textEl.textContent = post.text || '(Media post)';

          var metaEl = document.createElement('div');
          metaEl.className = 'threads-post-meta';

          var dateSpan = document.createElement('span');
          dateSpan.textContent = post.timestamp ? String(post.timestamp).slice(0, 10) : '';

          var link = document.createElement('a');
          var rawUrl = typeof post.permalink === 'string' ? post.permalink : '';
          var safeUrl = /^https:\/\/(www\.)?threads\.(net|com)\//i.test(rawUrl)
            ? rawUrl
            : 'https://www.threads.com/@tumultuous_shreyas';
          link.href = safeUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = 'View →';

          metaEl.appendChild(dateSpan);
          metaEl.appendChild(link);
          item.appendChild(textEl);
          item.appendChild(metaEl);
          list.appendChild(item);
        });
        threadsContainer.innerHTML = '';
        threadsContainer.appendChild(list);
      })
      .catch(function () {
        // Keep clean fallback state when offline or feed unavailable
      });
  }
})();
