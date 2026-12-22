/* Your contact links. Fill in the ones you want, keep the quotes, save.
   Blank ones stay hidden, and the Contact section appears once one is filled in. */
const CONTACT = {
  email: '',      // e.g. 'you@example.com'
  linkedin: '',   // e.g. 'https://www.linkedin.com/in/your-name/'
  github: ''      // e.g. 'https://github.com/your-name'
};

(function () {
  const row = document.getElementById('contact-links');
  if (!row) return;
  const add = (text, href) => {
    const a = document.createElement('a');
    a.href = href; a.textContent = text; a.style.padding = '9px 0';
    row.appendChild(a);
  };
  if (CONTACT.email) add(CONTACT.email, 'mailto:' + CONTACT.email);
  if (CONTACT.linkedin) add('LinkedIn', CONTACT.linkedin);
  if (CONTACT.github) add('GitHub', CONTACT.github);
  if (row.children.length) document.querySelectorAll('[data-contact]').forEach((el) => { el.hidden = false; });
})();
