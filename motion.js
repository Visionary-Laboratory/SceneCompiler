const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const still = document.querySelector('#still');
still.onclick = e => {
  if (e.target.tagName !== 'IMG') still.close();
};
const wall = document.querySelector('.wall');
const toggle = document.querySelector('#motion-toggle');
const clip = wall.querySelector('video');
const phone = matchMedia('(max-width:760px)');
let enabled = !reduced.matches;
let visible = false;
function updateButton(){
  toggle.textContent = clip.paused ? '\u25b6' : '\u2161';
  toggle.setAttribute('aria-label', (clip.paused ? 'Play' : 'Pause') + ' background video');
}
function playback(){
  if (enabled && visible) clip.play().catch(updateButton);
  else clip.pause();
}
function layout(){
  clip.poster = 'assets/clips/wall-' + (phone.matches ? 'phone' : 'wide') + '.webp';
}
layout();
phone.addEventListener('change', () => {layout();clip.load();playback()});
clip.onplay = clip.onpause = updateButton;
updateButton();
toggle.onclick = () => {enabled = clip.paused;playback()};
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;playback()}).observe(wall);
