/* script.js
   - Dynamically injects 36 product cards
   - Handles Load more (shows in batches)
   - Simple mobile menu + contact form stub
*/

const PRODUCTS_TOTAL = 36;
const BATCH_SIZE = 12; // how many to show per click
let displayed = 0;

// Example product data generation (replace with real data if you have)
const products = Array.from({length: PRODUCTS_TOTAL}).map((_, i) => {
  const id = i + 1;
  return {
    id,
    title: `Product ${id}`,
    desc: `Feature-rich device #${id} — precision hardware & firmware.`,
    img: `assets/products/product${id}.jpg`, // ensure these exist or placeholder will be used
  };
});

const productGrid = document.getElementById('productGrid');
const loadMoreBtn = document.getElementById('loadMore');

function createCardHTML(product) {
  // placeholder if image missing
  const placeholder = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="100%" height="100%" fill="#111"/><text x="50%" y="50%" fill="#777" font-size="24" text-anchor="middle" font-family="Arial">No image</text></svg>`
  );

  const img = document.createElement('img');
  img.loading = 'lazy';
  img.decoding = 'async';
  img.src = product.img;
  img.alt = product.title;
  // fallback to placeholder on error
  img.onerror = () => { img.src = placeholder; };

  const card = document.createElement('article');
  card.className = 'product-card fade-up';
  card.innerHTML = `
    <div class="img-wrap"></div>
    <div class="product-title">${product.title}</div>
    <div class="product-desc">${product.desc}</div>
  `;
  card.querySelector('.img-wrap').appendChild(img);

  return card;
}

function renderNextBatch() {
  const remaining = products.length - displayed;
  const take = Math.min(BATCH_SIZE, remaining);
  const slice = products.slice(displayed, displayed + take);
  slice.forEach(p => {
    const card = createCardHTML(p);
    productGrid.appendChild(card);
  });
  displayed += take;

  // hide button if done
  if (displayed >= products.length) {
    loadMoreBtn.style.display = 'none';
  } else {
    loadMoreBtn.style.display = 'inline-block';
  }
}

// initial render
document.addEventListener('DOMContentLoaded', () => {
  renderNextBatch();

  // Load more click
  loadMoreBtn.addEventListener('click', () => {
    renderNextBatch();
    // smooth scroll to new content
    setTimeout(() => {
      const last = productGrid.children[displayed - 1];
      if (last) last.scrollIntoView({behavior: 'smooth', block: 'center'});
    }, 100);
  });

  // Mobile menu toggle
  window.toggleMenu = function() {
    const mm = document.getElementById('mobileMenu');
    mm.classList.toggle('hidden');
  };

  // simple contact form handler (stub)
  window.submitContact = function(e) {
    e.preventDefault();
    const form = e.target;
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim()
    };
    if (!data.name || !data.email || !data.message) {
      alert('Please fill all fields.');
      return;
    }
    // for now we just show success (replace with real endpoint later)
    alert('Thanks! Message received. We will contact you soon.');
    form.reset();
  };
});
