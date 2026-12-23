const projects = {
  max: [
    { src: 'projects/max-01.jpg', title: 'Traditional residence', alt: 'Traditional residential render with pitched roofs and landscaped grounds' },
    { src: 'projects/max-02.jpg', title: 'Modern courtyard residence', alt: 'Two-storey modern residence surrounded by trees' },
    { src: 'projects/max-03.jpg', title: 'Contemporary residence', alt: 'Contemporary white residence with timber accents and a paved driveway' }
  ],
  revit: [
    { src: 'projects/revit-01.png', title: '', alt: 'Aerial view of a residential tower with rooftop pools' },
    { src: 'projects/revit-02.png', title: '', alt: 'Aerial view of a tower with timber accents and a rooftop pool' },
    { src: 'projects/revit-03.png', title: '', alt: 'Residential tower exterior with rooftop terraces' },
    { src: 'projects/revit-04.png', title: '', alt: 'Residential tower with balconies and rooftop landscaping' },
    { src: 'projects/revit-05.png', title: '', alt: 'Aerial view of a residential tower with vertical timber panels' }
  ],
  sketchup: [
    { src: 'projects/sketchup-01.png', title: '', alt: 'Modern residential exterior with timber accents and a glazed terrace' }
  ],
  interior: [
    { src: 'projects/interior-01.png', title: '', alt: 'Bedroom with an arched green headboard and timber ceiling' },
    { src: 'projects/interior-02.png', title: '', alt: 'Living room with a cream sectional and wood slat wall' },
    { src: 'projects/interior-03.png', title: '', alt: 'Timber kitchen with a garden-facing window' }
  ]
};

const gallery = document.querySelector('.gallery');
const image = gallery.querySelector('.gallery-image');
const backdrop = gallery.querySelector('.gallery-backdrop');
const empty = gallery.querySelector('.gallery-empty');
const caption = gallery.querySelector('.gallery-caption');
const count = gallery.querySelector('.gallery-count');
const heading = caption.querySelector('h3');
const controls = gallery.querySelector('.gallery-controls');
const categories = [...gallery.querySelectorAll('[data-category]')];
let category = 'max';
let index = 0;

function renderGallery() {
  const items = projects[category];
  const item = items[index];
  image.hidden = !item;
  empty.hidden = !!item;
  caption.hidden = !item;
  controls.hidden = items.length < 2;
  if (item) {
    image.classList.remove('image-enter');
    image.src = item.src;
    void image.offsetWidth;
    image.classList.add('image-enter');
    image.alt = item.alt;
    backdrop.style.backgroundImage = 'url("' + item.src + '")';
    count.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
    heading.textContent = item.title;
    heading.hidden = !item.title;
  } else {
    image.removeAttribute('src');
    backdrop.style.backgroundImage = 'none';
  }
  categories.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
}

function moveGallery(direction) {
  const length = projects[category].length;
  if (length < 2) return;
  index = (index + direction + length) % length;
  renderGallery();
}

categories.forEach(button => button.addEventListener('click', () => {
  category = button.dataset.category;
  index = 0;
  renderGallery();
}));
gallery.querySelector('.previous').addEventListener('click', () => moveGallery(-1));
gallery.querySelector('.next').addEventListener('click', () => moveGallery(1));
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    moveGallery(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
let touchStart = null;
gallery.querySelector('.gallery-stage').addEventListener('touchstart', event => {
  touchStart = event.changedTouches[0].screenX;
}, { passive: true });
gallery.querySelector('.gallery-stage').addEventListener('touchend', event => {
  if (touchStart === null) return;
  const distance = event.changedTouches[0].screenX - touchStart;
  if (Math.abs(distance) > 45) moveGallery(distance > 0 ? -1 : 1);
  touchStart = null;
}, { passive: true });
renderGallery();




