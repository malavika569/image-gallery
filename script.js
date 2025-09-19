// Gallery filtering
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

function applyFilter(category) {
    galleryItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');
        const shouldShow = category === 'all' || itemCategory === category;
        if (shouldShow) {
            item.classList.remove('is-hidden');
        } else {
            item.classList.add('is-hidden');
        }
    });
}

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        filterButtons.forEach((b) => {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        const category = btn.getAttribute('data-filter');
        applyFilter(category);
    });
});

// Lightbox logic
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxCaption = document.querySelector('.lightbox-caption');
const btnClose = document.querySelector('.lightbox-close');
const btnPrev = document.querySelector('.lightbox-prev');
const btnNext = document.querySelector('.lightbox-next');

let currentIndex = -1;

function getVisibleItems() {
    return galleryItems.filter((item) => !item.classList.contains('is-hidden'));
}

function openLightbox(index) {
    const visible = getVisibleItems();
    if (visible.length === 0) return;
    currentIndex = Math.max(0, Math.min(index, visible.length - 1));
    const figure = visible[currentIndex];
    const img = figure.querySelector('img');
    const caption = figure.querySelector('figcaption')?.textContent || '';
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || caption;
    lightboxCaption.textContent = caption;
    lightbox.removeAttribute('hidden');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
        lightbox.setAttribute('hidden', '');
        lightboxImage.removeAttribute('src');
    }, 200);
}

function showNext(delta) {
    const visible = getVisibleItems();
    if (visible.length === 0) return;
    currentIndex = (currentIndex + delta + visible.length) % visible.length;
    const figure = visible[currentIndex];
    const img = figure.querySelector('img');
    const caption = figure.querySelector('figcaption')?.textContent || '';
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt || caption;
    lightboxCaption.textContent = caption;
}

// Wire thumbnails to open lightbox
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        // compute index among visible items to respect filters
        const visible = getVisibleItems();
        const visibleIndex = visible.indexOf(item);
        openLightbox(visibleIndex >= 0 ? visibleIndex : 0);
    });
});

// Controls
btnClose.addEventListener('click', closeLightbox);
btnPrev.addEventListener('click', () => showNext(-1));
btnNext.addEventListener('click', () => showNext(1));

// Keyboard navigation
window.addEventListener('keydown', (e) => {
    const isOpen = lightbox.getAttribute('aria-hidden') === 'false';
    if (!isOpen) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showNext(-1);
    if (e.key === 'ArrowRight') showNext(1);
});

// Close when clicking backdrop
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

// Initialize: ensure all visible
applyFilter('all');

