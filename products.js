var productData = {
  'bats-belfry-jsk': {
    name: 'Bats in the Belfry JSK',
    desc: 'Cotton lace, detachable bows and straps',
    price: 250,
    material: 'Cotton lace with detachable bows and adjustable straps',
    description: 'A charming gothic Lolita jumper skirt featuring bat motifs and delicate lace trim.',
    images: ['BatsInTheBelfryJSK1.jpg','BatsInTheBelfryJSK2.jpg','BatsInTheBelfryJSK3.jpg','BatsInTheBelfryJSK4.jpg']
  },
  'bats-belfry-skirt': {
    name: 'Bats in the Belfry Skirt',
    desc: 'High waist, pintucks & ribbon',
    price: 132,
    material: 'High-quality cotton with pintucks and ribbon details',
    description: 'A high-waisted skirt adorned with bat motifs and elegant pintucks.',
    images: ['BatsintheBelfrySkirt.jpg','BatsintheBelfrySkirt2.jpg','BatsintheBelfrySkirt3.jpg','BatsintheBelfrySkirt4.jpg']
  },
  'dessert-cats-jsk': {
    name: 'Dessert Cats JSK',
    desc: 'Sweet pastel colorway',
    price: 280,
    material: 'Classic silhouette in soft cotton blend, pastel colorway',
    description: 'An adorable jumper skirt featuring playful cats in sweet pastel colors.',
    images: ['DessertcatsJSK1.jpg','DessertcatsJSK2.jpg','DessertcatsJSK3.jpg','DessertcatsJSK4.jpg','DessertcatsBlackJSK1.jpg','DessertcatsBlackJSK2.jpg','DessertcatsBlackJSK3.jpg','DessertcatsBlackJSK4.jpg']
  },
  'dessert-cats-op': {
    name: 'Dessert Cats OP',
    desc: 'One-piece dress, classic silhouette',
    price: 320,
    material: 'Classic silhouette in soft cotton blend',
    description: 'An adorable one-piece dress featuring playful cats enjoying various desserts.',
    images: ['DessertcatsOP.jpg','DessertcatsOP1.jpg','DessertcatsOP2.jpg','DessertcatsOP3.jpg','DessertcatsOP4.jpg','DessertcatsOP5.jpg']
  },
  'dessert-cats-skirt': {
    name: 'Dessert Cats Skirt',
    desc: 'High-waisted skirt, dessert print',
    price: 175,
    material: 'Cotton blend with dessert cats print',
    description: 'A sweet high-waisted skirt featuring the beloved dessert cats print.',
    images: ['DessertcatsSkirt1.jpg','DessertcatsSkirt2.jpg','DessertcatsSkirt3.jpg','DessertcatsSkirt4.jpg','DessertcatsSkirt5.jpg']
  },
  'dessert-cats-bonnet': {
    name: 'Dessert Cats Bonnet',
    desc: 'Victorian-style bonnet',
    price: 65,
    material: '100% Cotton with lace trim',
    description: 'A charming Victorian-style bonnet featuring the whimsical dessert cats print.',
    images: ['DessertcatsBonnet1.jpg','DessertcatsBonnet2.jpg','DessertcatsBonnet3.jpg','DessertcatsBonnet4.jpg','DessertcatsBonnet5.jpg']
  },
  'dessert-cats-cat-hat': {
    name: 'Dessert Cats Cat Hat',
    desc: 'Cat-eared hat, 100% Cotton',
    price: 40,
    material: '100% Cotton',
    description: 'A cute cat-eared hat featuring the beloved dessert cats print.',
    images: ['DessertcatsCatHat1.jpg','DessertcatsCatHat2.jpg','DessertcatsCatHat3.jpg','DessertcatsCatHat4.jpg','DessertcatsCatHat5.jpg']
  },
  'dessert-cats-ribbon': {
    name: 'Dessert Cats Ribbon Head Piece',
    desc: 'Bow headpiece',
    price: 30,
    material: 'Printed on cotton fabric',
    description: 'A charming ribbon headpiece printed with the whimsical dessert cats design.',
    images: ['DessertcatsRibbonHeadPiece1.jpg','DessertcatsRibbonHeadPiece2.jpg','DessertcatsRibbonHeadPiece3.jpg','DessertcatsRibbonHeadPiece4.jpg','DessertcatsRibbonHeadPiece5.jpg']
  },
  'madame-cirque-skirt': {
    name: 'Madame Agneaus cirque Skirt',
    desc: 'Adjustable straps, pearl buttons',
    price: 132,
    material: 'Cotton blend with pearl buttons and adjustable straps',
    description: 'Step right up! This circus-themed skirt features a whimsical print and elegant details.',
    images: ['MadameAgneauscirqueSkirt1.jpg','MadameAgneauscirqueSkirt2.jpg']
  }
};

var nameToId = {};
Object.keys(productData).forEach(function(id) {
  nameToId[productData[id].name] = id;
});

