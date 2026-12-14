'use strict';

/**
 * Hosted Demo Reel links or local video asset paths.
 * When empty, the modal displays a clean placeholder explaining how to attach a link.
 */
const REEL_URLS = {
  'aviva-pension': 'assets/videos/aviva-pension-demo.mp4',
  'zest-insurance': 'https://watch.engageone.co/6685a09613844df828b95bd8/a46bcbba-16d1-415a-be73-98bbfa66ae23',
  'tire-pros': 'assets/videos/tire-pros.mp4',
  'rock-the-worship': 'assets/videos/rock-the-worship-promo.mp4',
  'digital-transformation': 'assets/videos/digital-transformation-booth.mp4',
  'lauren-philip-wedding': 'assets/videos/lauren-philip-wedding-recap.mp4',
  'reel-1': 'assets/videos/demo-reel-1.mp4',
};

const EXPERIENCE_DATA = {
  precisely: {
    company: 'Precisely (formerly Syncsort / Pitney Bowes)',
    role: 'Presales Engineer / Associate Presales Engineer \u2022 Apr 2018 \u2013 Present',
    bullets: [
      'Edited and enhanced video demos and learning-style content using professional workflows.',
      'Designed motion graphics, animations, and visual callouts to clarify technical concepts.',
      'Managed multiple concurrent projects under tight deadlines.',
      'Adapted editorial style for demos, proofs-of-concept, and tutorials.',
      'Maintained brand consistency across multimedia assets.',
      'Created and managed a digital asset intranet site for sales engineering.',
      'Supported cross-functional teams with scheduling, logistics, and production coordination.',
    ],
  },
  realtime: {
    company: 'Real Time Content (acquired by Pitney Bowes)',
    role: 'Motion Graphics Designer \u2022 Apr 2011 \u2013 Apr 2018',
    bullets: [
      'Oversaw full-cycle video production for personalized and educational content.',
      'Created motion graphics and templated visual elements to scale content production.',
      'Managed digital assets and ensured compliance with quality standards.',
      'Balanced multiple client projects while maintaining accuracy and visual consistency.',
    ],
  },
  elevation: {
    company: 'Elevation Church',
    role: 'Video Producer \u2022 Nov 2010 \u2013 Apr 2011',
    bullets: [
      'Scripted and produced educational video content.',
      'Managed talent, locations, and production schedules.',
      'Handled post-production editing and sound design.',
    ],
  },
  steelroots: {
    company: 'Steelroots.tv',
    role: 'Video Production Internship \u2022 2010 \u2013 2011',
    bullets: [
      'Assisted with production logistics and equipment setup.',
      'Supported editing and post-production workflows under tight deadlines.',
    ],
  },
};

