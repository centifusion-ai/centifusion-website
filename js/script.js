// Phone menu
const menuButton = document.getElementById('menu');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
}

menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

// Contact form: opens the visitor's email app with the message filled in
const form = document.getElementById('form');

if (form) {
  const value = (id) => document.getElementById(id).value.trim();

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const subject = `Website enquiry: ${value('need')}`;
    const body = [
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      `Company: ${value('company') || '-'}`,
      `Need: ${value('need')}`,
      '',
      value('msg'),
    ].join('\r\n');

    window.location.href =
      `mailto:info@centifusion.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    document.getElementById('note').textContent =
      'If no email window opened, write to info@centifusion.com directly.';
  });
}
