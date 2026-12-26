(() => {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const marketing = document.getElementById('marketing-view');
  const control = document.getElementById('control-view');
  const isControl = path === '/control-center';
  marketing.hidden = isControl;
  control.hidden = !isControl;
  document.title = isControl
    ? 'SaaS Control Center Preview — Vescio Vector'
    : 'Vescio Vector — Build better systems around every player';
  document.body.classList.toggle('is-control', isControl);

  const dialog = document.getElementById('demo-dialog');
  const demoForm = document.getElementById('demo-form');
  const demoSuccess = document.getElementById('demo-success');
  const showDemo = () => {
    if (!dialog) return;
    demoForm.hidden = false;
    demoSuccess.hidden = true;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };
  const closeDemo = () => {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  };
  document.querySelectorAll('[data-open-demo]').forEach((button) => button.addEventListener('click', showDemo));
  document.querySelectorAll('[data-close-demo]').forEach((button) => button.addEventListener('click', closeDemo));
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) closeDemo();
  });
  demoForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    demoForm.hidden = true;
    demoSuccess.hidden = false;
  });

  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const primaryNav = document.querySelector('.primary-nav');
  menuToggle?.addEventListener('click', () => {
    const open = primaryNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  primaryNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    primaryNav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
  }));

  document.querySelectorAll('.billing-option').forEach((option) => option.addEventListener('click', () => {
    const period = option.dataset.period;
    document.querySelectorAll('.billing-option').forEach((item) => {
      const selected = item === option;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('.price-value').forEach((price) => {
      price.textContent = price.dataset[period];
    });
    document.querySelectorAll('.billed-note').forEach((note) => {
      note.textContent = period === 'yearly' ? 'Billed annually · illustrative rate' : 'Billed monthly';
    });
  }));

  if (!isControl) return;

  const tabButtons = [...document.querySelectorAll('[data-admin-tab]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const title = document.getElementById('admin-page-title');
  const subtitle = document.getElementById('admin-page-subtitle');
  const labels = {
    overview: ['Good morning, Alex ✦', 'A clear look at the Vescio network today.'],
    academies: ['Academy workspaces', 'Accounts and program activity across the sample network.'],
    pipeline: ['CRM pipeline', 'A snapshot of prospective academy conversations.'],
    subscriptions: ['Subscriptions', 'Plan status and renewals across the sample network.'],
    activity: ['Platform activity', 'Recent events across the illustrative Vescio network.'],
  };
  const adminSidebar = document.getElementById('admin-sidebar');
  const menuButton = document.querySelector('.sidebar-toggle');
  const toast = document.getElementById('admin-toast');
  let toastTimer;
  const showToast = (message = 'Design preview only — no live action was taken.') => {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2500);
  };
  const setTab = (name) => {
    tabButtons.forEach((button) => {
      const active = button.dataset.adminTab === name;
      button.classList.toggle('is-active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    panels.forEach((panel) => { panel.hidden = panel.dataset.panel !== name; });
    if (labels[name]) {
      title.textContent = labels[name][0];
      subtitle.textContent = labels[name][1];
    }
    document.getElementById('admin-search').value = '';
    filterCurrentView('');
    adminSidebar.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  tabButtons.forEach((button) => button.addEventListener('click', () => setTab(button.dataset.adminTab)));
  document.querySelectorAll('[data-admin-tab-link]').forEach((button) => button.addEventListener('click', () => setTab(button.dataset.adminTabLink)));
  document.querySelectorAll('[data-admin-notice]').forEach((button) => button.addEventListener('click', () => showToast()));
  document.querySelector('.dismiss-banner')?.addEventListener('click', (event) => event.currentTarget.closest('.demo-banner').remove());
  menuButton?.addEventListener('click', () => {
    const open = adminSidebar.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (event) => {
    if (window.innerWidth <= 760 && adminSidebar.classList.contains('is-open')
      && !adminSidebar.contains(event.target) && !menuButton.contains(event.target)) {
      adminSidebar.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });

  const filterCurrentView = (term) => {
    const panel = panels.find((item) => !item.hidden);
    if (!panel) return;
    const query = term.trim().toLowerCase();
    panel.querySelectorAll('[data-searchable]').forEach((row) => {
      row.hidden = query.length > 0 && !row.textContent.toLowerCase().includes(query);
    });
  };
  const search = document.getElementById('admin-search');
  search?.addEventListener('input', (event) => filterCurrentView(event.currentTarget.value));
  search?.addEventListener('focus', () => search.parentElement.classList.add('is-open'));
  search?.addEventListener('blur', () => {
    if (!search.value) search.parentElement.classList.remove('is-open');
  });
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      search?.focus();
      search?.parentElement.classList.add('is-open');
    }
    if (event.key === 'Escape' && adminSidebar.classList.contains('is-open')) {
      adminSidebar.classList.remove('is-open');
      menuButton?.setAttribute('aria-expanded', 'false');
    }
  });
})();