const PROJECT_DETAILS = {
  'elfa-horizon': {
    kicker: 'ELFA CONFERENCE \u2022 BRANDING, ANIMATION, VIDEO EDITING & INTERACTIVE VIDEO BY DANIEL TAYLOR',
    title: 'Horizon Shuttles \u2014 End-to-End Equipment Finance Series',
    desc: 'Three-part showcase built for the Equipment Leasing & Finance Association (ELFA) Conference. Created the fictitious Horizon Shuttles space-shuttle leasing brand to demonstrate end-to-end digital customer communication across Origination, Servicing, and End-of-Lease.',
    isReel: true,
    playlist: [
      {
        step: 'PART 01 \u2022 3:06',
        label: 'Digital Onboarding',
        src: 'assets/videos/elfa-video-1-origination.mp4',
        summary: 'Approval email -> personalized real-time AstroX 5000 interactive lease video -> chatbot SMS reminder enrollment & confirmation.',
      },
      {
        step: 'PART 02 \u2022 1:52',
        label: 'Digital Servicing',
        src: 'assets/videos/elfa-video-2-servicing.mp4',
        summary: 'Proactive payment SMS -> mobile portal statement & auto-pay setup -> maintenance alert & Cape Canaveral chatbot booking.',
      },
      {
        step: 'PART 03 \u2022 2:19',
        label: 'End-of-Lease',
        src: 'assets/videos/elfa-video-3-end-of-lease.mp4',
        summary: 'End-of-lease options email -> personalized Extend / Upgrade / Finalize interactive video -> 12-month renewal & return portal.',
      },
    ],
    highlights: [
      'Original Horizon Shuttles brand identity, launch visuals, email templates, web portal UI, and chatbot flows',
      'Full video editing, motion graphics, and real-time personalized interactive video across all 3 lifecycle stages',
      'Designed specifically for the ELFA Conference to translate seamlessly across every equipment-finance vertical',
    ],
    tools: ['After Effects', 'Premiere Pro', 'Illustrator', 'Photoshop', 'EngageOne Interactive'],
  },
  'aviva-pension': {
    kicker: 'CLIENT DEMO \u2022 ALL ANIMATION & STORYFLOW BY DANIEL TAYLOR',
    title: 'Aviva \u2014 Personalized Interactive Pension Demo',
    desc: 'Personalized 3:36 interactive pension statement walkthrough built for Aviva. All 2D motion animation, data visualization, interactive UI states, and storyflow were created by Daniel Taylor.',
    isReel: true,
    highlights: [
      'End-to-end storyflow and custom 2D vector animation clarifying annual pension statements',
      'Personalized greeting, identity verification gate, and dynamic Plan Summary breakdown',
      'Animated "With Profits" fund performance line chart plus interactive retirement decision branching and income projection slider',
    ],
    tools: ['After Effects', 'Illustrator', 'Storyflow & Pacing', 'Interactive Video', 'Data Visualization'],
  },
  'zest-insurance': {
    kicker: 'INTERACTIVE PRODUCT DEMO \u2022 BRANDING, ANIMATION & STORYFLOW BY DANIEL TAYLOR',
    title: 'Zest Insurance \u2014 Interactive Plan Comparison',
    desc: 'Interactive video demo built for a fictitious health insurance brand ("Zest Insurance") to demonstrate EngageOne interactive capabilities in the healthcare vertical. All Zest branding, motion animation, storyflow, and interactive features were designed and implemented by Daniel Taylor.',
    isReel: true,
    posterImg: 'assets/zest-insurance.jpg',
    highlights: [
      'Original Zest Insurance visual identity, brand system, and custom motion graphics',
      'Complete storyflow guiding viewers through health plan benefits and side-by-side comparison',
      'Interactive controls and branching features implemented directly inside the video experience',
    ],
    tools: ['After Effects', 'Illustrator', 'Brand Design', 'Storyflow', 'Interactive Video'],
  },
  'tire-pros': {
    kicker: 'CLIENT SPOT \u2022 ANIMATION BY DANIEL TAYLOR \u2022 NO AUDIO',
    title: 'Tire Pros \u2014 Basics of Tire Care (A.I.R.)',
    desc: 'Silent 0:36 educational motion-graphics spot ("Simple Tips From The Pros — Tip 17") breaking down tire maintenance with crisp kinetic typography and mechanical UI motion. Daniel Taylor was responsible for all animation.',
    isReel: true,
    highlights: [
      'Brand-aligned crimson & brushed-silver motion graphics with smooth whip transitions',
      'Rolling wheel choreography synced to the A.I.R. mnemonic (Align, Inflate, Rotate)',
      'Animated calendar grid & 5,000-mile mechanical flip odometer visualization',
    ],
    tools: ['After Effects', 'Illustrator', 'Kinetic Typography', '2D Motion Animation'],
  },
  'rock-the-worship': {
    kicker: 'EVENT PROMO \u2022 ANIMATION & ASSETS BY DANIEL TAYLOR',
    title: 'Rock the Worship \u2014 Youth Worship Night Promo',
    desc: 'Forty-second promotional motion spot for a church youth worship night themed around the video game Rock Band. All animation and custom vector asset creation were produced by Daniel Taylor in Adobe After Effects and Adobe Illustrator.',
    isReel: true,
    highlights: [
      'Beat-synced kinetic typography opening with angular rock-inspired custom lettering',
      'Spinning geometric vortex transition into an animated 3D Rock Band fretboard highway',
      'Custom Illustrator-crafted "Rock The Worship" metallic emblem and stage spark particle finish',
    ],
    tools: ['After Effects', 'Illustrator', 'Kinetic Typography', 'Custom Vector Assets'],
  },
  'digital-transformation': {
    kicker: 'CONFERENCE BOOTH DISPLAY \u2022 AFTER EFFECTS MOTION BY DANIEL TAYLOR \u2022 NO AUDIO',
    title: 'Digital Transformation Conference \u2014 Looping Booth Slideshow',
    desc: 'Silent 2:03 looping trade-show slideshow created entirely in Adobe After Effects for a live booth screen at the Digital Transformation Conference, showcasing Precisely EngageOne architecture, insurance modernization stats, and customer metrics.',
    isReel: true,
    loopVideo: true,
    highlights: [
      'All motion graphics, slide transitions, and 3D binary background depth animated in After Effects',
      'Animated system-architecture node diagrams connecting legacy systems to multi-channel delivery',
      'Designed as a silent, self-looping visual attractor calibrated for conference booth displays',
    ],
    tools: ['After Effects', 'Motion Design', 'Infographics', 'Trade-Show Loop'],
  },
  'lauren-philip-wedding': {
    kicker: 'WEDDING FILM \u2022 SHOT & EDITED BY DANIEL TAYLOR \u2022 CANON 7D DSLR',
    title: 'Lauren & Philip Wedding Recap',
    desc: 'Cinematic 2:25 wedding highlight recap shot and edited by Daniel Taylor on a Canon 7D DSLR, weaving together misty mountain bridal portraits, an intimate pre-ceremony gift exchange, outdoor garden vows, reception celebrations, and a nighttime sparkler send-off.',
    isReel: true,
    highlights: [
      'Full-day DSLR cinematography shot on a Canon 7D with shallow depth-of-field framing and natural lighting',
      'Music-driven narrative pacing from misty mountain portraits and pre-ceremony moments through vows and reception',
      'Warm cinematic color grading, seamless editorial transitions, and nighttime sparkler send-off finale',
    ],
    tools: ['Canon 7D DSLR', 'Cinematography', 'Video Editing', 'Color Grading', 'Storytelling'],
  },
  'reel-1': {
    kicker: 'DEMO REEL 1 \u2022 2:54 MOTION GRAPHICS & INTERACTIVE VIDEO',
    title: 'Daniel Taylor \u2014 Motion Graphics & Interactive Demo Reel',
    desc: 'Compilation highlighting kinetic typography, line-art B2B explainers, UI animation, and personalized interactive video campaigns across insurance, finance, healthcare, and enterprise brands.',
    isReel: true,
    highlights: [
      'Kinetic brand spots & B2B line-art explainers (Tire Pros, RSM, Jerusalem Outreach)',
      'Personalized & interactive video UI flows (ACME Insurance, MotoSure, American Express, MetLife, Aviva)',
      'Healthcare & claims motion graphics (BlueCross BlueShield of North Carolina, BlueLink)',
    ],
    tools: ['After Effects', 'Premiere Pro', 'Illustrator', 'Photoshop', 'Interactive Video'],
  },
};

