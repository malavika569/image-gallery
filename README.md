# Image Gallery

Responsive image gallery with filters, hover effects, smooth transitions, and a lightbox (next/prev + keyboard navigation).

## Run
- Open `index.html` in your browser.

## Add images
1. In `index.html`, duplicate a `figure.gallery-item` inside the `.gallery` section.
2. Set `data-category` to one of the existing categories (e.g., `nature`, `city`, `people`, `animals`) or create a new category name.
3. Update the `img src`, `alt`, and `figcaption`.

Example:
```html
<figure class="gallery-item" data-category="nature">
	<img src="your-image.jpg" alt="Short descriptive text" loading="lazy">
	<figcaption>Your Caption</figcaption>
</figure>
```

## Add categories
1. In the filters section of `index.html`, add a new button:
```html
<button class="filter-btn" data-filter="architecture" aria-pressed="false">Architecture</button>
```
2. Use the same category value in `data-category` on your items.

No JavaScript changes are required; the filter system is data-attribute driven.

## Keyboard and gestures
- Escape: Close lightbox
- Left/Right arrows: Previous/Next image
- Click backdrop: Close lightbox

## Responsive
- 3 columns on desktop, 2 on tablets, 1 on mobile (CSS grid)

## Customization
- Adjust sizes, colors, and transitions in `styles.css`
- Grid columns: edit `.gallery` and media queries
- Hover intensity: `.gallery-item:hover img`
