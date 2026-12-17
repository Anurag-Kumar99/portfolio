document.addEventListener('DOMContentLoaded', () => {

  /* Footer year */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Navbar background + back-to-top button */
  const nav = document.getElementById('mainNav');
  const toTop = document.getElementById('toTop');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    toTop.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Close mobile menu after clicking a link */
  const menu = document.getElementById('navMenu');
  document.querySelectorAll('#navMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });

  /* Typing effect */
  const roles = ['PHP Laravel Developer', 'Backend Developer', 'MySQL & REST API Builder'];
  const typed = document.getElementById('typed');
  let r = 0, c = 0, deleting = false;
  (function type() {
    const word = roles[r];
    typed.textContent = word.substring(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(type, 80); }
    else if (!deleting) { deleting = true; setTimeout(type, 1400); }
    else if (c > 0) { c--; setTimeout(type, 40); }
    else { deleting = false; r = (r + 1) % roles.length; setTimeout(type, 300); }
  })();

  /* Counters */
  const animateCount = el => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || 0, 10);
    const suffix = el.dataset.suffix || '';
    const start = performance.now(), dur = 1500;
    const step = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = (target * p).toFixed(decimals) + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* Reveal on scroll, skill bars, counters */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      e.target.querySelectorAll('.fill').forEach(f => f.style.width = f.dataset.width + '%');
      e.target.querySelectorAll('[data-count]').forEach(animateCount);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

  /* ---------- Skills orbit ---------- */
  const DEV = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';
  const ic = (n, v = 'original') => `${DEV}${n}/${n}-${v}.svg`;
  const skillData = {
    frontend: [['HTML5', ic('html5')], ['CSS3', ic('css3')], ['Bootstrap', ic('bootstrap')], ['JavaScript', ic('javascript')], ['jQuery', ic('jquery')], ['Blade', ic('laravel')]],
    backend: [['PHP', ic('php')], ['Laravel', ic('laravel')], ['Python', ic('python')], ['Django', ic('django')], ['DRF', ic('djangorest')]],
    languages: [['PHP', ic('php')], ['Python', ic('python')], ['C++', ic('cplusplus')], ['JavaScript', ic('javascript')]],
    database: [['MySQL', ic('mysql')], ['SQLite', ic('sqlite')], ['Redis', ic('redis')]],
    admin: [['Laravel', ic('laravel')], ['PHP', ic('php')], ['MySQL', ic('mysql')], ['Bootstrap', ic('bootstrap')], ['jQuery', ic('jquery')]],
    api: [['Laravel', ic('laravel')], ['Django', ic('django')], ['DRF', ic('djangorest')], ['Postman', ic('postman')]],
    async: [['Celery', ic('celery')], ['Redis', ic('redis')], ['Python', ic('python')], ['Django', ic('django')]],
    tools: [['Git', ic('git')], ['GitHub', ic('github')], ['VS Code', ic('vscode')], ['Postman', ic('postman')]]
  };
  const ringOut = document.getElementById('ringOuter');
  const ringIn = document.getElementById('ringInner');
  const caption = document.getElementById('skillCaption');

  const makeNode = (name, src, i, n, rVar, offset) => {
    const node = document.createElement('div');
    node.className = 'node';
    node.style.setProperty('--a', (360 / n * i + offset) + 'deg');
    node.style.setProperty('--r', `var(${rVar})`);
    node.innerHTML = `<div class="upright"><div class="logo" data-name="${name}"><img src="${src}" alt="${name}"></div></div>`;
    node.querySelector('img').addEventListener('error', e => {
      const s = document.createElement('span');
      s.className = 'logo-fallback';
      s.textContent = name.slice(0, 2);
      e.target.replaceWith(s);
    });
    return node;
  };

  const showSkills = key => {
    const items = skillData[key];
    const outer = items.filter((_, i) => i % 2 === 0);
    const inner = items.filter((_, i) => i % 2 === 1);
    ringOut.innerHTML = '';
    ringIn.innerHTML = '';
    outer.forEach(([n, s], i) => ringOut.appendChild(makeNode(n, s, i, outer.length, '--r-out', -20)));
    inner.forEach(([n, s], i) => ringIn.appendChild(makeNode(n, s, i, inner.length, '--r-in', 30)));
    caption.textContent = items.map(i => i[0]).join('  ·  ');
  };

  const tabs = document.querySelectorAll('.skill-tab');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    showSkills(tab.dataset.cat);
  }));
  showSkills('frontend');

  /* ---------- Case study slider ---------- */
  // Put your screenshots in the "images" folder (nrlc, quito, aiesl, aiahl, civictrack, nccr) as .png, .jpg, .jpeg or .webp to replace the placeholder mockups.
  const projects = [
    {
      title: 'NRLC Website', short: 'NRLC', img: 'images/nrlc.jpg', link: 'https://nrlc.maxtraserver.in/',
      overview: 'A database-driven website built with Laravel and MySQL, where static content is now managed through a custom admin panel.',
      challenge: 'Website content was hard-coded, so even small updates meant editing the code directly.',
      solution: 'Designed database models with Eloquent ORM, implemented backend CRUD operations and built an admin panel, all connected to Blade templates.',
      impact: ['Content managed from the admin panel', 'Cleaner, more maintainable code structure', 'Static sections turned into dynamic modules'],
      tags: ['PHP', 'Laravel', 'MySQL', 'Blade']
    },
    {
      title: 'Quito Website', short: 'Quito', img: 'images/quito.jpg', link: 'https://103.154.2.117/~quito/',
      overview: 'A dynamic website with backend modules for managing content, built on Laravel and MySQL.',
      challenge: 'The site needed database-driven modules so content could be managed without touching the code.',
      solution: 'Built database models, CRUD operations and admin panel features, then integrated MySQL data with Blade templates for dynamic rendering.',
      impact: ['Dynamic content management', 'Data-driven frontend pages', 'Reusable backend modules'],
      tags: ['PHP', 'Laravel', 'MySQL', 'Blade']
    },
    {
      title: 'AIESL Website', short: 'AIESL', img: 'images/aiesl.jpg', link: 'https://aiesl.in/',
      overview: 'A static website converted into a dynamic Laravel-based web application.',
      challenge: 'Banners and hierarchical navigation were static and could not be managed dynamically.',
      solution: 'Created reusable Blade templates from HTML components, built dynamic banner and navigation features, and implemented recursive parent-child menu rendering.',
      impact: ['Reusable Blade components', 'Dynamic banners and navigation', 'Hierarchical menus rendered from the database'],
      tags: ['PHP', 'Laravel', 'MySQL', 'Blade']
    },
    {
      title: 'AIAHL Website', short: 'AIAHL', img: 'images/aiahl.jpg', link: 'https://www.aiahl.in/',
      overview: 'A website where static sections were rebuilt as dynamic, reusable Laravel components.',
      challenge: 'Page sections were static and duplicated, which made content updates slow.',
      solution: 'Converted static sections into reusable Blade templates and helped integrate database-driven content and backend functionality.',
      impact: ['Reusable Blade templates', 'Database-driven content', 'Faster content updates'],
      tags: ['PHP', 'Laravel', 'MySQL', 'Blade']
    },
    {
      title: 'CivicTrack – Complaint Management System', short: 'CivicTrack', img: 'images/civictrack.png', link: 'https://github.com/Anurag-Kumar99',
      overview: 'A complaint management application with User, Employee and Admin roles.',
      challenge: 'Complaints needed to be registered, assigned, tracked and resolved in a structured way.',
      solution: 'Built complete complaint workflows with automatic employee assignment based on department and workload, async email notifications using Celery and Redis, role-based dashboards and authentication.',
      impact: ['Automatic, workload-based assignment', 'Real-time email notifications', 'Role-based dashboards for every user type'],
      tags: ['Python', 'Django', 'SQLite', 'Celery', 'Redis']
    }
  ,
    {
      title: 'NCCR Website', short: 'NCCR', img: 'images/nccr.jpg', link: 'http://103.154.2.117/~nccr/',
      overview: 'A dynamic, database-driven website for the National Centre for Coastal Research (Ministry of Earth Sciences), with content managed from the backend.',
      challenge: 'Pages and sections needed to be updated regularly without editing the source code each time.',
      solution: 'Structured the content into database-backed modules and connected them to reusable frontend templates.',
      impact: ['Content editable without code changes', 'Reusable page templates', 'Easier long-term maintenance'],
      tags: ['PHP', 'Laravel', 'MySQL', 'Blade']
    }
  ];

  const slidesEl = document.getElementById('caseSlides');
  const countEl = document.getElementById('caseCount');
  slidesEl.innerHTML = projects.map(p => `
    <article class="case-slide">
      <div class="case-info">
        <h3>${p.title}</h3>
        <div class="case-block"><h6>Overview</h6><p>${p.overview}</p></div>
        ${p.challenge ? `<div class="case-block"><h6>Challenge</h6><p>${p.challenge}</p></div>` : ''}
        ${p.solution ? `<div class="case-block"><h6>Solution</h6><p>${p.solution}</p></div>` : ''}
        ${p.impact ? `<div class="case-block"><h6>Impact</h6><ul>${p.impact.map(i => `<li>${i}</li>`).join('')}</ul></div>` : ''}
        <div class="chips">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
        <a href="${p.link}" target="_blank" rel="noopener" class="btn btn-grad btn-sm mt-3">${p.link.includes('github.com') ? 'View GitHub' : 'View Project'} <i class="bi bi-arrow-up-right ms-1"></i></a>
      </div>
      <div class="case-media">
        <div class="mockup">
          <div class="mock-bar"><i></i><i></i><i></i></div>
          <div class="mock-body">
            <div class="mock-hero">${p.short}</div>
            <div class="mock-row"><span></span><span></span><span></span></div>
            <div class="mock-lines"><span></span><span></span></div>
          </div>
        </div>
      </div>
    </article>`).join('');

  /* swap the placeholder for a real screenshot when the image file exists */
  projects.forEach((p, i) => {
    const im = new Image();
    const base = p.img.replace(/\.[^.]+$/, '');
    const exts = ['png', 'jpg', 'jpeg', 'webp'];
    let n = 0;
    im.onerror = () => { if (++n < exts.length) im.src = `${base}.${exts[n]}`; };
    im.onload = () => {
      const media = slidesEl.children[i].querySelector('.case-media');
      media.innerHTML = '';
      im.alt = p.title;
      media.appendChild(im);
    };
    im.src = p.img;
  });

  const slides = [...slidesEl.children];
  let current = 0;
  const goTo = i => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('active', k === current));
    countEl.textContent = `${current + 1} / ${slides.length}`;
  };
  document.getElementById('casePrev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('caseNext').addEventListener('click', () => goTo(current + 1));
  let touchX = null;
  slidesEl.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  slidesEl.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
    touchX = null;
  });
  goTo(0);

  /* Contact form: validates, then opens the visitor's email app */
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
    const name = encodeURIComponent(document.getElementById('cName').value);
    const email = encodeURIComponent(document.getElementById('cEmail').value);
    const subject = encodeURIComponent(document.getElementById('cSubject').value);
    const msg = encodeURIComponent(document.getElementById('cMessage').value);
    window.location.href =
      `mailto:anurag995539@gmail.com?subject=${subject}&body=${msg}%0A%0A-- ${name} (${email})`;
    form.reset();
    form.classList.remove('was-validated');
  });
});

/* Scroll progress bar */
(() => {
  const bar = document.createElement('div');
  bar.id = 'progress';
  document.body.appendChild(bar);
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();
