/* =========================================================================
   LOFTTHEORY.OC — SHARED LISTING DISPLAY
   =========================================================================
   Condition labels, whole-dollar prices, and the incoming / reserve
   treatment. Shop, homepage, product, and sold pages all use this so a
   price never renders with cents and an incoming piece looks the same
   everywhere.

   Year-End Clearance: saleActive(), isOnSale(), and effectivePrice()
   read window.SALE from products.js. Prices stay whole dollars. The sale
   ends on its own after endsOn; ?sale=1 previews it early. Sold listings
   are never on sale.

   Contact details are the ones already on the site (chat widget + footer):
   text 949.538.7182, Instagram @lofttheory.oc.
   ========================================================================= */
(function () {
  var CONDITION_LABEL = {
    'overstock': 'Brand New (Overstock)',
    'open-box': 'Brand New (Open Box)',
    'open-box-with-box': 'Brand New (Open Box)',
    'open-box-no-box': 'Brand New (Open Box)',
    'showroom': 'Showroom Sample',
    'like-new': 'Like New',
    'return': 'Customer Return'
  };

  var RESERVE = {
    phone: '949.538.7182',
    phoneRaw: '9495387182',
    instagram: 'https://instagram.com/lofttheory.oc',
    handle: '@lofttheory.oc',
    cta: 'Reserve with a $50 deposit, fully refundable if pickup is delayed.'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function conditionLabel(condition) {
    if (!condition) return '';
    return CONDITION_LABEL[condition] || String(condition);
  }

  /* Always whole dollars. 420, 420.00, and 420.4 all display as $420. */
  function fmtPrice(n) {
    var dollars = Math.round(Number(n));
    if (!isFinite(dollars)) return '';
    return '$' + dollars.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  /* Calendar date in America/Los_Angeles, YYYY-MM-DD, so the window
     compares as strings and does not depend on the viewer's timezone. */
  function laToday() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(new Date());
    var year = '';
    var month = '';
    var day = '';
    parts.forEach(function (part) {
      if (part.type === 'year') year = part.value;
      if (part.type === 'month') month = part.value;
      if (part.type === 'day') day = part.value;
    });
    return year + '-' + month + '-' + day;
  }

  /* Inclusive startsOn..endsOn. ?sale=1 previews the clearance early. */
  function saleActive() {
    try {
      if (new URLSearchParams(window.location.search).get('sale') === '1') return true;
    } catch (e) {}
    var sale = window.SALE;
    if (!sale || !sale.startsOn || !sale.endsOn) return false;
    var today = laToday();
    return today >= sale.startsOn && today <= sale.endsOn;
  }

  function isOnSale(p) {
    return !!(p && p.available && !p.soldDate && p.salePrice && p.salePrice < p.price && saleActive());
  }

  function effectivePrice(p) {
    return isOnSale(p) ? p.salePrice : p.price;
  }

  /* On sale: sale price is the main number, regular price is struck
     through, and the retail strikethrough is dropped. Otherwise the
     regular price and retail strikethrough are unchanged. */
  function priceBlockHTML(p, opts) {
    opts = opts || {};
    var nowClass = opts.nowClass || 'price-now';
    var wasClass = opts.wasClass || 'price-was';
    var now;
    var was;
    if (isOnSale(p)) {
      now = fmtPrice(p.salePrice);
      was = fmtPrice(p.price);
    } else {
      now = fmtPrice(p && p.price);
      was = p && p.retailPrice ? fmtPrice(p.retailPrice) : '';
    }
    var nowHTML = opts.wrapNow === false ? now : '<span class="' + nowClass + '">' + now + '</span>';
    var wasHTML = was ? '<span class="' + wasClass + '">' + was + '</span>' : '';
    return nowHTML + wasHTML;
  }

  function saleNoteHTML(p) {
    if (!isOnSale(p)) return '';
    var label = (window.SALE && window.SALE.label) || 'Year-End Clearance';
    return '<p class="info-sale">' + escapeHtml(label) + ' through Jan 3</p>';
  }

  function ensureSaleStyles() {
    if (document.getElementById('sale-styles')) return;
    var style = document.createElement('style');
    style.id = 'sale-styles';
    style.textContent = [
      '.sale-banner{background:var(--ink,#2A2622);color:var(--cream,#FAF7F2);text-align:center;',
      'font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;font-size:13px;font-weight:500;',
      'letter-spacing:.01em;line-height:1.35;padding:7px 16px;position:sticky;top:0;z-index:60;}',
      '@media (max-width:600px){.sale-banner{font-size:12.5px;padding:8px 12px;}}',
      'body.sale-on .nav{top:var(--sale-banner-offset,34px);}',
      'body.sale-on .product-price,body.sale-on .info-price{flex-wrap:wrap;}',
      '.product-tag.sale,.gallery-tag.sale,.product-card .product-tag.sale{background:var(--terracotta-deep,#c2530f);}',
      '.info-sale{font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;font-size:13px;',
      'font-weight:500;color:var(--terracotta,#d96a1f);margin:0 0 8px;}'
    ].join('');
    (document.head || document.documentElement).appendChild(style);
  }

  /* Slim strip on home, shop, and product. Hidden on the sold archive
     and after endsOn (unless ?sale=1). */
  function mountSaleBanner() {
    if (!document.body || document.getElementById('sale-banner') || !saleActive()) return;
    var path = window.location.pathname || '';
    if (/sold\.html$/i.test(path)) return;
    var file = path.split('/').pop() || '';
    if (file && file.indexOf('.') !== -1 && !/^(index|shop|product)\.html$/i.test(file)) return;

    ensureSaleStyles();
    var label = (window.SALE && window.SALE.label) || 'Year-End Clearance';
    var bar = document.createElement('div');
    bar.id = 'sale-banner';
    bar.className = 'sale-banner';
    bar.setAttribute('role', 'status');
    bar.textContent = label + ': sale prices through Sun Jan 3';
    document.body.insertBefore(bar, document.body.firstChild);
    document.body.classList.add('sale-on');

    function pin() {
      document.documentElement.style.setProperty('--sale-banner-offset', bar.offsetHeight + 'px');
    }
    pin();
    window.addEventListener('resize', pin);
  }

  /* Incoming pieces can be reserved. Sold (available: false) wins. */
  function isIncoming(product) {
    return !!(product && product.incoming === true && product.available !== false);
  }

  /* "YYYY-MM-DD" → "Dec 18". Invalid or empty values show nothing. */
  function fmtReadyDate(dateStr) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || '').trim());
    if (!match) return '';
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var monthIndex = Number(match[2]) - 1;
    var day = Number(match[3]);
    if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) return '';
    return months[monthIndex] + ' ' + day;
  }

  function readyPickupText(product) {
    if (!isIncoming(product)) return '';
    var when = fmtReadyDate(product.readyDate);
    return when ? ('Ready for pickup around ' + when) : '';
  }

  function reserveSmsHref(name) {
    var body = 'Hi, I\'d like to reserve the ' + (name || 'a piece') + ' with a $50 deposit.';
    return 'sms:' + RESERVE.phoneRaw + '?&body=' + encodeURIComponent(body);
  }

  function listingBadgesHTML(product, tagClass) {
    var cls = tagClass || 'product-tag';
    var label = conditionLabel(product && product.condition);
    var html = '<div class="badge-stack">';
    if (isOnSale(product)) {
      var saleLabel = (window.SALE && window.SALE.label) || 'Year-End Clearance';
      html += '<span class="' + cls + ' sale">' + escapeHtml(saleLabel) + '</span>';
    }
    if (isIncoming(product)) {
      html += '<span class="' + cls + ' incoming">Incoming – reserve now</span>';
    }
    if (label) {
      html += '<span class="' + cls + ' ' + escapeHtml(product.condition) + '">' + escapeHtml(label) + '</span>';
    }
    html += '</div>';
    return html;
  }

  function readyPickupHTML(product, className) {
    var text = readyPickupText(product);
    if (!text) return '';
    return '<p class="' + escapeHtml(className || 'ready-note') + '">' + escapeHtml(text) + '</p>';
  }

  /* Primary reserve action plus the existing text / Instagram paths. */
  function reserveCtaHTML(product) {
    if (!isIncoming(product)) return '';
    var sms = escapeHtml(reserveSmsHref(product && product.name));
    var ig = escapeHtml(RESERVE.instagram);
    return '<a href="' + sms + '" class="btn btn-primary reserve-cta">' + escapeHtml(RESERVE.cta) + '</a>' +
      '<p class="reserve-hint">Text <a href="' + sms + '">' + RESERVE.phone + '</a> or <a href="' + ig + '" target="_blank" rel="noopener">DM ' + RESERVE.handle + '</a></p>';
  }

  window.CONDITION_LABEL = CONDITION_LABEL;
  window.conditionLabel = conditionLabel;
  window.fmtPrice = fmtPrice;
  window.saleActive = saleActive;
  window.isOnSale = isOnSale;
  window.effectivePrice = effectivePrice;
  window.priceBlockHTML = priceBlockHTML;
  window.saleNoteHTML = saleNoteHTML;
  window.isIncoming = isIncoming;
  window.fmtReadyDate = fmtReadyDate;
  window.readyPickupText = readyPickupText;
  window.RESERVE = RESERVE;
  window.reserveSmsHref = reserveSmsHref;
  window.listingBadgesHTML = listingBadgesHTML;
  window.readyPickupHTML = readyPickupHTML;
  window.reserveCtaHTML = reserveCtaHTML;
  mountSaleBanner();
})();