function toEmbedUrl(rawUrl) {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const ytMatch = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (ytMatch) {
    return { type: 'iframe', src: `https://www.youtube.com/embed/${ytMatch[1]}` };
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return { type: 'iframe', src: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
  }

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: 'video', src: trimmed };
  }

  return { type: 'link', src: trimmed };
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndScrollSpy();
  initExperienceTabs();
  initModals();
  initCopyButtons();
  initAmbientEffects();
});

function initHeaderAndScrollSpy() {
  const header = document.getElementById('siteHeader');
  const cover = document.getElementById('cover');
  const navLinks = Array.from(document.querySelectorAll('.pill-link'));
  const sections = ['profile', 'projects', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrollState() {
    if (!cover || !header) return;
    const coverBottom = cover.getBoundingClientRect().bottom;
    header.classList.toggle('is-visible', coverBottom < window.innerHeight * 0.55);

    let activeId = 'profile';
    const triggerY = window.innerHeight * 0.38;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= triggerY) {
        activeId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === activeId);
    });
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
}

function selectExperienceRole(roleKey) {
  const data = EXPERIENCE_DATA[roleKey];
  if (!data) return;

  const tabs = Array.from(document.querySelectorAll('.exp-tab'));
  tabs.forEach((tab) => {
    const isTarget = tab.dataset.role === roleKey;
    tab.classList.toggle('active', isTarget);
    tab.setAttribute('aria-selected', String(isTarget));
  });

  document.getElementById('expCompany').textContent = data.company;
  document.getElementById('expTitle').textContent = data.role;

  const bulletsEl = document.getElementById('expBullets');
  bulletsEl.innerHTML = '';
  data.bullets.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    bulletsEl.appendChild(li);
  });
}

