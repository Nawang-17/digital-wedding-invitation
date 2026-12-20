(() => {
  const list = document.getElementById('wishesList');
  const storageKey = 'fithri-nawang-wishes';
  const endpoint = String(window.WISHES_API_URL || '').trim();
  let remoteEntries = null;
  let requestNumber = 0;

  function escapeHTML(value) {
    const element = document.createElement('span');
    element.textContent = String(value || '');
    return element.innerHTML;
  }

  function readLocalEntries() {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch {
      return [];
    }
  }

<<<<<<< HEAD
  function renderWishes() {
    const entries = remoteEntries || readLocalEntries();
=======
    entries = entries.filter((entry) => !(String(entry.name || '').trim().toLowerCase() === 'adit' && entry.attendance === 'Tidak hadir'));
    localStorage.setItem(storageKey, JSON.stringify(entries));

>>>>>>> 33eb195cc53dda065785503111f27761bf2da33a
    if (!entries.length) {
      list.innerHTML = '<p class="wishes__empty">Jadilah yang pertama mengirimkan doa untuk kami.</p>';
      return;
    }

    list.innerHTML = entries.slice().reverse().map((entry) => {
      const attendance = escapeHTML(entry.attendance);
      const guestCount = entry.attendance === 'Hadir' ? ` · ${escapeHTML(entry.guests)} tamu` : '';
      const wish = entry.wish ? `<p>${escapeHTML(entry.wish)}</p>` : '';
      return `<article class="wish-card"><strong>${escapeHTML(entry.name)}</strong><span>${attendance}${guestCount}</span>${wish}</article>`;
    }).join('');
  }

  function loadSharedWishes() {
    if (!endpoint) return;
    const callbackName = `__wishesCallback${++requestNumber}`;
    const script = document.createElement('script');
    const timeout = window.setTimeout(() => finish(false), 10000);

    function finish(success, entries) {
      window.clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
      if (success && Array.isArray(entries)) {
        remoteEntries = entries;
        renderWishes();
      }
    }

    window[callbackName] = (entries) => finish(true, entries);
    script.onerror = () => finish(false);
    script.src = `${endpoint}${endpoint.includes('?') ? '&' : '?'}action=list&callback=${callbackName}`;
    document.head.appendChild(script);
  }

  renderWishes();
  loadSharedWishes();
  window.addEventListener('wishes:updated', () => {
    renderWishes();
    loadSharedWishes();
  });
})();
