import './style.css'
import { daftarMateri } from './materi.js'
import { tampilkanDetail } from './detail.js'
import { supabase } from './supabase.js'

document.querySelector('#app').innerHTML = `
  <header class="navbar">
    <h2>TKJ<span>Learn.</span></h2>
    <nav>
      <a href="#home">Beranda</a>
      <a href="#materi">Materi</a>
      <a href="#tanya">Tanya Jawab</a>
      <a href="#saran">Saran</a>
    </nav>
  </header>

  <section class="hero" id="home">
    <p>TEKNIK KOMPUTER DAN JARINGAN</p>
    <h1>Belajar Teknologi,<br><span>Bangun Masa Depan.</span></h1>
    <p>Pelajari 8 materi jurusan TKJ dengan mudah.</p>
    <a class="btn" href="#materi">Mulai Belajar</a>
  </section>

  <section class="materi" id="materi">
    <h2>Materi Pembelajaran TKJ</h2>
    <div class="grid" id="daftarMateri"></div>
  </section>

  <section class="diskusi" id="tanya">
    <h2>Tanya Jawab</h2>
    <textarea id="pertanyaan" placeholder="Tuliskan pertanyaan..."></textarea>
    <button id="kirimPertanyaan">Kirim Pertanyaan</button>
    <div id="hasilPertanyaan"></div>
  </section>

  <section class="diskusi" id="saran">
    <h2>Kotak Saran</h2>
    <textarea id="isiSaran" placeholder="Tuliskan saran..."></textarea>
    <button id="kirimSaran">Kirim Saran</button>
    <div id="hasilSaran"></div>
  </section>

  <footer>© 2026 TKJ Learn</footer>
`

const wadah = document.querySelector('#daftarMateri')

daftarMateri.forEach((materi, index) => {
  const card = document.createElement('div')
  card.className = 'card'

  const nomor = document.createElement('span')
  nomor.textContent = '0' + (index + 1)

  const judul = document.createElement('h3')
  judul.textContent = materi.judul

  const deskripsi = document.createElement('p')
  deskripsi.textContent = materi.deskripsi

  const tombol = document.createElement('button')
  tombol.textContent = 'Pelajari'
  tombol.className = 'btn'

  tombol.onclick = () => {
    tampilkanDetail(materi, () => location.reload())
  }

  card.append(nomor, judul, deskripsi, tombol)
  wadah.appendChild(card)
})
document.querySelector('#kirimPertanyaan').onclick = async () => {
  const isi = document.querySelector('#pertanyaan').value.trim()

  if (!isi) return alert('Isi pertanyaan dahulu.')

  const { error } = await supabase
    .from('tanya_jawab')
    .insert([
      {
        nama: 'Pengunjung',
        pertanyaan: isi
      }
    ])

  if (error) {
    alert('Gagal mengirim pertanyaan: ' + error.message)
    return
  }

  document.querySelector('#hasilPertanyaan').textContent =
    'Pertanyaan berhasil dikirim!'

  document.querySelector('#pertanyaan').value = ''
}

document.querySelector('#kirimSaran').onclick = async () => {
  const isi = document.querySelector('#isiSaran').value.trim()

  if (!isi) return alert('Isi saran dahulu.')

  const { error } = await supabase
    .from('saran')
    .insert([
      {
        nama: 'Pengunjung',
        isi_saran: isi
      }
    ])

  if (error) {
    alert('Gagal mengirim saran: ' + error.message)
    return
  }

  document.querySelector('#hasilSaran').textContent =
    'Saran berhasil dikirim!'

  document.querySelector('#isiSaran').value = ''
}