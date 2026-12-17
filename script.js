const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
const photo = document.querySelector('.portrait');
photo.addEventListener('error', () => { photo.hidden = true; });
if (photo.complete && !photo.naturalWidth) photo.hidden = true;
