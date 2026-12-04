/* =========================================================
   MAIN — renders portfolio content from js/data.js
   ========================================================= */
(function () {
  'use strict';

  const data = window.portfolioData;
  if (!data) return;

  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => {
    const el = document.createElement('div');
    el.textContent = String(value ?? '');
    return el.innerHTML;
  };
  const setText = (selector, value) => {
    const el = $(selector);
    if (el) el.textContent = value ?? '';
  };

  document.title = `${data.name} — ${data.title}`;

  /* ---------- Hero ---------- */
  function renderHero() {
    setText('#heroName', data.name);
    setText('#heroRole', data.title);
    setText('#heroDesc', data.summary || data.bio.text);
    setText('#availability', data.availability);
    setText('#noteRole', data.roles[0] || data.title);
    setText('#noteLocation', data.location);

    const photo = $('#profilePhoto');
    if (photo && data.photo) {
      photo.src = data.photo;
      photo.alt = data.name;
    }

    const social = $('#heroSocial');
    if (social && data.socials) {
      const labels = { github: 'GitHub', email: 'Email', linkedin: 'LinkedIn', x: 'X' };
      social.innerHTML = Object.entries(data.socials)
        .map(([key, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(labels[key] || key)} ↗</a>`)
        .join('');
    }
  }

  /* ---------- About ---------- */
  function renderAbout() {
    const lead = $('#aboutLead');
    if (lead) lead.innerHTML = data.bio.lead;
    setText('#aboutText', data.bio.text);

    const tags = $('#currentTags');
    if (tags) {
      tags.innerHTML = (data.current || [])
        .map((item) => `<span class="tag">${esc(item)}</span>`)
        .join('');
    }

    const stats = $('#statGrid');
    if (stats) {
      stats.innerHTML = (data.stats || [])
        .map(
          (stat) => `
          <div class="stat">
            <span class="stat-value">${esc(stat.value)}${esc(stat.suffix || '')}</span>
            <span class="stat-label">${esc(stat.label)}</span>
          </div>`
        )
        .join('');
    }
  }

  /* ---------- Skills ---------- */
  function renderSkills() {
    const grid = $('#skillsGrid');
    if (!grid) return;
    const icons = ['{ }', '</>', '◆'];

    grid.innerHTML = (data.skills || [])
      .map(
        (category, index) => `
        <article class="skill-card reveal">
          <div class="skill-card-head">
            <span class="skill-icon">${esc(icons[index] || '◆')}</span>
            <h3>${esc(category.name)}</h3>
          </div>
          <div class="skill-tags">
            ${category.items.map((item) => `<span>${esc(item.name)}</span>`).join('')}
          </div>
        </article>`
      )
      .join('');
  }

  /* ---------- Projects ---------- */
  function renderProjects() {
    const grid = $('#projectGrid');
    if (!grid) return;

    grid.innerHTML = (data.projects || [])
      .map(
        (project) => {
          const url = project.demoUrl || project.codeUrl;
          const label = project.demoUrl ? 'View demo' : 'View code';
          return `
          <article class="project-card reveal">
            <div class="project-meta">
              <span>${esc(project.type)}</span>
              <span>${esc(project.year)}</span>
            </div>
            <h3>${esc(project.title)}</h3>
            <p>${esc(project.blurb)}</p>
            <div class="project-tags">
              ${project.tags.map((tag) => `<span>${esc(tag)}</span>`).join('')}
            </div>
            ${url ? `<a class="project-link" href="${esc(url)}" target="_blank" rel="noopener">${label} <span>↗</span></a>` : ''}
          </article>`;
        }
      )
      .join('');

    const more = $('#moreProjects');
    if (more && data.socials?.github) more.href = data.socials.github;
  }

  /* ---------- Certificates ---------- */
  function renderCertificates() {
    const grid = $('#certificateGrid');
    if (!grid) return;

    grid.innerHTML = (data.certificates || [])
      .map(
        (certificate) => `
        <article class="certificate-card reveal">
          <div class="certificate-meta">
            <span class="certificate-badge">PDF</span>
            <span>${esc(certificate.date)}</span>
          </div>
          <h3>${esc(certificate.title)}</h3>
          <p>${esc(certificate.issuer)}</p>
          <a class="certificate-link" href="${esc(certificate.file)}" target="_blank" rel="noopener">
            View certificate <span>↗</span>
          </a>
        </article>`
      )
      .join('');
  }

  /* ---------- Experience ---------- */
  function renderExperience() {
    const timeline = $('#timeline');
    if (!timeline) return;

    timeline.innerHTML = (data.experience || [])
      .map(
        (item) => `
        <div class="timeline-item reveal">
          <div class="timeline-date">${esc(item.date)}</div>
          <div class="timeline-card">
            <h3>${esc(item.role)}</h3>
            <div class="company">${esc(item.company)} ${esc(item.marker || '')}</div>
            <p>${esc(item.desc)}</p>
          </div>
        </div>`
      )
      .join('');
  }

  /* ---------- Contact & footer ---------- */
  function renderContact() {
    setText('#contactQuote', data.contactQuote);
    setText('#contactSub', data.contactSub);

    const email = $('#emailBtn');
    if (email) email.href = `mailto:${data.email}?subject=Hello%20${encodeURIComponent(data.name)}`;

    const channels = $('#contactChannels');
    if (channels) {
      channels.innerHTML = (data.channels || [])
        .map(
          (channel) => `<a href="${esc(channel.href)}" target="_blank" rel="noopener">${esc(channel.label)} — ${esc(channel.value)} ↗</a>`
        )
        .join('');
    }
  }

  function renderFooter() {
    setText('#footerMeta', data.footerMeta);

    const social = $('#footerSocial');
    if (social && data.socials) {
      const labels = { github: 'GitHub', email: 'Email', linkedin: 'LinkedIn', x: 'X' };
      social.innerHTML = Object.entries(data.socials)
        .map(([key, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(labels[key] || key)}</a>`)
        .join('');
    }
  }

  /* ---------- Navigation & motion ---------- */
  function initNavigation() {
    const nav = $('#siteNav');
    const toggle = $('#navToggle');
    if (!nav || !toggle) return;

    const close = () => {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) close();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close();
    });

    const links = [...nav.querySelectorAll('.nav-link')];
    const sections = links
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || !sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
  }

  function initScrollProgress() {
    const bar = $('#scrollProgress');
    const header = $('#siteHeader');
    if (!bar) return;

    let queued = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      if (header) header.classList.toggle('scrolled', window.scrollY > 12);
      queued = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
  }

  function initReveals() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
  }

  /* ---------- Boot ---------- */
  function init() {
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderCertificates();
    renderExperience();
    renderContact();
    renderFooter();
    initNavigation();
    initScrollProgress();
    initReveals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
