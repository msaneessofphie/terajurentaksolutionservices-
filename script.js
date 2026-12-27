(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const button = document.querySelector('.menu');
  const nav = document.querySelector('.navlinks');
  if (button && nav) {
    const setOpen = (open) => {
      button.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    };
    button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        button.focus();
      }
    });
    const desktop = window.matchMedia('(min-width: 821px)');
    desktop.addEventListener('change', () => setOpen(false));
  }
  const form = document.querySelector('#enquiry-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const field = (name) => String(data.get(name) || '').trim();
      const subject = 'Teraju Rentak enquiry - ' + field('service');
      const body = [
        'Hello Teraju Rentak Solutions & Services,',
        '',
        'I would like to enquire about your services.',
        '',
        'Full name: ' + field('name'),
        'Company: ' + (field('company') || 'Not provided'),
        'Email: ' + field('email'),
        'Phone: ' + (field('phone') || 'Not provided'),
        'Service: ' + field('service'),
        'Project location: ' + (field('location') || 'Not provided'),
        '',
        'Enquiry details:',
        field('message'),
        '',
        'Thank you.'
      ].join('\n');
      const status = document.querySelector('#form-status');
      status.hidden = false;
      status.textContent = 'Your email app should open with your enquiry. Review it and send it there. If nothing opens, email terajurentaksolutionservices@gmail.com directly.';
      window.location.href = 'mailto:terajurentaksolutionservices@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
