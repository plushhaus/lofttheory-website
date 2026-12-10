/* =========================================================================
   LOFTTHEORY.OC — PRODUCT PHOTO PATHS
   =========================================================================

   Shop, Sold, the homepage, and the product page all render from the
   `photos` array on each listing. Entries are filenames under /photos,
   usually "<id>/01.jpg". A stored value may also already start with
   "photos/". Counts from none through many (including 1 to 8) are valid:
   the first usable photo is the cover, and an empty list is a placeholder
   rather than a broken image.

   ========================================================================= */

(function () {
  function resolvePhotoSrc(entry) {
    if (typeof entry !== 'string') return '';
    var photo = entry.trim();
    if (!photo) return '';
    if (/^(https?:)?\/\//i.test(photo)) return photo;
    photo = photo.replace(/^\/+/, '');
    if (photo.toLowerCase().indexOf('photos/') === 0) return photo;
    return 'photos/' + photo;
  }

  window.resolvePhotoSrc = resolvePhotoSrc;

  window.coverPhotoSrc = function (product) {
    var photos = product && Array.isArray(product.photos) ? product.photos : [];
    for (var i = 0; i < photos.length; i++) {
      var src = resolvePhotoSrc(photos[i]);
      if (src) return src;
    }
    return '';
  };

  window.galleryPhotoSrcs = function (product) {
    var photos = product && Array.isArray(product.photos) ? product.photos : [];
    var srcs = [];
    for (var i = 0; i < photos.length; i++) {
      var src = resolvePhotoSrc(photos[i]);
      if (src) srcs.push(src);
    }
    return srcs;
  };
})();