// Gallery state (shared between pages via same variable name)
var galleryState = {};

// SHARED CART & FAVORITES FUNCTIONS

function updateNavCounts() {
  var cart = JSON.parse(sessionStorage.getItem('lolitaCart') || '[]');
  var favorites = JSON.parse(localStorage.getItem('lolitaFavorites') || '[]');
  var cc = document.getElementById('cartCount');
  var fc = document.getElementById('favoritesCount');
  if (cc) cc.textContent = cart.length;
  if (fc) fc.textContent = favorites.length;
}

function addToCart(name, price) {
  var n = document.createElement('div');
  n.className = 'notification';
  n.textContent = '🛒 ' + name + ' added to cart! ($' + price + ')';
  document.body.appendChild(n);
  setTimeout(function() { n.remove(); }, 2000);
  var cart = JSON.parse(sessionStorage.getItem('lolitaCart') || '[]');
  cart.push({ name: name, price: price, time: new Date().toISOString() });
  sessionStorage.setItem('lolitaCart', JSON.stringify(cart));
  updateNavCounts();
}

function toggleFavorite(btn, name) {
  var isFav = btn.classList.contains('favorited');
  if (isFav) {
    btn.classList.remove('favorited');
    btn.innerHTML = btn.classList.contains('fav-btn-small') ? '♡ Fav' : '♡ Add to Favorites';
    var fav = JSON.parse(localStorage.getItem('lolitaFavorites') || '[]');
    fav = fav.filter(function(i) { return i !== name; });
    localStorage.setItem('lolitaFavorites', JSON.stringify(fav));
    showNotification('💔 ' + name + ' removed from favorites');
  } else {
    btn.classList.add('favorited');
    btn.innerHTML = btn.classList.contains('fav-btn-small') ? '♥ Fav' : '♥ Favorited!';
    var fav = JSON.parse(localStorage.getItem('lolitaFavorites') || '[]');
    if (!fav.includes(name)) fav.push(name);
    localStorage.setItem('lolitaFavorites', JSON.stringify(fav));
    showNotification('💖 ' + name + ' added to favorites!');
  }
  updateNavCounts();
}

function showNotification(msg) {
  var n = document.createElement('div');
  n.className = 'notification';
  n.textContent = msg;
  document.body.appendChild(n);
  setTimeout(function() { n.remove(); }, 2000);
}

function restoreFavorites() {
  var fav = JSON.parse(localStorage.getItem('lolitaFavorites') || '[]');
  document.querySelectorAll('.fav-btn, .fav-btn-small').forEach(function(btn) {
    var name = (btn.closest('.product-card')?.querySelector('.product-title')?.textContent ||
                btn.closest('.item-detail-page')?.querySelector('h2')?.textContent || '').replace(/^[^\s]+\s/, '');
    if (name && fav.includes(name.trim())) {
      btn.classList.add('favorited');
      btn.innerHTML = btn.classList.contains('fav-btn-small') ? '♥ Fav' : '♥ Favorited!';
    }
  });
}

// SHARED GALLERY FUNCTIONS

function updateNavPosition(itemId) {
  setTimeout(function() {
    var wrapper = document.getElementById('wrapper-' + itemId);
    var prev = document.getElementById('prev-' + itemId);
    var next = document.getElementById('next-' + itemId);
    if (wrapper && prev && next) {
      var h = wrapper.offsetHeight;
      prev.style.top = (h / 2) + 'px';
      next.style.top = (h / 2) + 'px';
    }
  }, 100);
}

function changeImage(itemId, dir) {
  var p = productData[itemId];
  if (!p) return;
  var idx = (galleryState[itemId] || 0) + dir;
  var len = p.images.length;
  idx = ((idx % len) + len) % len;
  setImage(itemId, idx);
}

function setImage(itemId, idx) {
  galleryState[itemId] = idx;
  var p = productData[itemId];
  var main = document.getElementById('mainImg-' + itemId);
  if (main) {
    main.src = 'images/' + p.images[idx];
    main.onload = function() { updateNavPosition(itemId); };
  }
  document.querySelectorAll('#gallery-' + itemId + ' .gallery-dot').forEach(function(d, i) { d.classList.toggle('active', i === idx); });
  document.querySelectorAll('#gallery-' + itemId + ' .gallery-thumb').forEach(function(t, i) { t.classList.toggle('active', i === idx); });
}

