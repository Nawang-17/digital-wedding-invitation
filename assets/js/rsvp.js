(() => {
  const form = document.getElementById('rsvpForm');
  const message = document.getElementById('formMessage');
  const storageKey = 'fithri-nawang-wishes';
  const endpoint = String(window.WISHES_API_URL || '').trim();
  const whatsappNumber = '6281803318800';

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const entry = {
      name: String(data.get('name')).trim(),
      attendance: String(data.get('attendance')),
      guests: String(data.get('guests')),
      wish: String(data.get('wish')).trim()
    };

    if (!entry.name || !entry.attendance) return;

    const whatsappText = [
      'Konfirmasi Kehadiran Pernikahan Larasati & Aditya',
      `Nama: ${entry.name}`,
      `Kehadiran: ${entry.attendance}`,
      `Jumlah tamu: ${entry.guests} orang`,
      `Ucapan & doa: ${entry.wish || '-'}`
    ].join('\n');
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`, '_blank', 'noopener,noreferrer');

    try {
      const entries = JSON.parse(localStorage.getItem(storageKey) || '[]');
      entries.push(entry);
      localStorage.setItem(storageKey, JSON.stringify(entries));
      window.dispatchEvent(new CustomEvent('wishes:updated'));
    } catch {
      // Continue with the online submission if local storage is unavailable.
    }

    form.reset();
    if (!endpoint) {
      message.textContent = 'WhatsApp terbuka. Ucapan tersimpan di perangkat ini; penyimpanan bersama belum diaktifkan.';
      return;
    }

    message.textContent = 'Mengirim ucapan untuk disimpan…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new URLSearchParams({ action: 'add', ...entry })
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error('Penyimpanan online gagal.');
      message.textContent = 'Ucapan tersimpan dan akan terlihat lintas perangkat. WhatsApp terbuka untuk konfirmasi.';
      window.dispatchEvent(new CustomEvent('wishes:updated'));
    } catch {
      message.textContent = 'Ucapan tersimpan di perangkat ini, tetapi belum terkirim online. Coba lagi nanti.';
    }
  });
})();
