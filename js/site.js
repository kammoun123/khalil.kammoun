// 1. Menu sur mobile
const nav = document.querySelector('nav');
const bouton = document.createElement('button');
bouton.type = 'button';
bouton.className = 'menu';
bouton.textContent = 'Menu';
bouton.setAttribute('aria-expanded', 'false');
nav.before(bouton);
document.documentElement.classList.add('js');

bouton.addEventListener('click', () => {
  const ouvert = nav.classList.toggle('ouvert');
  bouton.setAttribute('aria-expanded', ouvert);
});

// 2. Formulaire de contact : ouvre la messagerie avec le message prêt
const contact = document.querySelector('#contact');
if (contact) {
  contact.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(contact);
    const corps = `${d.get('message')}\n\n${d.get('nom')} (${d.get('email')})`;
    location.href = contact.getAttribute('action') +
      `?subject=${encodeURIComponent(d.get('sujet'))}&body=${encodeURIComponent(corps)}`;
  });
}