function generateProductCards(containerId) {
  var grid = document.getElementById(containerId);
  if (!grid) return;
  var html = '';
  Object.keys(productData).forEach(function(id) {
    var p = productData[id];
    var esc = p.name.replace(/'/g, "\\'");
    html += '<div class="product-card" data-name="' + p.name + '" data-desc="' + p.desc + '" data-price="' + p.price + '">' +
      '<button class="item-btn" data-item="' + id + '" style="width:100%;padding:0;background:none;border:none;cursor:pointer;">' +
      '<div><img src="images/' + p.images[0] + '" style="width:90%" alt="' + p.name + '"></div>' +
      '<div class="product-title">' + p.name + '</div>' +
      '<div class="product-desc">' + p.desc + '</div>' +
      '<div class="price">$' + p.price + '</div></button>' +
      '<div class="action-buttons">' +
      '<button class="cart-btn-small" onclick="event.stopPropagation();addToCart(\'' + esc + '\',' + p.price + ')">🛒 Cart</button>' +
      '<button class="fav-btn-small" onclick="event.stopPropagation();toggleFavorite(this,\'' + esc + '\')">♡ Fav</button>' +
      '</div></div>';
  });
  grid.innerHTML = html;
}

function generateItemDetail(itemId, backFunctionName, backButtonText) {
  var p = productData[itemId];
  if (!p) return;
  var detail = document.getElementById('itemDetailContent');
  if (!detail) return;
  if (!galleryState[itemId]) galleryState[itemId] = 0;
  var idx = galleryState[itemId];
  var imgs = p.images;
  var esc = p.name.replace(/'/g, "\\'");
  var dots = imgs.map(function(_, i) { return '<button class="gallery-dot' + (i === idx ? ' active' : '') + '" onclick="setImage(\'' + itemId + '\',' + i + ')"></button>'; }).join('');
  var thumbs = imgs.map(function(img, i) { return '<img class="gallery-thumb' + (i === idx ? ' active' : '') + '" src="images/' + img + '" onclick="setImage(\'' + itemId + '\',' + i + ')">'; }).join('');
  detail.innerHTML =
    '<button class="back-btn" onclick="' + backFunctionName + '()">← ' + backButtonText + '</button>' +
    '<h2>' + p.name + '</h2>' +
    '<div class="gallery-container" id="gallery-' + itemId + '">' +
    '<div class="gallery-main-wrapper" id="wrapper-' + itemId + '">' +
    '<img class="gallery-main" src="images/' + imgs[idx] + '" alt="' + p.name + '" id="mainImg-' + itemId + '" onload="updateNavPosition(\'' + itemId + '\')">' +
    '</div>' +
    (imgs.length > 1 ? '<button class="gallery-nav gallery-prev" id="prev-' + itemId + '" onclick="changeImage(\'' + itemId + '\',-1)">‹</button>' : '') +
    (imgs.length > 1 ? '<button class="gallery-nav gallery-next" id="next-' + itemId + '" onclick="changeImage(\'' + itemId + '\',1)">›</button>' : '') +
    '<div class="gallery-dots">' + dots + '</div>' +
    '<div class="gallery-thumbnails">' + thumbs + '</div>' +
    '</div>' +
    '<div class="material-info"><strong>Material:</strong> ' + p.material + '</div>' +
    '<p style="margin-top:1rem;font-size:1.1rem;">' + p.description + '</p>' +
    '<p class="price" style="font-size:1.8rem;margin:1rem 0;">$' + p.price.toFixed(2) + '</p>' +
    '<div class="action-buttons" style="justify-content:flex-start;">' +
    '<button class="cart-btn" onclick="addToCart(\'' + esc + '\',' + p.price + ')">🛒 Add to Cart</button>' +
    '<button class="fav-btn" onclick="toggleFavorite(this,\'' + esc + '\')">♡ Add to Favorites</button>' +
    '</div>';
}

function filterProducts(searchInputId, productGridId, noResultsId) {
  var term = document.getElementById(searchInputId).value.toLowerCase().trim();
  var cards = document.querySelectorAll('#' + productGridId + ' .product-card');
  var noRes = document.getElementById(noResultsId);
  var count = 0;
  var rc = document.getElementById('resultsCount');
  if (!rc) {
    rc = document.createElement('div');
    rc.id = 'resultsCount';
    rc.className = 'results-count';
    document.getElementById(productGridId).parentNode.insertBefore(rc, document.getElementById(productGridId));
  }
  cards.forEach(function(c) {
    var n = (c.getAttribute('data-name') || '').toLowerCase();
    var d = (c.getAttribute('data-desc') || '').toLowerCase();
    var pr = c.getAttribute('data-price') || '';
    if (!term || n.indexOf(term) > -1 || d.indexOf(term) > -1 || pr.indexOf(term) > -1) { c.style.display = ''; count++; }
    else { c.style.display = 'none'; }
  });
  rc.textContent = term ? 'Showing ' + count + ' of ' + cards.length + ' products' : '';
  rc.style.display = term ? 'block' : 'none';
  if (noRes) noRes.classList.toggle('hidden', !(term && count === 0));
}

function attachItemListeners(onItemClick) {
  document.querySelectorAll('.item-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      var itemId = btn.getAttribute('data-item');
      if (itemId) onItemClick(itemId);
    });
  });
}