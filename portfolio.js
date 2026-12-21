const sizes = [[760, 570], [760, 570], [760, 1013], [760, 1013], [760, 1013], [760, 570], [760, 1013], [760, 1013], [760, 570], [760, 1013], [760, 570], [760, 1013], [760, 1013], [760, 570], [760, 1013], [760, 1013], [760, 570], [760, 570], [760, 1013], [760, 570], [760, 1013], [760, 1013], [760, 570], [760, 1013], [760, 1013], [760, 570], [760, 1013], [760, 1013], [760, 570], [760, 570], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 570], [760, 1013], [760, 570], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [527, 1024], [760, 1013], [760, 1013], [760, 570], [760, 1013], [760, 570], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 570], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 547], [760, 1013], [760, 570], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 570], [760, 570], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013], [760, 1013]];
const groups = {
  Sea: [35,25,13,71,32,18,56,45,7,69,20,47,55,26,12,76,11,61,52,21,62,24,46,68,31,43,70,6,27,53,33,50,37,58,72,77,80,81,85],
  Mountain: [63,9,44,2,51,17,29,86,40,14,57,73,5,30,83,48,22,54,38,28,42,65,75,59,60,79,82,84],
  City: [19,74,36,23,16,66,34,8,78,0,3,15,41,1,67,10,39,4,49,64]
};
const slides = [
  [71, 'Halkidiki, Greece', 'A boat beside the rocky coast of Halkidiki'],
  [44, 'Pirin, Bulgaria', 'Alpine lakes between the peaks of Pirin'],
  [36, 'Sofia, Bulgaria', 'Sofia under pink evening clouds']
];
const $ = selector => document.querySelector(selector);
const pad = n => String(n).padStart(2,'0');
const viewer = $('#viewer');
let slide = 0, group, current;
function feature(step) {
  slide = (slide + step + slides.length) % slides.length;
  const [id, place, alt] = slides[slide];
  $('#cover').src = 'photos/'+id+'.jpg';
  $('#cover').alt = alt;
  $('#cover').style.objectPosition = slide ? 'center' : '';
  $('.place span').textContent = place;
  $('#number').textContent = pad(slide+1);
  $('.track').style.setProperty('--offset',slide*100+'%');
}
function show(index) {
  const ids = groups[group];
  current = (index + ids.length) % ids.length;
  $('#viewer img').src = 'photos/'+ids[current]+'.jpg';
  $('#viewer img').alt = group+' aerial photograph '+(current+1);
  $('#viewer span').textContent = group+'  ·  '+pad(current+1)+' / '+ids.length;
  if (!viewer.open) viewer.showModal();
}
function controls(element, move) {
  element.querySelector('.prev').onclick = () => move(-1);
  element.querySelector('.next').onclick = () => move(1);
  let start;
  element.ontouchstart = e => start = e.touches[0];
  element.ontouchend = e => {
    const end = e.changedTouches[0];
    const dx = end.clientX-start.clientX;
    if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)) move(dx<0?1:-1);
  };
}
controls($('.hero'), feature);
controls(viewer, step => show(current+step));
document.querySelectorAll('.close').forEach(button => button.onclick = () => button.closest('dialog').close());
document.addEventListener('keydown', e => {
  const step = {ArrowLeft:-1, ArrowRight:1}[e.key];
  if (!step || $('#bio').open) return;
  if (viewer.open) show(current+step);
  else if (!group) feature(step);
});
$('#collections small').textContent = Object.values(groups).flat().length+' photographs';
$('.cards').innerHTML = Object.entries(groups).map(([name,ids]) =>
  `<a href="#${name.toLowerCase()}"><img src="photos/${ids[0]}s.jpg" alt=""><h3>${name}</h3><svg><use href="#arrow"/></svg></a>`
).join('');
function render() {
  viewer.close();
  group = Object.keys(groups).find(name => location.hash === '#'+name.toLowerCase());
  document.body.classList.toggle('inner', !!group);
  $('#gallery').hidden = !group;
  document.querySelectorAll('nav a').forEach(a => {
    if (a.hash === '#'+(group || 'Home').toLowerCase()) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  document.title = (group || 'Aerial Photography')+' — Nikolai Ivanov';
  if (group) {
    $('#gallery h1').textContent = group;
    $('#gallery small').textContent = groups[group].length+' photographs';
    $('.grid').innerHTML = groups[group].map((id,i) =>
      `<button data-index="${i}"><img width="${sizes[id][0]}" height="${sizes[id][1]}" loading="lazy" src="photos/${id}s.jpg" alt="View ${group} photograph ${i+1}"></button>`
    ).join('');
  }
  if (location.hash === '#collections') $('#collections').scrollIntoView();
  else window.scrollTo(0,0);
}
$('.grid').onclick = e => {
  const button = e.target.closest('button');
  if (button) show(Number(button.dataset.index));
};
window.addEventListener('hashchange', render);
render();
