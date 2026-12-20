// Set this to the confirmed EK Enterprises business email before launch.
// Leaving it empty enables a transparent, local-only preview.
const BUSINESS_EMAIL = '';
const nav = document.querySelector('#navigation');
const toggle = document.querySelector('.menu-toggle');
function closeMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.querySelector('span').textContent = '+';
}
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('span').textContent = open ? '−' : '+';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    toggle.focus();
  }
});
const form = document.querySelector('#project-form');
const result = document.querySelector('#inquiry-result');
const output = document.querySelector('#inquiry-text');
const status = document.querySelector('#result-status');
const service = document.querySelector('#service-select');
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  service.value = link.dataset.service;
}));
if (BUSINESS_EMAIL) {
  const label = document.querySelector('#contact-email-label');
  const contact = document.createElement('a');
  contact.textContent = BUSINESS_EMAIL;
  contact.href = 'mailto:' + BUSINESS_EMAIL;
  label.replaceChildren(contact);
  document.querySelector('#inquiry-submit').replaceChildren('Open email draft ↗');
  document.querySelector('#form-note').textContent = 'This opens an email draft in your email app. Your information is not stored on this website.';
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const f = new FormData(form);
  const subject = 'EK Enterprises project inquiry' + (f.get('service') ? ': ' + f.get('service') : '');
  const body = [
    'Hello EK Enterprises,',
    '',
    String(f.get('message')).trim(),
    '',
    'Name: ' + String(f.get('name')).trim(),
    'Business: ' + (String(f.get('business')).trim() || 'Not provided'),
    'Email: ' + String(f.get('email')).trim(),
    'Service: ' + (f.get('service') || 'Not sure yet')
  ].join('\n');
  output.value = subject + '\n\n' + body;
  result.hidden = false;
  status.textContent = BUSINESS_EMAIL ?
    'An email draft can be opened in your email app. You can also copy your inquiry below.' :
    'Your inquiry is ready to copy. Nothing has been sent.';
  if (BUSINESS_EMAIL) window.location.href = 'mailto:' + BUSINESS_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  result.scrollIntoView({block:'nearest', behavior:'smooth'});
});
document.querySelector('#copy-inquiry').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = 'Inquiry copied.';
  } catch {
    output.focus();
    output.select();
    status.textContent = 'Select and copy the prepared text using your keyboard.';
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
