/* =========================================================================
   LOFTTHEORY.OC — SHARED LISTING DISPLAY
   =========================================================================
   Condition labels, whole-dollar prices, and the incoming / reserve
   treatment. Shop, homepage, product, and sold pages all use this so a
   price never renders with cents and an incoming piece looks the same
   everywhere.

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
  window.isIncoming = isIncoming;
  window.fmtReadyDate = fmtReadyDate;
  window.readyPickupText = readyPickupText;
  window.RESERVE = RESERVE;
  window.reserveSmsHref = reserveSmsHref;
  window.listingBadgesHTML = listingBadgesHTML;
  window.readyPickupHTML = readyPickupHTML;
  window.reserveCtaHTML = reserveCtaHTML;
})();