function initExperienceTabs() {
  document.querySelectorAll('.exp-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectExperienceRole(tab.dataset.role));
  });

  document.querySelectorAll('[data-jump-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectExperienceRole(btn.dataset.jumpRole);
      const profileSec = document.getElementById('profile');
      if (profileSec) profileSec.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-jump-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.jumpTarget);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

function initModals() {
  const projectModal = document.getElementById('projectModal');
  const resumeModal = document.getElementById('resumeModal');
  const closeProjectBtn = document.getElementById('closeProjectModal');
  const closeResumeBtn = document.getElementById('closeResumeModal');
  const openResumeBtn = document.getElementById('openResumeBtn');
  const printResumeBtn = document.getElementById('printResumeBtn');

  function openProjectModal(projectId) {
    const item = PROJECT_DETAILS[projectId];
    if (!item) return;

    document.getElementById('modalKicker').textContent = item.kicker;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalDesc').textContent = item.desc;

    const highlightsEl = document.getElementById('modalHighlights');
    highlightsEl.innerHTML = '';
    item.highlights.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      highlightsEl.appendChild(li);
    });

    const toolsEl = document.getElementById('modalTools');
    toolsEl.innerHTML = '';
    item.tools.forEach((tool) => {
      const span = document.createElement('span');
      span.textContent = tool;
      toolsEl.appendChild(span);
    });

    const playerBox = document.getElementById('modalPlayerBox');
    playerBox.innerHTML = '';

    if (item.isReel) {
      if (Array.isArray(item.playlist) && item.playlist.length > 0) {
        const tabsWrap = document.createElement('div');
        tabsWrap.className = 'playlist-tabs';

        const captionEl = document.createElement('p');
        captionEl.className = 'playlist-caption';

        const video = document.createElement('video');
        video.className = 'player-frame';
        video.controls = true;
        video.playsInline = true;
        video.autoplay = true;

        function selectPart(index) {
          const part = item.playlist[index];
          if (!part) return;
          tabsWrap.querySelectorAll('.playlist-tab').forEach((btn, i) => {
            btn.classList.toggle('active', i === index);
          });
          captionEl.textContent = part.summary;
          video.src = part.src;
          video.play().catch(() => {});
        }

        item.playlist.forEach((part, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'playlist-tab';
          btn.innerHTML = `<span>${part.step}</span><strong>${part.label}</strong>`;
          btn.addEventListener('click', () => selectPart(idx));
          tabsWrap.appendChild(btn);
        });

        playerBox.append(tabsWrap, captionEl, video);
        selectPart(0);
      } else {
        const media = toEmbedUrl(REEL_URLS[projectId]);
        if (media && media.type === 'iframe') {
          const iframe = document.createElement('iframe');
          iframe.className = 'player-frame';
          iframe.src = media.src;
          iframe.title = item.title;
          iframe.allow = 'autoplay; fullscreen; picture-in-picture';
          iframe.allowFullscreen = true;
          playerBox.appendChild(iframe);
        } else if (media && media.type === 'video') {
          const video = document.createElement('video');
          video.className = 'player-frame';
          video.src = media.src;
          video.controls = true;
          video.playsInline = true;
          video.autoplay = true;
          if (item.loopVideo) {
            video.loop = true;
            video.muted = true;
          }
          playerBox.appendChild(video);
        } else if (media && media.type === 'link') {
          if (item.posterImg) {
            const banner = document.createElement('img');
            banner.src = item.posterImg;
            banner.alt = item.title;
            banner.className = 'modal-banner-img';
            playerBox.appendChild(banner);
          }

          const wrap = document.createElement('div');
          wrap.className = 'player-placeholder';

          const heading = document.createElement('p');
          heading.innerHTML = '<strong>Live Interactive Experience</strong>';

          const sub = document.createElement('p');
          sub.textContent =
            'Opens in the EngageOne interactive player so you can explore all branching and plan-comparison controls.';
          sub.style.marginBottom = '18px';

          const link = document.createElement('a');
          link.href = media.src;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.className = 'btn-primary-ice';
          link.style.display = 'inline-block';
          link.textContent = 'LAUNCH INTERACTIVE DEMO \u2197';

          wrap.append(heading, sub, link);
          playerBox.appendChild(wrap);
        } else {
          const placeholder = document.createElement('div');
          placeholder.className = 'player-placeholder';
          placeholder.innerHTML =
            `<p><strong>${item.title} Player Ready</strong></p>` +
            `<p>Add your YouTube, Vimeo, or MP4 URL to <code>REEL_URLS['${projectId}']</code> in <code>script.js</code> to stream it directly here.</p>`;
          playerBox.appendChild(placeholder);
        }
      }
      playerBox.hidden = false;
    } else {
      playerBox.hidden = true;
    }

    projectModal.hidden = false;
    projectModal.setAttribute('aria-hidden', 'false');
    closeProjectBtn.focus();
  }

  function closeModal(modal) {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    const playerBox = document.getElementById('modalPlayerBox');
    if (modal === projectModal && playerBox) {
      playerBox.innerHTML = '';
    }
  }

  document.querySelectorAll('[data-project]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      openProjectModal(trigger.dataset.project);
    });
  });

  document.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('click', () => {
      openProjectModal(card.dataset.projectId);
    });

    const previewVideo = card.querySelector('.card-video-preview');
    if (previewVideo) {
      card.addEventListener('mouseenter', () => {
        previewVideo.play().catch(() => {});
      });
      card.addEventListener('mouseleave', () => {
        previewVideo.pause();
      });
    }
  });

  closeProjectBtn.addEventListener('click', () => closeModal(projectModal));
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal(projectModal);
  });

  openResumeBtn.addEventListener('click', () => {
    resumeModal.hidden = false;
    resumeModal.setAttribute('aria-hidden', 'false');
    closeResumeBtn.focus();
  });

  closeResumeBtn.addEventListener('click', () => closeModal(resumeModal));
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeModal(resumeModal);
  });

  printResumeBtn.addEventListener('click', () => window.print());

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!projectModal.hidden) closeModal(projectModal);
      if (!resumeModal.hidden) closeModal(resumeModal);
    }
  });
}

function initCopyButtons() {
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`COPIED: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });
}

function initAmbientEffects() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const glow = document.getElementById('cursorGlow');
  if (glow && !reducedMotion) {
    window.addEventListener(
      'pointermove',
      (e) => {
        glow.style.opacity = '1';
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      },
      { passive: true }
    );
  }

  const canvas = document.getElementById('emberCanvas');
  if (!canvas || reducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    particles = Array.from({ length: 24 }, () => ({
      x: Math.random() * width * 0.55,
      y: height * (0.35 + Math.random() * 0.65),
      r: 0.9 + Math.random() * 1.8,
      vy: 0.18 + Math.random() * 0.38,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.15 + Math.random() * 0.45,
      warm: Math.random() > 0.45,
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.y -= p.vy;
      p.x += p.vx;
      if (p.y < 40) {
        p.y = height - 10;
        p.x = Math.random() * width * 0.55;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.warm
        ? `rgba(22, 217, 199, ${p.alpha})`
        : `rgba(56, 189, 248, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize);
  tick();
}
