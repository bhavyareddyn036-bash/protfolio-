/* ===================================================================
   BHAVYA N — EDITORIAL PORTFOLIO ENGINE
   Interactive navigation, certificate viewers & modal controllers
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- Certificate Data Store ---
  const certificatesData = {
    'oracle-ai': {
      title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
      issuer: 'Oracle University • Official Credential',
      desc: 'Certified Generative AI Professional recognition awarded by Oracle Corporation to Bhavya Bhavya. Validated proficiency in Large Language Models (LLMs), RAG architectures, prompt engineering, and OCI AI infrastructure.',
      image: 'assets/cert_oracle_ai.jpg',
      meta: ['Issuer: Oracle University', 'Date: Oct 31, 2025', 'Credential: 103044611OCI25GAIOCP', 'Valid until: Oct 31, 2027']
    },
    'infosys-alm': {
      title: 'Software Engineering and ALM',
      issuer: 'Infosys Springboard • Course Completion',
      desc: 'Course completion certificate awarded by Infosys Springboard to Bhavyareddy Bhavyareddy for successfully completing the Software Engineering and ALM course on October 5, 2026.',
      image: 'assets/cert_infosys_alm.jpg',
      meta: ['Issuer: Infosys Springboard', 'Date: Oct 5, 2026', 'Verification: verify.onwingspan.com', 'ALM & Software Lifecycle']
    },
    'infosys-se': {
      title: 'Software Engineering',
      issuer: 'Infosys Springboard • Course Completion',
      desc: 'Course completion certificate awarded by Infosys Springboard to Bhavyareddy Bhavyareddy for successfully completing the Software Engineering course on October 5, 2026.',
      image: 'assets/cert_infosys_se.jpg',
      meta: ['Issuer: Infosys Springboard', 'Date: Oct 5, 2026', 'Verification: verify.onwingspan.com', 'SDLC & Engineering Principles']
    },
    'infosys-devops': {
      title: 'Overview of Agile & DevOps',
      issuer: 'Infosys Springboard • Course Completion',
      desc: 'Course completion certificate awarded by Infosys Springboard to Bhavyareddy Bhavyareddy for successfully completing the Overview of Agile & DevOps course on October 5, 2026.',
      image: 'assets/cert_infosys_devops.jpg',
      meta: ['Issuer: Infosys Springboard', 'Date: Oct 5, 2026', 'Verification: verify.onwingspan.com', 'Agile Scrum & CI/CD Pipelines']
    }
  };

  // --- DOM Elements ---
  const navIntro = document.getElementById('navIntro');
  const navProjects = document.getElementById('navProjects');
  const navSkills = document.getElementById('navSkills');
  const navJourney = document.getElementById('navJourney');
  const navContact = document.getElementById('navContact');
  const navItems = [navIntro, navProjects, navSkills, navJourney, navContact];

  // Drawers and Modals
  const openFurthermoreBtn = document.getElementById('openFurthermoreBtn');
  const projectsDrawer = document.getElementById('projectsDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const closeDrawerBackdrop = document.getElementById('closeDrawerBackdrop');

  const skillsModal = document.getElementById('skillsModal');
  const closeSkillsBtn = document.getElementById('closeSkillsBtn');
  const openProjectsFromSkills = document.getElementById('openProjectsFromSkills');

  const journeyModal = document.getElementById('journeyModal');
  const closeJourneyBtn = document.getElementById('closeJourneyBtn');

  const contactModal = document.getElementById('contactModal');
  const closeContactBtn = document.getElementById('closeContactBtn');

  // Certificate Modal Elements
  const certModal = document.getElementById('certModal');
  const closeCertBtn = document.getElementById('closeCertBtn');
  const certModalImg = document.getElementById('certModalImg');
  const certModalIssuer = document.getElementById('certModalIssuer');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalDesc = document.getElementById('certModalDesc');
  const certModalMeta = document.getElementById('certModalMeta');

  // Bottom Showcase Cards
  const carouselCards = document.querySelectorAll('.strip-card');
  const carouselTrack = document.getElementById('carouselTrack');
  const toastNotification = document.getElementById('toastNotification');

  // --- Helper: Show Toast ---
  function showToast(message) {
    if (!toastNotification) return;
    toastNotification.textContent = message;
    toastNotification.classList.add('show');
    setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 2800);
  }

  // --- Modal Helpers ---
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function closeAllModals() {
    [projectsDrawer, skillsModal, journeyModal, contactModal, certModal].forEach(m => {
      if (m) closeModal(m);
    });
  }

  // --- Display Certificate in Lightbox ---
  function openCertificate(certKey) {
    const data = certificatesData[certKey];
    if (!data) return;

    if (certModalImg) certModalImg.src = data.image;
    if (certModalIssuer) certModalIssuer.textContent = data.issuer;
    if (certModalTitle) certModalTitle.textContent = data.title;
    if (certModalDesc) certModalDesc.textContent = data.desc;

    if (certModalMeta) {
      certModalMeta.innerHTML = '';
      data.meta.forEach(tagText => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tagText;
        certModalMeta.appendChild(span);
      });
    }

    openModal(certModal);
  }

  // --- Nav Items Active State Switcher ---
  function setActiveNav(activeItem) {
    navItems.forEach(item => {
      if (item) item.classList.remove('active');
    });
    if (activeItem) activeItem.classList.add('active');
  }

  // --- Event Listeners: Top Navigation ---
  if (navIntro) {
    navIntro.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveNav(navIntro);
      closeAllModals();
      showToast('Bhavya N — Data Scientist & AI Engineer');
    });
  }

  if (navProjects) {
    navProjects.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveNav(navProjects);
      openModal(projectsDrawer);
    });
  }

  if (navSkills) {
    navSkills.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveNav(navSkills);
      openModal(skillsModal);
    });
  }

  if (navJourney) {
    navJourney.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveNav(navJourney);
      openModal(journeyModal);
    });
  }

  if (navContact) {
    navContact.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveNav(navContact);
      openModal(contactModal);
    });
  }

  // --- Event Listeners: Furthermore Drawer ---
  if (openFurthermoreBtn) {
    openFurthermoreBtn.addEventListener('click', () => {
      setActiveNav(navProjects);
      openModal(projectsDrawer);
    });
  }

  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener('click', () => closeModal(projectsDrawer));
  }
  if (closeDrawerBackdrop) {
    closeDrawerBackdrop.addEventListener('click', () => closeModal(projectsDrawer));
  }

  // Drawer CTA "View Full Certificate" links
  document.querySelectorAll('.view-cert-cta').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const certKey = link.getAttribute('data-cert');
      closeModal(projectsDrawer);
      openCertificate(certKey);
    });
  });

  // --- Event Listeners: Certificate Modal ---
  if (closeCertBtn) {
    closeCertBtn.addEventListener('click', () => closeModal(certModal));
  }
  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) closeModal(certModal);
    });
  }

  // --- Event Listeners: Skills Modal ---
  if (closeSkillsBtn) {
    closeSkillsBtn.addEventListener('click', () => closeModal(skillsModal));
  }
  if (skillsModal) {
    skillsModal.addEventListener('click', (e) => {
      if (e.target === skillsModal) closeModal(skillsModal);
    });
  }
  if (openProjectsFromSkills) {
    openProjectsFromSkills.addEventListener('click', () => {
      closeModal(skillsModal);
      setActiveNav(navProjects);
      openModal(projectsDrawer);
    });
  }

  // --- Event Listeners: Journey Modal & Pinterest Timeline Tabs ---
  const tabProjectLifecycle = document.getElementById('tabProjectLifecycle');
  const tabAcademicTrack = document.getElementById('tabAcademicTrack');
  const viewProjectLifecycle = document.getElementById('viewProjectLifecycle');
  const viewAcademicTrack = document.getElementById('viewAcademicTrack');
  const pinExpandBtn = document.getElementById('pinExpandBtn');
  const pinSparkleBtn = document.getElementById('pinSparkleBtn');
  const statusBadge = document.getElementById('statusBadge');

  if (tabProjectLifecycle && tabAcademicTrack) {
    tabProjectLifecycle.addEventListener('click', () => {
      tabProjectLifecycle.classList.add('active');
      tabAcademicTrack.classList.remove('active');
      if (viewProjectLifecycle) viewProjectLifecycle.style.display = 'block';
      if (viewAcademicTrack) viewAcademicTrack.style.display = 'none';
    });

    tabAcademicTrack.addEventListener('click', () => {
      tabAcademicTrack.classList.add('active');
      tabProjectLifecycle.classList.remove('active');
      if (viewProjectLifecycle) viewProjectLifecycle.style.display = 'none';
      if (viewAcademicTrack) viewAcademicTrack.style.display = 'block';
    });
  }

  if (pinExpandBtn) {
    pinExpandBtn.addEventListener('click', () => {
      showToast('Roadmap expanded to full view');
    });
  }

  if (pinSparkleBtn) {
    pinSparkleBtn.addEventListener('click', () => {
      showToast('AI Milestone Insight: Core Development phase is active and on schedule.');
    });
  }

  // Clicking the hero status badge opens the timeline roadmap
  if (statusBadge) {
    statusBadge.addEventListener('click', () => {
      setActiveNav(navJourney);
      openModal(journeyModal);
    });
  }

  if (closeJourneyBtn) {
    closeJourneyBtn.addEventListener('click', () => closeModal(journeyModal));
  }
  if (journeyModal) {
    journeyModal.addEventListener('click', (e) => {
      if (e.target === journeyModal) closeModal(journeyModal);
    });
  }

  // --- Event Listeners: Contact Modal ---
  if (closeContactBtn) {
    closeContactBtn.addEventListener('click', () => closeModal(contactModal));
  }
  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) closeModal(contactModal);
    });
  }

  // --- Global ESC key to close any active modal or drawer ---
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  // --- Event Listeners: Bottom Strip Certificate Cards ---
  carouselCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      // Set active card
      carouselCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      // Scroll smoothly into view
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });

      // Open the certificate preview directly
      const certKey = card.getAttribute('data-cert');
      if (certKey) {
        openCertificate(certKey);
      }
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

});
