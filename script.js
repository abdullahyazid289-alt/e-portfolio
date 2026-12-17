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

const flip = document.querySelector('#flip-toggle');
const card = document.querySelector('#profile-card');
const front = document.querySelector('#profile-front');
const back = document.querySelector('#profile-back');
flip.addEventListener('click', () => {
  const turned = card.classList.toggle('flipped');
  flip.setAttribute('aria-pressed', String(turned));
  front.inert = turned; back.inert = !turned;
  front.setAttribute('aria-hidden', String(turned)); back.setAttribute('aria-hidden', String(!turned));
  flip.textContent = turned ? '↻ Flip back to my profile' : '↻ Flip to see my skills & education';
});
