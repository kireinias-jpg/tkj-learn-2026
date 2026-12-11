export function tampilkanDetail(materi, kembali) {
  const app = document.querySelector('#app');

  app.innerHTML = `
    <header class="navbar">
      <h2>TKJ<span>Learn.</span></h2>
      <button id="kembali">← Kembali</button>
    </header>

    <main class="detail-page">
      <p class="label-detail">MODUL PEMBELAJARAN TKJ</p>
      <h1 id="judulMateri"></h1>

      <section class="detail-card">
        <div id="isiMateri"></div>
      </section>

      <button id="tombolKembali">Kembali ke Materi</button>
    </main>
  `;

  document.querySelector('#judulMateri').textContent = materi.judul;

  const isi = document.querySelector('#isiMateri');

  materi.isi.split('\n').forEach(baris => {
    const teks = baris.trim();

    if (!teks) return;

    if (/^(BAB |[0-9]+\. |LATIHAN SOAL|JAWABAN LATIHAN)/i.test(teks)) {
      const judul = document.createElement('h2');
      judul.textContent = teks;
      isi.appendChild(judul);
    } else if (/^[a-z]\. /i.test(teks) || /^- /.test(teks)) {
      const item = document.createElement('p');
      item.className = 'detail-list';
      item.textContent = teks;
      isi.appendChild(item);
    } else {
      const paragraf = document.createElement('p');
      paragraf.textContent = teks;
      isi.appendChild(paragraf);
    }
  });

  document.querySelector('#kembali').onclick = kembali;
  document.querySelector('#tombolKembali').onclick = kembali;
}