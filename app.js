const $ = s => document.querySelector(s);
const rp = n => 'Rp' + n.toLocaleString('id-ID');
const wa = t => `https://wa.me/${TOKO.wa}?text=${encodeURIComponent(t)}`;
const hargaDari = m => TOKO.harga === 'pdf' && m[3] ? m[3] : m[1];

function kartu(m) {
  const [nama,, ada,, foto] = m;
  return `<article class="kartu${ada ? '' : ' habis'}">
    <img src="assets/${foto ? 'boba-' + foto + '.jpg' : 'logo.png'}" class="${foto ? '' : 'polos'}" alt="${nama}" loading="lazy">
    <h3>${nama}</h3><p>${rp(hargaDari(m))}</p>
    ${ada && TOKO.buka
      ? `<a class="tombol" href="${wa('Halo MUINUM, saya mau pesan ' + nama)}">Pesan via WhatsApp</a>`
      : `<span class="tombol mati">${ada ? 'Toko sedang tutup' : 'Belum tersedia'}</span>`}
  </article>`;
}

if ($('#katalog')) {
  const tampil = kat => {
    $('#katalog').innerHTML = Object.entries(MENU)
      .filter(([k]) => kat === 'Semua' || k === kat)
      .map(([k, list]) => `<h2>${k}</h2><div class="grid">${
        [...list].sort((a, b) => b[2] - a[2]).map(kartu).join('')}</div>`).join('');
    document.querySelectorAll('#filter button').forEach(b =>
      b.setAttribute('aria-pressed', b.textContent === kat));
  };
  ['Semua', ...Object.keys(MENU)].forEach(k => {
    const b = document.createElement('button');
    b.textContent = k; b.onclick = () => tampil(k); $('#filter').append(b);
  });
  tampil('Semua');
}
document.querySelectorAll('[data-toko]').forEach(e => e.textContent = TOKO[e.dataset.toko]);
document.querySelectorAll('[data-wa]').forEach(e => e.href = wa('Halo MUINUM, saya mau tanya.'));
if ($('#status')) $('#status').textContent = TOKO.buka ? 'Sedang buka' : 'Sedang tutup';
