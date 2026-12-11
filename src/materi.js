export const daftarMateri = [
  {
    judul: "MikroTik",
    deskripsi: "Pembelajaran lengkap tentang perangkat MikroTik dan administrasi jaringan.",
    isi: `BAB 1. PENGENALAN MIKROTIK

1. PENGERTIAN MIKROTIK

MikroTik adalah perusahaan yang mengembangkan perangkat keras dan perangkat lunak jaringan komputer. MikroTik menyediakan solusi untuk mengatur, mengelola, dan mengamankan jaringan komputer.

Salah satu produk utamanya adalah RouterBOARD, yaitu perangkat keras router yang menggunakan sistem operasi RouterOS. MikroTik banyak digunakan di sekolah, kantor, perusahaan, dan penyedia layanan internet.

2. SEJARAH MIKROTIK

MikroTik berasal dari Latvia, sebuah negara di Eropa. Perusahaan ini didirikan pada tahun 1996 oleh John Trully dan Arnis Riekstins.

Awalnya MikroTik mengembangkan sistem operasi berbasis komputer yang dapat digunakan sebagai router. Kemudian MikroTik mengembangkan perangkat keras jaringan sendiri.

3. FUNGSI MIKROTIK

a. Routing
Mengatur jalur pengiriman paket data dari satu jaringan ke jaringan lainnya.

b. DHCP Server
Memberikan alamat IP secara otomatis kepada perangkat yang terhubung.

c. Firewall
Mengatur lalu lintas jaringan dan membantu melindungi jaringan dari akses yang tidak diizinkan.

d. Hotspot
Menyediakan akses internet dengan sistem autentikasi atau halaman login.

e. Manajemen Bandwidth
Mengatur pembagian kecepatan internet agar penggunaan jaringan lebih terkontrol.

f. NAT
Menerjemahkan alamat IP sehingga perangkat jaringan lokal dapat mengakses jaringan lain.

4. ROUTEROS

RouterOS adalah sistem operasi buatan MikroTik yang digunakan untuk mengelola perangkat jaringan.

RouterOS memiliki fitur seperti routing, firewall, DHCP Server, DNS, hotspot, dan manajemen bandwidth.

5. WINBOX

WinBox adalah aplikasi untuk mengatur perangkat MikroTik melalui tampilan grafis atau GUI.

WinBox memudahkan administrator melakukan konfigurasi tanpa harus selalu menggunakan terminal.

6. JENIS PERANGKAT MIKROTIK

a. RouterBOARD
Perangkat keras router buatan MikroTik.

b. Cloud Core Router
Keluarga router untuk kebutuhan jaringan berkapasitas tinggi.

c. Cloud Hosted Router
Versi RouterOS yang dapat dijalankan pada lingkungan virtualisasi.

7. CARA KERJA MIKROTIK

MikroTik menerima paket data dari perangkat yang terhubung ke jaringan. Paket tersebut diperiksa berdasarkan aturan konfigurasi yang dibuat administrator.

Router kemudian menentukan jalur pengiriman berdasarkan tabel routing. Jika diperlukan, paket juga diproses melalui aturan firewall, NAT, dan pengaturan bandwidth sebelum diteruskan ke tujuan.

8. KELEBIHAN DAN KEKURANGAN

Kelebihan:
- Memiliki fitur jaringan yang lengkap.
- Mendukung konfigurasi GUI dan terminal.
- Memiliki dokumentasi dan komunitas pengguna.
- Dapat digunakan untuk berbagai kebutuhan jaringan.

Kekurangan:
- Membutuhkan pemahaman dasar jaringan.
- Konfigurasi awal dapat terasa rumit.
- Kesalahan konfigurasi dapat menyebabkan gangguan koneksi.

9. CONTOH PENERAPAN

Di sekolah, MikroTik dapat digunakan untuk membagikan koneksi internet ke laboratorium komputer, ruang guru, dan ruang administrasi.

Administrator juga dapat mengatur bandwidth agar penggunaan internet lebih terkontrol.

10. KESIMPULAN

MikroTik merupakan solusi jaringan yang membantu administrator mengelola koneksi, mengatur lalu lintas data, dan menjaga keamanan jaringan.

LATIHAN SOAL

1. Apa pengertian MikroTik?
2. Siapa pendiri MikroTik?
3. Apa fungsi RouterOS?
4. Apa kegunaan WinBox?
5. Jelaskan fungsi DHCP Server!
6. Apa yang dimaksud routing?
7. Sebutkan tiga fungsi MikroTik!
8. Apa fungsi firewall?
9. Apa kegunaan manajemen bandwidth?
10. Berikan contoh penggunaan MikroTik di sekolah!

JAWABAN LATIHAN

1. Perusahaan yang mengembangkan perangkat keras dan perangkat lunak jaringan.
2. John Trully dan Arnis Riekstins.
3. Mengelola perangkat jaringan MikroTik.
4. Mengatur perangkat MikroTik melalui GUI.
5. Memberikan alamat IP secara otomatis.
6. Menentukan jalur pengiriman paket data.
7. Routing, DHCP Server, dan firewall.
8. Mengatur lalu lintas dan membantu melindungi jaringan.
9. Mengatur pembagian kecepatan internet.
10. Mengelola koneksi internet laboratorium sekolah.`
  },
  {
    judul: "Proses PHP",
    deskripsi: "Pembelajaran lengkap tentang bahasa pemrograman PHP dan proses pengolahan data pada website.",
    isi: `BAB 1. PENGENALAN PHP

1. PENGERTIAN PHP

PHP merupakan singkatan dari PHP: Hypertext Preprocessor. PHP adalah bahasa pemrograman yang digunakan untuk mengembangkan website dinamis.

PHP termasuk bahasa pemrograman server-side, artinya kode PHP dijalankan di sisi server, bukan langsung di browser pengguna.

PHP dapat digunakan untuk mengolah data, memproses formulir, mengelola akun pengguna, menghubungkan website dengan database, dan menghasilkan halaman HTML secara dinamis.

2. SEJARAH PHP

PHP pertama kali dikembangkan oleh Rasmus Lerdorf pada tahun 1994. Awalnya PHP digunakan untuk mengelola halaman pribadi di internet.

Seiring perkembangannya, PHP menjadi bahasa pemrograman yang banyak digunakan dalam pengembangan website karena mudah dipelajari dan dapat diintegrasikan dengan berbagai sistem database.

3. FUNGSI PHP

PHP memiliki beberapa fungsi utama, yaitu:

a. Membuat website dinamis.
PHP dapat menghasilkan tampilan website berdasarkan data dan kondisi tertentu.

b. Memproses formulir.
PHP dapat menerima dan mengolah data yang dikirim melalui formulir HTML.

c. Mengelola database.
PHP dapat berkomunikasi dengan database seperti MySQL untuk menyimpan dan mengambil informasi.

d. Mengelola sesi pengguna.
PHP mendukung session dan cookie untuk membantu mengelola informasi pengguna.

e. Mengolah data.
PHP dapat melakukan perhitungan, pemeriksaan, dan manipulasi data.

4. CARA KERJA PHP

PHP bekerja melalui beberapa tahapan:

a. Pengguna membuka halaman website melalui browser.

b. Browser mengirimkan permintaan kepada web server.

c. Web server meneruskan file PHP untuk diproses oleh interpreter PHP.

d. PHP menjalankan perintah yang terdapat dalam kode program.

e. Jika diperlukan, PHP mengambil atau menyimpan data melalui database.

f. Hasil pemrosesan dikirim kembali oleh server dalam bentuk HTML.

g. Browser menampilkan hasil tersebut kepada pengguna.

Kode PHP diproses di server. Browser menerima hasil pemrosesannya, biasanya berupa HTML.

5. SINTAKS DASAR PHP

Kode PHP biasanya diawali dengan tag pembuka <?php.

Contoh:

<?php
echo "Selamat Datang di TKJ Learn!";
?>

Perintah echo digunakan untuk menampilkan keluaran.

Setiap pernyataan PHP umumnya diakhiri dengan tanda titik koma (;).

6. VARIABEL DALAM PHP

Variabel digunakan untuk menyimpan data sementara selama program berjalan.

Dalam PHP, nama variabel diawali dengan tanda dolar ($).

Contoh:

<?php
$nama = "Andi";
$kelas = "XI TKJ";

echo $nama;
echo $kelas;
?>

Variabel nama menyimpan teks Andi dan variabel kelas menyimpan teks XI TKJ.

7. TIPE DATA PHP

a. String
Digunakan untuk menyimpan teks.
Contoh: $nama = "Budi";

b. Integer
Digunakan untuk menyimpan bilangan bulat.
Contoh: $umur = 17;

c. Float
Digunakan untuk menyimpan bilangan desimal.
Contoh: $nilai = 89.5;

d. Boolean
Digunakan untuk menyimpan nilai benar atau salah.
Contoh: $aktif = true;

e. Array
Digunakan untuk menyimpan beberapa nilai dalam satu variabel.
Contoh: $buah = ["Apel", "Jeruk", "Mangga"];

8. OPERATOR DALAM PHP

Operator digunakan untuk melakukan operasi pada data.

a. Operator aritmatika
+ untuk penjumlahan.
- untuk pengurangan.
* untuk perkalian.
/ untuk pembagian.
% untuk sisa pembagian.

b. Operator perbandingan
== untuk membandingkan kesamaan nilai.
!= untuk membandingkan ketidaksamaan.
> untuk lebih besar.
< untuk lebih kecil.
>= untuk lebih besar atau sama dengan.
<= untuk lebih kecil atau sama dengan.

c. Operator logika
&& berarti AND.
|| berarti OR.
! berarti NOT.

9. PERCABANGAN DAN PERULANGAN

Percabangan digunakan untuk menjalankan perintah berdasarkan kondisi.

Contoh:

<?php
$nilai = 85;

if ($nilai >= 75) {
    echo "Lulus";
} else {
    echo "Belum Lulus";
}
?>

Perulangan digunakan untuk menjalankan perintah berulang kali.

Contoh:

<?php
for ($i = 1; $i <= 5; $i++) {
    echo $i . "<br>";
}
?>

10. PHP DAN HTML

PHP dapat digabungkan dengan HTML untuk membuat halaman website dinamis.

Contoh:

<!DOCTYPE html>
<html>
<body>

<h1>Belajar PHP</h1>

<?php
$nama = "Siswa TKJ";
echo "<p>Halo, $nama!</p>";
?>

</body>
</html>

HTML digunakan untuk menyusun struktur halaman, sedangkan PHP digunakan untuk memproses data dan menghasilkan konten dinamis.

11. KELEBIHAN DAN KEKURANGAN PHP

Kelebihan:
- Relatif mudah dipelajari.
- Banyak digunakan untuk pengembangan website.
- Dapat terhubung dengan berbagai database.
- Memiliki banyak dokumentasi.
- Dapat dijalankan pada berbagai sistem operasi dan web server.

Kekurangan:
- Kualitas keamanan bergantung pada cara penulisan kode.
- Kesalahan pengelolaan kode dapat membuat program sulit dirawat.
- Pengembangan aplikasi besar memerlukan struktur program yang baik.

12. CONTOH PENERAPAN PHP

PHP dapat digunakan untuk membuat:
- Website sekolah.
- Sistem login dan registrasi.
- Formulir pendaftaran siswa.
- Sistem informasi nilai.
- Website toko online.
- Halaman administrasi.

13. KESIMPULAN

PHP merupakan bahasa pemrograman server-side yang memiliki peran penting dalam pengembangan website dinamis.

Dengan memahami sintaks dasar, variabel, tipe data, operator, percabangan, perulangan, dan hubungan PHP dengan database, siswa TKJ dapat mulai mempelajari pengembangan aplikasi berbasis web.

LATIHAN SOAL

1. Apa kepanjangan PHP?
2. Siapa pengembang awal PHP?
3. Apa yang dimaksud server-side?
4. Apa fungsi perintah echo?
5. Dengan tanda apa variabel PHP diawali?
6. Sebutkan empat tipe data PHP!
7. Apa fungsi percabangan if dan else?
8. Apa kegunaan perulangan for?
9. Apa perbedaan HTML dan PHP?
10. Sebutkan tiga contoh penerapan PHP!

JAWABAN LATIHAN

1. PHP: Hypertext Preprocessor.
2. Rasmus Lerdorf.
3. Pemrosesan program yang dilakukan di sisi server.
4. Menampilkan keluaran.
5. Tanda dolar ($).
6. String, integer, float, dan boolean.
7. Menjalankan perintah berdasarkan kondisi.
8. Menjalankan perintah secara berulang.
9. HTML menyusun struktur halaman, sedangkan PHP memproses data di server.
10. Sistem login, website sekolah, dan toko online.`
  },
  {
    judul: "IPv4",
    deskripsi: "Pembelajaran lengkap tentang alamat IP versi 4 dan pengalamatan jaringan komputer.",
    isi: `BAB 1. PENGENALAN IPv4

1. PENGERTIAN IPv4

IPv4 merupakan singkatan dari Internet Protocol Version 4. IPv4 adalah protokol pengalamatan yang digunakan untuk memberikan identitas numerik kepada perangkat dalam jaringan komputer.

Setiap perangkat yang terhubung ke jaringan IP membutuhkan alamat yang digunakan untuk mengenali sumber dan tujuan komunikasi data.

IPv4 menggunakan panjang alamat sebesar 32 bit yang dibagi menjadi empat bagian atau oktet. Setiap oktet terdiri dari 8 bit.

2. FORMAT ALAMAT IPv4

Alamat IPv4 ditulis menggunakan empat angka desimal yang dipisahkan oleh tanda titik.

Contoh:
192.168.1.10

Setiap bagian memiliki nilai antara 0 sampai 255 karena terdiri dari 8 bit.

3. FUNGSI IPv4

a. Identitas perangkat.
Memberikan alamat unik pada perangkat dalam jaringan yang sama.

b. Pengiriman data.
Membantu menentukan alamat sumber dan tujuan paket data.

c. Komunikasi jaringan.
Memungkinkan perangkat saling berkomunikasi melalui jaringan IP.

d. Routing.
Membantu router menentukan jalur pengiriman paket menuju jaringan tujuan.

4. STRUKTUR IPv4

IPv4 terdiri dari 32 bit yang dibagi menjadi empat oktet.

Contoh:
192.168.1.10

Dalam bentuk biner:
11000000.10101000.00000001.00001010

Setiap oktet memiliki 8 bit sehingga totalnya adalah 32 bit.

5. KELAS ALAMAT IPv4

Secara historis, alamat IPv4 dibagi menjadi beberapa kelas.

a. Kelas A
Rentang oktet pertama: 1–126.
Digunakan secara historis untuk jaringan berukuran besar.

b. Kelas B
Rentang oktet pertama: 128–191.
Digunakan secara historis untuk jaringan berukuran menengah.

c. Kelas C
Rentang oktet pertama: 192–223.
Digunakan secara historis untuk jaringan berukuran kecil.

d. Kelas D
Rentang oktet pertama: 224–239.
Digunakan untuk komunikasi multicast.

e. Kelas E
Rentang oktet pertama: 240–255.
Dicadangkan untuk keperluan khusus dan eksperimen.

Pembagian kelas merupakan sistem lama. Jaringan modern umumnya menggunakan CIDR.

6. JENIS ALAMAT IPv4

a. Public IP
Alamat IP yang dapat digunakan untuk komunikasi melalui internet dan dialokasikan secara global.

b. Private IP
Alamat IP yang digunakan dalam jaringan lokal.

Rentang private IPv4:
- 10.0.0.0 sampai 10.255.255.255
- 172.16.0.0 sampai 172.31.255.255
- 192.168.0.0 sampai 192.168.255.255

c. Loopback
Alamat yang digunakan untuk pengujian komunikasi pada perangkat sendiri.

Contoh: 127.0.0.1

7. SUBNET MASK

Subnet mask digunakan untuk membedakan bagian network dan host pada alamat IPv4.

Contoh:
IP Address: 192.168.1.10
Subnet Mask: 255.255.255.0

Prefix:
 /24

Subnet mask membantu perangkat menentukan apakah tujuan komunikasi berada dalam jaringan lokal atau jaringan lain.

8. CARA KERJA IPv4

Ketika sebuah perangkat mengirim data, sistem akan menggunakan alamat IP sumber dan tujuan.

Router kemudian membaca informasi jaringan tujuan untuk menentukan ke mana paket harus diteruskan.

Paket dapat melewati satu atau beberapa router sampai mencapai jaringan tujuan.

9. KELEBIHAN DAN KEKURANGAN IPv4

Kelebihan:
- Banyak digunakan dan didukung perangkat jaringan.
- Mudah dipahami untuk pembelajaran dasar.
- Didukung oleh berbagai sistem operasi.
- Memiliki infrastruktur yang sudah sangat luas.

Kekurangan:
- Jumlah alamat hanya sekitar 4,3 miliar.
- Ketersediaan alamat publik semakin terbatas.
- Penggunaan NAT sering diperlukan dalam jaringan IPv4.

10. CONTOH PENERAPAN IPv4

Dalam laboratorium komputer sekolah, perangkat dapat menggunakan alamat seperti:

Komputer 1: 192.168.1.10
Komputer 2: 192.168.1.11
Komputer 3: 192.168.1.12

Dengan pengaturan jaringan yang sesuai, perangkat tersebut dapat saling berkomunikasi.

11. KESIMPULAN

IPv4 merupakan protokol pengalamatan jaringan dengan panjang 32 bit. IPv4 berfungsi memberikan identitas kepada perangkat dan membantu proses pengiriman data dalam jaringan komputer.

LATIHAN SOAL

1. Apa kepanjangan IPv4?
2. Berapa panjang alamat IPv4?
3. Ada berapa oktet dalam IPv4?
4. Berapa nilai maksimal setiap oktet?
5. Apa fungsi subnet mask?
6. Apa perbedaan IP public dan private?
7. Apa contoh alamat loopback?
8. Apa fungsi routing?
9. Sebutkan tiga kelas alamat IPv4!
10. Mengapa IPv4 membutuhkan NAT dalam banyak jaringan?

JAWABAN LATIHAN

1. Internet Protocol Version 4.
2. 32 bit.
3. Empat oktet.
4. 255.
5. Membedakan bagian network dan host.
6. Public digunakan untuk komunikasi global, private untuk jaringan lokal.
7. 127.0.0.1.
8. Menentukan jalur pengiriman paket.
9. Kelas A, B, dan C.
10. Untuk membantu banyak perangkat jaringan lokal menggunakan alamat publik yang tersedia.`
  },
  {
    judul: "IPv6",
    deskripsi: "Pembelajaran lengkap tentang Internet Protocol Version 6, struktur alamat, jenis, dan cara kerjanya.",
    isi: `BAB 1. PENGENALAN IPv6

1. PENGERTIAN IPv6

IPv6 merupakan singkatan dari Internet Protocol Version 6. IPv6 adalah protokol pengalamatan jaringan yang dikembangkan untuk mengatasi keterbatasan jumlah alamat pada IPv4.

IPv6 menggunakan alamat sepanjang 128 bit. Dengan ukuran tersebut, IPv6 mampu menyediakan jumlah alamat yang jauh lebih besar dibandingkan IPv4.

IPv6 digunakan untuk memberikan identitas kepada perangkat dalam jaringan dan membantu proses komunikasi data melalui internet.

2. SEJARAH IPv6

IPv6 dikembangkan oleh Internet Engineering Task Force (IETF) sebagai generasi penerus IPv4.

Pengembangan IPv6 dilakukan karena pertumbuhan jumlah perangkat yang terhubung ke internet menyebabkan kebutuhan alamat IP semakin meningkat.

IPv6 distandardisasi dalam RFC 2460 pada tahun 1998 dan kemudian diperbarui melalui standar RFC 8200 pada tahun 2017.

3. FUNGSI IPv6

a. Memberikan alamat perangkat.
IPv6 digunakan untuk memberikan identitas alamat kepada perangkat jaringan.

b. Mendukung komunikasi data.
IPv6 membantu perangkat bertukar informasi melalui jaringan.

c. Mengatasi keterbatasan alamat.
IPv6 menyediakan ruang alamat yang sangat besar.

d. Mendukung routing.
IPv6 membantu proses pengiriman paket data menuju jaringan tujuan.

e. Mendukung perkembangan internet.
IPv6 dirancang untuk memenuhi kebutuhan jaringan modern dan pertumbuhan perangkat internet.

4. STRUKTUR ALAMAT IPv6

Alamat IPv6 memiliki panjang 128 bit dan ditulis menggunakan delapan kelompok hexadecimal yang dipisahkan tanda titik dua.

Contoh:

2001:0DB8:0000:0000:0000:0000:0000:0001

Setiap kelompok terdiri dari 16 bit hexadecimal.

IPv6 menggunakan angka 0 sampai 9 dan huruf A sampai F.

5. PENYEDERHANAAN ALAMAT IPv6

Alamat IPv6 dapat disingkat agar lebih mudah dibaca.

Aturannya:

a. Angka nol di bagian depan setiap kelompok boleh dihilangkan.

Contoh:

2001:0DB8 menjadi 2001:DB8.

b. Kelompok nol yang berurutan dapat disingkat menggunakan tanda ::.

Contoh:

2001:0DB8:0000:0000:0000:0000:0000:0001

Menjadi:

2001:DB8::1

Tanda :: hanya boleh digunakan satu kali dalam satu alamat IPv6.

6. JENIS ALAMAT IPv6

a. Unicast
Alamat yang digunakan untuk komunikasi dari satu perangkat menuju satu perangkat tujuan.

b. Multicast
Alamat yang digunakan untuk mengirim data kepada sekelompok perangkat yang tergabung dalam kelompok multicast.

c. Anycast
Alamat yang dapat diberikan kepada beberapa antarmuka. Paket dikirim menuju salah satu tujuan yang dipilih berdasarkan routing.

IPv6 tidak menggunakan broadcast seperti IPv4.

7. PREFIX IPv6

Prefix digunakan untuk menunjukkan bagian jaringan dari suatu alamat IPv6.

Contoh:

2001:DB8:1234:1::1/64

Angka /64 menunjukkan bahwa 64 bit pertama digunakan sebagai bagian prefix jaringan.

Prefix sangat penting dalam pengaturan jaringan IPv6.

8. PERBEDAAN IPv4 DAN IPv6

IPv4:
- Memiliki panjang alamat 32 bit.
- Menggunakan empat oktet.
- Ditulis dalam format desimal.
- Contoh: 192.168.1.1.

IPv6:
- Memiliki panjang alamat 128 bit.
- Menggunakan delapan kelompok hexadecimal.
- Ditulis menggunakan tanda titik dua.
- Contoh: 2001:DB8::1.

9. CARA KERJA IPv6

Ketika perangkat menggunakan IPv6 untuk mengirim data, perangkat akan menentukan alamat sumber dan alamat tujuan.

Paket kemudian dikirim melalui jaringan berdasarkan informasi routing.

Router IPv6 membaca alamat tujuan dan menentukan jalur yang sesuai untuk meneruskan paket.

IPv6 juga mendukung fitur seperti Neighbor Discovery Protocol (NDP) yang membantu perangkat menemukan perangkat lain pada jaringan lokal.

10. KELEBIHAN IPv6

- Memiliki ruang alamat yang sangat besar.
- Mendukung konfigurasi alamat otomatis.
- Memiliki format header yang lebih sederhana dibandingkan header dasar IPv4.
- Mendukung komunikasi jaringan modern.
- Tidak membutuhkan NAT untuk mengatasi keterbatasan jumlah alamat.

11. KEKURANGAN IPv6

- Membutuhkan pemahaman konfigurasi yang berbeda dari IPv4.
- Tidak semua perangkat dan jaringan lama mendukung IPv6.
- Migrasi dari IPv4 memerlukan perencanaan.
- Pengelolaan jaringan dapat menjadi lebih kompleks selama masa transisi.

12. CONTOH PENERAPAN IPv6

IPv6 digunakan pada jaringan modern, pusat data, layanan internet, jaringan perusahaan, dan perangkat Internet of Things (IoT).

Penggunaan IPv6 membantu menyediakan alamat bagi semakin banyak perangkat yang saling terhubung.

13. KESIMPULAN

IPv6 merupakan generasi penerus IPv4 yang menggunakan alamat sepanjang 128 bit.

IPv6 dikembangkan untuk menyediakan ruang alamat yang jauh lebih besar serta mendukung perkembangan teknologi jaringan dan internet modern.

LATIHAN SOAL

1. Apa kepanjangan IPv6?
2. Berapa panjang alamat IPv6?
3. Siapa organisasi yang mengembangkan IPv6?
4. Apa fungsi prefix?
5. Apa yang dimaksud unicast?
6. Apa yang dimaksud multicast?
7. Apa fungsi anycast?
8. Bagaimana format penulisan IPv6?
9. Apa perbedaan IPv4 dan IPv6?
10. Sebutkan tiga kelebihan IPv6!

JAWABAN LATIHAN

1. Internet Protocol Version 6.
2. 128 bit.
3. Internet Engineering Task Force (IETF).
4. Menunjukkan bagian jaringan dari alamat IPv6.
5. Komunikasi satu perangkat menuju satu tujuan.
6. Pengiriman data kepada kelompok perangkat.
7. Mengirim data ke salah satu tujuan dari beberapa antarmuka yang menggunakan alamat sama.
8. Delapan kelompok hexadecimal yang dipisahkan tanda titik dua.
9. IPv4 menggunakan 32 bit, sedangkan IPv6 menggunakan 128 bit.
10. Ruang alamat besar, mendukung konfigurasi otomatis, dan mendukung jaringan modern.`
  },
  {
    judul: "OSI Layer",
    deskripsi: "Pembelajaran lengkap tentang tujuh lapisan OSI, fungsi, cara kerja, dan protokol jaringan.",
    isi: `BAB 1. PENGENALAN OSI LAYER

1. PENGERTIAN OSI LAYER

OSI merupakan singkatan dari Open Systems Interconnection. OSI Layer adalah model referensi jaringan yang digunakan untuk menjelaskan bagaimana proses komunikasi data berlangsung antara dua perangkat melalui jaringan komputer.

Model OSI dikembangkan oleh International Organization for Standardization (ISO). Model ini membagi proses komunikasi jaringan menjadi tujuh lapisan atau layer.

Setiap lapisan mempunyai tugas dan fungsi masing-masing. Pembagian tersebut membantu teknisi jaringan memahami, merancang, dan menemukan masalah dalam komunikasi data.

2. TUJUAN OSI LAYER

OSI Layer dibuat untuk membantu menyeragamkan pemahaman mengenai komunikasi jaringan.

Tujuan utamanya antara lain:

a. Mempermudah pemahaman proses komunikasi data.

b. Membantu pengembangan perangkat dan protokol jaringan.

c. Mempermudah proses pemeliharaan jaringan.

d. Membantu teknisi menemukan sumber gangguan jaringan.

e. Memungkinkan berbagai perangkat dan sistem berkomunikasi menggunakan standar yang sesuai.

3. TUJUH LAPISAN OSI

Model OSI memiliki tujuh lapisan yang masing-masing mempunyai fungsi berbeda.

A. PHYSICAL LAYER (LAYER 1)

Physical Layer merupakan lapisan paling bawah dalam model OSI. Lapisan ini bertanggung jawab terhadap pengiriman bit melalui media fisik.

Fungsi Physical Layer:
- Mengirimkan bit 0 dan 1.
- Mengatur karakteristik sinyal.
- Menentukan media transmisi.
- Mengatur koneksi fisik antarperangkat.

Contoh perangkat dan media:
- Kabel UTP.
- Fiber optik.
- Konektor RJ45.
- Hub.
- Repeater.

B. DATA LINK LAYER (LAYER 2)

Data Link Layer bertugas mengatur komunikasi data antara perangkat yang berada dalam satu jaringan lokal.

Lapisan ini menangani pengiriman frame dan menggunakan alamat MAC untuk mengenali antarmuka jaringan.

Fungsi Data Link Layer:
- Membentuk frame data.
- Menggunakan alamat MAC.
- Mendeteksi kesalahan pada frame.
- Mengatur akses ke media jaringan.

Contoh perangkat dan teknologi:
- Switch.
- Bridge.
- Ethernet.
- MAC Address.

C. NETWORK LAYER (LAYER 3)

Network Layer bertugas mengatur pengalamatan logis dan menentukan jalur pengiriman paket dari satu jaringan ke jaringan lainnya.

Fungsi Network Layer:
- Menggunakan alamat IP.
- Menentukan jalur paket data.
- Melakukan proses routing.
- Menghubungkan jaringan yang berbeda.

Contoh protokol dan perangkat:
- IPv4.
- IPv6.
- ICMP.
- Router.

D. TRANSPORT LAYER (LAYER 4)

Transport Layer bertanggung jawab terhadap komunikasi data dari satu perangkat ke perangkat lainnya melalui koneksi jaringan.

Lapisan ini mengatur segmentasi data, komunikasi menggunakan port, dan mekanisme pengiriman sesuai protokol yang digunakan.

Fungsi Transport Layer:
- Membagi data menjadi segmen.
- Mengatur komunikasi antar aplikasi.
- Menggunakan nomor port.
- Mendukung pengiriman yang andal atau tanpa koneksi sesuai protokol.

Contoh protokol:
- TCP.
- UDP.

E. SESSION LAYER (LAYER 5)

Session Layer bertugas mengatur sesi komunikasi antara aplikasi pada perangkat yang saling berhubungan.

Fungsi Session Layer:
- Membuka sesi komunikasi.
- Mempertahankan sesi komunikasi.
- Mengatur sinkronisasi komunikasi.
- Mengakhiri sesi komunikasi.

Contoh penerapannya adalah pengelolaan sesi komunikasi dalam aplikasi jaringan.

F. PRESENTATION LAYER (LAYER 6)

Presentation Layer bertugas mengatur bentuk penyajian data agar dapat dipahami oleh sistem penerima.

Lapisan ini berhubungan dengan penerjemahan format data, enkripsi, dan kompresi.

Fungsi Presentation Layer:
- Menerjemahkan format data.
- Melakukan enkripsi dan dekripsi.
- Melakukan kompresi dan dekompresi.

Contoh format dan teknologi:
- JPEG.
- PNG.
- UTF-8.
- Format audio dan video.

G. APPLICATION LAYER (LAYER 7)

Application Layer merupakan lapisan paling atas dalam model OSI. Lapisan ini menyediakan layanan jaringan yang dapat digunakan oleh aplikasi pengguna.

Fungsi Application Layer:
- Menyediakan layanan komunikasi jaringan.
- Mendukung akses halaman web.
- Mendukung pengiriman email.
- Mendukung transfer file.
- Mendukung penerjemahan nama domain.

Contoh protokol:
- HTTP.
- HTTPS.
- FTP.
- SMTP.
- DNS.

4. URUTAN TUJUH LAPISAN OSI

Urutan lapisan OSI dari bawah ke atas:

1. Physical Layer.
2. Data Link Layer.
3. Network Layer.
4. Transport Layer.
5. Session Layer.
6. Presentation Layer.
7. Application Layer.

Urutan dari atas ke bawah merupakan kebalikan dari daftar tersebut.

5. CARA KERJA OSI LAYER

Ketika seseorang mengirimkan data melalui jaringan, data akan melewati beberapa lapisan.

Pada perangkat pengirim, data diproses dari Application Layer menuju Physical Layer.

Setiap lapisan menjalankan tugasnya dan menambahkan informasi yang diperlukan untuk proses komunikasi.

Setelah melewati Physical Layer, data dikirim melalui media jaringan.

Pada perangkat penerima, data diproses kembali dari Physical Layer menuju Application Layer.

Proses tersebut disebut encapsulation pada pengirim dan decapsulation pada penerima.

6. ENCAPSULATION DAN DECAPSULATION

Encapsulation adalah proses pembungkusan data dengan informasi tambahan pada setiap lapisan ketika data dikirim.

Secara umum, prosesnya:
- Application, Presentation, dan Session mengolah data.
- Transport membentuk segmen.
- Network membentuk paket.
- Data Link membentuk frame.
- Physical mengirimkan bit.

Decapsulation adalah proses membuka kembali informasi tersebut ketika data diterima oleh perangkat tujuan.

7. PERANGKAT JARINGAN BERDASARKAN OSI LAYER

Beberapa perangkat jaringan dapat dikaitkan dengan lapisan OSI.

Layer 1:
Hub, repeater, dan media kabel.

Layer 2:
Switch dan bridge.

Layer 3:
Router.

Perangkat modern dapat memiliki fungsi yang bekerja pada lebih dari satu lapisan.

8. MANFAAT OSI LAYER BAGI TEKNISI TKJ

Pemahaman OSI Layer sangat penting bagi siswa Teknik Komputer dan Jaringan.

Dengan memahami setiap lapisan, teknisi dapat melakukan pemeriksaan jaringan secara lebih terarah.

Contohnya:
- Masalah kabel dapat diperiksa pada Physical Layer.
- Masalah alamat MAC dapat diperiksa pada Data Link Layer.
- Masalah alamat IP dapat diperiksa pada Network Layer.
- Masalah port dan komunikasi aplikasi dapat diperiksa pada Transport Layer.

9. KELEBIHAN MODEL OSI

- Mempermudah pembelajaran jaringan komputer.
- Membagi proses komunikasi menjadi beberapa bagian.
- Mempermudah analisis gangguan jaringan.
- Membantu standarisasi komunikasi.
- Mempermudah pemahaman fungsi protokol dan perangkat.

10. KETERBATASAN MODEL OSI

- Merupakan model referensi, bukan aturan implementasi yang wajib digunakan setiap protokol.
- Beberapa fungsi pada jaringan nyata dapat melibatkan lebih dari satu lapisan.
- Pembagian tujuh lapisan terkadang tidak sepenuhnya sama dengan implementasi protokol modern.

11. CONTOH PENERAPAN OSI LAYER

Ketika pengguna membuka website, aplikasi menggunakan protokol seperti HTTP atau HTTPS.

Data kemudian diproses melalui lapisan komunikasi jaringan, diteruskan menggunakan protokol transport, diberi alamat tujuan IP, dan dikirim melalui media jaringan.

Pada komputer penerima, data diproses kembali hingga dapat ditampilkan oleh aplikasi browser.

12. KESIMPULAN

OSI Layer adalah model referensi komunikasi jaringan yang terdiri dari tujuh lapisan.

Setiap lapisan memiliki tugas berbeda, mulai dari pengiriman sinyal fisik sampai penyediaan layanan jaringan kepada aplikasi.

Memahami OSI Layer membantu siswa TKJ mempelajari cara kerja jaringan dan menemukan gangguan komunikasi data.

LATIHAN SOAL

1. Apa kepanjangan OSI?
2. Siapa organisasi yang mengembangkan model OSI?
3. Ada berapa lapisan dalam model OSI?
4. Apa fungsi Physical Layer?
5. Apa fungsi Data Link Layer?
6. Lapisan berapa yang menangani pengalamatan IP?
7. Apa fungsi Transport Layer?
8. Apa perbedaan TCP dan UDP secara umum?
9. Apa yang dimaksud encapsulation?
10. Apa fungsi Application Layer?

JAWABAN LATIHAN

1. Open Systems Interconnection.
2. International Organization for Standardization (ISO).
3. Tujuh lapisan.
4. Mengirimkan bit melalui media fisik.
5. Mengatur komunikasi frame dan alamat MAC.
6. Network Layer atau Layer 3.
7. Mengatur komunikasi data antar aplikasi melalui jaringan.
8. TCP berorientasi koneksi dan menyediakan pengiriman andal, sedangkan UDP tidak berorientasi koneksi.
9. Proses pembungkusan data dengan informasi tambahan pada setiap lapisan.
10. Menyediakan layanan jaringan untuk aplikasi pengguna.`
  },
  {
    judul: "TP-Link",
    deskripsi: "Pembelajaran lengkap tentang TP-Link, perangkat jaringan, fungsi, jenis, dan cara konfigurasi dasar.",
    isi: `BAB 1. PENGENALAN TP-LINK

1. PENGERTIAN TP-LINK

TP-Link adalah perusahaan teknologi yang bergerak dalam bidang pengembangan perangkat jaringan komputer dan komunikasi.

TP-Link dikenal sebagai produsen berbagai perangkat jaringan seperti router, access point, switch, repeater, modem, dan adapter jaringan.

Perangkat TP-Link banyak digunakan di rumah, sekolah, kantor, dan lingkungan perusahaan untuk membangun serta memperluas jaringan internet.

2. SEJARAH TP-LINK

TP-Link didirikan pada tahun 1996 di Tiongkok oleh dua bersaudara, Zhao Jianjun dan Zhao Jiaxing.

Nama TP-Link berasal dari istilah Twisted Pair Link yang berkaitan dengan teknologi kabel jaringan.

Perusahaan ini terus berkembang dengan menghadirkan berbagai perangkat jaringan yang digunakan di seluruh dunia.

3. FUNGSI TP-LINK

TP-Link memiliki berbagai perangkat dengan fungsi berbeda.

a. Membagikan koneksi internet.
Router TP-Link dapat membagikan koneksi internet kepada beberapa perangkat sekaligus.

b. Memperluas jangkauan Wi-Fi.
Repeater atau range extender membantu memperluas jangkauan sinyal jaringan nirkabel.

c. Menghubungkan perangkat jaringan.
Switch digunakan untuk menghubungkan beberapa perangkat melalui kabel Ethernet.

d. Menyediakan jaringan nirkabel.
Access point memungkinkan perangkat seperti laptop dan smartphone terhubung melalui Wi-Fi.

e. Menghubungkan perangkat ke jaringan.
Adapter jaringan dapat digunakan untuk menambahkan kemampuan koneksi jaringan pada komputer.

4. JENIS-JENIS PERANGKAT TP-LINK

a. Router

Router merupakan perangkat yang menghubungkan jaringan dan mengatur lalu lintas paket data.

Router TP-Link dapat menyediakan koneksi internet melalui kabel maupun Wi-Fi.

b. Access Point

Access Point adalah perangkat yang menyediakan akses jaringan nirkabel bagi perangkat seperti laptop, smartphone, dan tablet.

Access Point dapat digunakan untuk memperluas jangkauan jaringan yang sudah tersedia.

c. Switch

Switch digunakan untuk menghubungkan beberapa perangkat dalam jaringan lokal menggunakan kabel Ethernet.

Switch meneruskan frame berdasarkan alamat MAC tujuan.

d. Repeater atau Range Extender

Repeater digunakan untuk memperluas jangkauan jaringan Wi-Fi.

Perangkat ini membantu menjangkau area yang sebelumnya memiliki sinyal lemah.

e. Modem

Modem digunakan untuk menghubungkan jaringan pengguna dengan layanan dari penyedia internet melalui teknologi akses yang sesuai.

f. USB Wi-Fi Adapter

USB Wi-Fi Adapter merupakan perangkat tambahan yang memungkinkan komputer memperoleh koneksi Wi-Fi melalui port USB.

5. CARA KERJA ROUTER TP-LINK

Router TP-Link menerima koneksi internet dari modem atau perangkat sumber internet.

Router kemudian menyediakan jaringan lokal dan membagikan koneksi kepada perangkat yang terhubung.

Perangkat dapat terhubung melalui kabel LAN atau jaringan Wi-Fi.

Router juga dapat mengelola alamat IP, keamanan jaringan, dan pengaturan akses internet sesuai fitur yang tersedia.

6. PENGERTIAN SSID DAN PASSWORD WI-FI

SSID merupakan nama jaringan Wi-Fi yang ditampilkan ketika pengguna mencari jaringan nirkabel.

Password Wi-Fi merupakan kata sandi yang digunakan untuk mengamankan akses ke jaringan.

Penggunaan kata sandi yang kuat membantu mencegah orang yang tidak diizinkan menggunakan jaringan.

7. MODE PENGOPERASIAN TP-LINK

Beberapa perangkat TP-Link memiliki mode pengoperasian berikut:

a. Router Mode
Digunakan untuk menghubungkan jaringan lokal dengan koneksi internet.

b. Access Point Mode
Digunakan untuk menyediakan akses Wi-Fi dari jaringan yang sudah tersedia.

c. Range Extender Mode
Digunakan untuk memperluas jangkauan jaringan Wi-Fi.

d. Bridge Mode
Digunakan untuk menghubungkan segmen jaringan sesuai dukungan perangkat.

Ketersediaan mode bergantung pada model dan versi perangkat.

8. KONFIGURASI DASAR TP-LINK

Pengaturan dasar perangkat TP-Link umumnya meliputi:

a. Menghubungkan perangkat ke sumber listrik.

b. Menghubungkan komputer atau smartphone ke perangkat TP-Link.

c. Membuka halaman pengelolaan melalui alamat atau aplikasi resmi sesuai model perangkat.

d. Masuk menggunakan akun administrator yang telah diatur.

e. Mengatur nama jaringan atau SSID.

f. Mengatur keamanan dan password Wi-Fi.

g. Menyimpan pengaturan dan memeriksa koneksi.

Langkah dan alamat pengelolaan dapat berbeda pada setiap model TP-Link.

9. KELEBIHAN TP-LINK

- Memiliki banyak pilihan perangkat jaringan.
- Menyediakan perangkat untuk kebutuhan rumah dan kantor.
- Memiliki produk dengan berbagai kemampuan jaringan.
- Beberapa perangkat menyediakan pengelolaan melalui aplikasi.
- Banyak perangkat mendukung standar Wi-Fi modern.

10. KEKURANGAN TP-LINK

- Fitur berbeda-beda tergantung model perangkat.
- Jangkauan Wi-Fi dipengaruhi dinding dan kondisi lingkungan.
- Beberapa fitur hanya tersedia pada perangkat tertentu.
- Pengaturan jaringan memerlukan pemahaman dasar.

11. CONTOH PENERAPAN TP-LINK

Di sekolah, router TP-Link dapat digunakan untuk membagikan koneksi internet ke ruang kelas dan laboratorium komputer.

Access Point dapat dipasang di beberapa area untuk menyediakan koneksi Wi-Fi.

Switch dapat digunakan untuk menghubungkan komputer-komputer laboratorium melalui kabel LAN.

12. PERAWATAN PERANGKAT TP-LINK

Perawatan perangkat jaringan perlu dilakukan agar perangkat bekerja dengan baik.

Beberapa langkah perawatan antara lain:

- Menempatkan perangkat di lokasi dengan sirkulasi udara yang baik.
- Memperbarui firmware dari sumber resmi jika diperlukan.
- Menggunakan password administrator yang kuat.
- Memeriksa kondisi kabel dan konektor.
- Memeriksa pengaturan jaringan secara berkala.
- Menggunakan adaptor daya sesuai spesifikasi perangkat.

13. KESIMPULAN

TP-Link merupakan perusahaan penyedia perangkat jaringan yang memiliki berbagai produk untuk membangun dan mengelola jaringan komputer.

Perangkat seperti router, switch, access point, dan repeater mempunyai fungsi berbeda tetapi dapat bekerja bersama untuk menyediakan koneksi jaringan yang baik.

LATIHAN SOAL

1. Apa yang dimaksud TP-Link?
2. Kapan TP-Link didirikan?
3. Apa fungsi router TP-Link?
4. Apa fungsi access point?
5. Apa kegunaan switch?
6. Apa fungsi repeater?
7. Apa kepanjangan SSID?
8. Apa fungsi password Wi-Fi?
9. Apa perbedaan router mode dan access point mode?
10. Sebutkan tiga contoh perangkat TP-Link!

JAWABAN LATIHAN

1. Perusahaan yang mengembangkan perangkat jaringan dan komunikasi.
2. Tahun 1996.
3. Menghubungkan jaringan dan membagikan koneksi internet.
4. Menyediakan akses jaringan nirkabel.
5. Menghubungkan beberapa perangkat dalam jaringan lokal.
6. Memperluas jangkauan Wi-Fi.
7. Service Set Identifier.
8. Mengamankan akses ke jaringan Wi-Fi.
9. Router Mode mengelola koneksi jaringan, sedangkan Access Point Mode menyediakan akses Wi-Fi dari jaringan yang sudah tersedia.
10. Router, switch, dan access point.`
  },
  {
    judul: "Tag HTML",
    deskripsi: "Pembelajaran lengkap tentang pengertian HTML, struktur dokumen, jenis tag, atribut, dan contoh penerapannya.",
    isi: `BAB 1. PENGENALAN HTML

1. PENGERTIAN HTML

HTML merupakan singkatan dari HyperText Markup Language. HTML adalah bahasa markup yang digunakan untuk membuat dan menyusun struktur halaman website.

HTML bukan bahasa pemrograman, melainkan bahasa markup yang menggunakan tag untuk memberikan struktur dan arti pada konten halaman web.

HTML digunakan untuk menyusun teks, judul, paragraf, gambar, tautan, tabel, formulir, dan berbagai elemen lainnya.

2. SEJARAH HTML

HTML pertama kali diperkenalkan oleh Tim Berners-Lee pada tahun 1991 ketika mengembangkan World Wide Web.

HTML terus berkembang hingga muncul berbagai versi yang mendukung kebutuhan website modern.

Salah satu standar yang digunakan saat ini adalah HTML Living Standard yang dikembangkan oleh WHATWG.

3. FUNGSI HTML

HTML memiliki beberapa fungsi utama, yaitu:

a. Membuat struktur website.
HTML digunakan untuk menyusun bagian-bagian halaman seperti header, navigasi, konten, dan footer.

b. Membuat judul dan paragraf.
HTML menyediakan tag untuk mengatur judul dan teks.

c. Menampilkan gambar.
HTML menggunakan tag img untuk menampilkan gambar pada halaman website.

d. Membuat tautan.
HTML menggunakan tag a untuk menghubungkan satu halaman dengan halaman lainnya.

e. Membuat tabel.
HTML menyediakan tag untuk menampilkan data dalam bentuk baris dan kolom.

f. Membuat formulir.
HTML menyediakan elemen form untuk menerima masukan dari pengguna.

4. STRUKTUR DASAR HTML

Dokumen HTML memiliki struktur dasar yang terdiri dari beberapa elemen.

Contoh:

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Belajar HTML</title>
</head>
<body>

    <h1>Selamat Datang</h1>
    <p>Ini adalah halaman website pertama saya.</p>

</body>
</html>

Penjelasan:

a. DOCTYPE
Memberitahukan browser bahwa dokumen menggunakan HTML modern.

b. html
Merupakan elemen akar yang membungkus seluruh dokumen HTML.

c. head
Berisi informasi tentang dokumen, seperti judul dan metadata.

d. title
Menentukan judul halaman yang ditampilkan pada tab browser.

e. body
Berisi konten utama yang ditampilkan pada halaman website.

5. PENGERTIAN TAG HTML

Tag HTML adalah penanda yang digunakan untuk menentukan jenis dan struktur elemen dalam dokumen HTML.

Sebagian besar tag memiliki tag pembuka dan tag penutup.

Contoh:

<p>Belajar HTML sangat menyenangkan.</p>

Tag pembuka adalah <p>, sedangkan tag penutup adalah </p>.

Ada juga elemen yang tidak memerlukan tag penutup, seperti img, br, dan hr.

6. JENIS-JENIS TAG HTML

Berikut beberapa tag HTML yang sering digunakan.

A. TAG JUDUL

<h1> sampai <h6> digunakan untuk membuat judul dan subjudul.

<h1> merupakan tingkat judul paling utama, sedangkan <h6> merupakan tingkat judul paling rendah.

Contoh:

<h1>Judul Utama</h1>
<h2>Subjudul</h2>
<h3>Bagian Materi</h3>

B. TAG PARAGRAF

Tag <p> digunakan untuk membuat paragraf.

Contoh:

<p>HTML digunakan untuk menyusun struktur halaman website.</p>

C. TAG LINK

Tag <a> digunakan untuk membuat tautan menuju halaman atau alamat lain.

Contoh:

<a href="https://example.com">Kunjungi Website</a>

Atribut href menentukan alamat tujuan tautan.

D. TAG GAMBAR

Tag <img> digunakan untuk menampilkan gambar.

Contoh:

<img src="gambar.jpg" alt="Contoh gambar">

Atribut src menentukan lokasi gambar, sedangkan alt memberikan teks alternatif.

E. TAG PEMISAH

Tag <br> digunakan untuk membuat baris baru.

Tag <hr> digunakan untuk membuat garis pemisah antarbagian.

Contoh:

<p>Baris pertama<br>Baris kedua</p>
<hr>

F. TAG DAFTAR

HTML menyediakan beberapa tag untuk membuat daftar.

<ul> digunakan untuk daftar tidak berurutan.

<ol> digunakan untuk daftar berurutan.

<li> digunakan untuk setiap item daftar.

Contoh:

<ul>
    <li>MikroTik</li>
    <li>IPv4</li>
    <li>IPv6</li>
</ul>

G. TAG TABEL

Tag tabel digunakan untuk menampilkan informasi dalam bentuk baris dan kolom.

<table> digunakan untuk membuat tabel.

<tr> digunakan untuk membuat baris.

<th> digunakan untuk membuat sel judul.

<td> digunakan untuk membuat sel data.

Contoh:

<table border="1">
    <tr>
        <th>Nama</th>
        <th>Kelas</th>
    </tr>
    <tr>
        <td>Andi</td>
        <td>XI TKJ</td>
    </tr>
</table>

H. TAG FORMULIR

Tag <form> digunakan untuk membuat formulir.

Tag <input> digunakan untuk menerima masukan pengguna.

Tag <label> digunakan untuk memberikan keterangan pada input.

Tag <button> digunakan untuk membuat tombol.

Contoh:

<form>
    <label>Nama:</label>
    <input type="text" name="nama">
    <button type="submit">Kirim</button>
</form>

7. PENGERTIAN ATRIBUT HTML

Atribut HTML adalah informasi tambahan yang ditulis pada tag pembuka untuk mengatur karakteristik atau perilaku suatu elemen.

Contoh:

<a href="https://example.com" target="_blank">Buka Website</a>

Atribut href menentukan alamat tujuan, sedangkan target menentukan tempat tautan dibuka.

Beberapa atribut yang sering digunakan:

a. id
Memberikan identitas unik pada suatu elemen.

b. class
Mengelompokkan elemen untuk pengaturan CSS atau JavaScript.

c. href
Menentukan alamat tujuan tautan.

d. src
Menentukan lokasi sumber gambar atau media.

e. alt
Memberikan teks alternatif pada gambar.

f. style
Menambahkan aturan CSS langsung pada elemen.

8. PERBEDAAN HTML, CSS, DAN JAVASCRIPT

HTML digunakan untuk membangun struktur halaman website.

CSS digunakan untuk mengatur tampilan seperti warna, ukuran, jarak, dan tata letak.

JavaScript digunakan untuk menambahkan interaksi dan perilaku dinamis pada website.

Ketiganya dapat bekerja bersama untuk membangun sebuah website yang lengkap.

9. HTML SEMANTIK

HTML semantik adalah penggunaan elemen HTML berdasarkan arti dan fungsi kontennya.

Contoh elemen semantik:

a. header
Bagian kepala halaman atau bagian konten.

b. nav
Bagian navigasi website.

c. main
Bagian konten utama.

d. section
Mengelompokkan bagian konten berdasarkan topik.

e. article
Mewakili konten mandiri seperti artikel.

f. footer
Bagian penutup halaman.

Penggunaan HTML semantik membantu struktur website lebih mudah dipahami oleh browser dan pembaca layar.

10. CARA MEMBUAT FILE HTML

Langkah membuat halaman HTML:

a. Buka aplikasi editor kode seperti Visual Studio Code.

b. Buat folder untuk menyimpan proyek.

c. Buat file dengan nama index.html.

d. Tulis struktur dasar HTML.

e. Simpan file.

f. Buka file menggunakan browser untuk melihat hasilnya.

11. KELEBIHAN HTML

- Mudah dipelajari oleh pemula.
- Didukung oleh berbagai browser.
- Digunakan sebagai dasar pembuatan website.
- Dapat digabungkan dengan CSS dan JavaScript.
- Memiliki banyak elemen untuk menyusun konten.

12. KEKURANGAN HTML

- HTML tidak digunakan untuk mengolah data seperti bahasa pemrograman server-side.
- Tampilan yang menarik memerlukan CSS.
- Interaksi dinamis memerlukan JavaScript atau teknologi lainnya.
- Halaman HTML saja tidak menyediakan sistem database.

13. CONTOH PENERAPAN HTML

HTML digunakan untuk membuat berbagai jenis halaman web, seperti:

- Website sekolah.
- Halaman profil pribadi.
- Website toko online.
- Halaman berita.
- Formulir pendaftaran.
- Halaman pembelajaran online.

14. KESIMPULAN

HTML merupakan dasar penting dalam pengembangan website karena digunakan untuk menyusun struktur dan konten halaman.

Dengan memahami tag, atribut, struktur dokumen, dan elemen semantik, siswa TKJ dapat mulai membuat halaman website sendiri.

LATIHAN SOAL

1. Apa kepanjangan HTML?
2. Siapa yang memperkenalkan HTML?
3. Apa fungsi utama HTML?
4. Apa fungsi tag head?
5. Apa fungsi tag body?
6. Apa kegunaan tag p?
7. Apa fungsi tag a?
8. Apa perbedaan tag ul dan ol?
9. Apa yang dimaksud atribut HTML?
10. Apa perbedaan HTML, CSS, dan JavaScript?

JAWABAN LATIHAN

1. HyperText Markup Language.
2. Tim Berners-Lee.
3. Menyusun struktur halaman website.
4. Menyimpan informasi atau metadata dokumen.
5. Menampung konten utama halaman.
6. Membuat paragraf.
7. Membuat tautan.
8. ul membuat daftar tidak berurutan, sedangkan ol membuat daftar berurutan.
9. Informasi tambahan pada elemen HTML.
10. HTML menyusun struktur, CSS mengatur tampilan, dan JavaScript menambahkan interaksi.`
  },
  {
    judul: "Penghitungan Subnetting",
    deskripsi: "Pembelajaran lengkap tentang subnetting, subnet mask, prefix, rumus, dan contoh perhitungan jaringan IPv4.",
    isi: `BAB 1. PENGENALAN SUBNETTING

1. PENGERTIAN SUBNETTING

Subnetting adalah teknik membagi sebuah jaringan IP menjadi beberapa jaringan yang lebih kecil atau disebut subnet.

Subnetting digunakan untuk mengatur pembagian alamat IP agar penggunaan alamat menjadi lebih terstruktur dan efisien.

Dalam jaringan komputer, subnetting membantu administrator membagi jaringan berdasarkan kebutuhan, seperti jumlah komputer, lokasi, departemen, atau kelompok pengguna.

2. TUJUAN SUBNETTING

Subnetting memiliki beberapa tujuan, yaitu:

a. Menghemat penggunaan alamat IP.
Subnetting membantu membagikan alamat IP sesuai kebutuhan setiap jaringan.

b. Membagi jaringan.
Satu jaringan besar dapat dibagi menjadi beberapa jaringan yang lebih kecil.

c. Mempermudah pengelolaan.
Administrator dapat mengatur setiap jaringan berdasarkan kelompok atau lokasi.

d. Mengurangi broadcast domain.
Router dapat memisahkan jaringan sehingga broadcast pada satu subnet tidak langsung diteruskan ke subnet lainnya.

e. Membantu pengaturan keamanan.
Pemisahan jaringan dapat membantu menerapkan aturan akses yang berbeda.

3. PENGERTIAN IP ADDRESS

IP Address adalah alamat numerik yang digunakan untuk mengidentifikasi perangkat dalam jaringan IP.

Contoh alamat IPv4:

192.168.1.10

IPv4 memiliki panjang 32 bit dan terdiri dari empat oktet.

Setiap oktet mempunyai nilai antara 0 sampai 255.

4. PENGERTIAN SUBNET MASK

Subnet mask adalah angka 32 bit yang digunakan untuk menentukan bagian network dan host pada alamat IPv4.

Contoh:

IP Address: 192.168.1.10
Subnet Mask: 255.255.255.0
Prefix: /24

Pada contoh tersebut, 24 bit pertama menunjukkan bagian network, sedangkan 8 bit sisanya menunjukkan bagian host.

5. PENGERTIAN PREFIX

Prefix adalah notasi yang menunjukkan jumlah bit network dalam sebuah alamat IP.

Contoh:

192.168.1.10/24

Angka /24 berarti terdapat 24 bit network.

Semakin besar nilai prefix, semakin banyak bit yang digunakan untuk network dan semakin sedikit bit yang tersedia untuk host.

6. RUMUS DASAR SUBNETTING

Dalam perhitungan subnetting IPv4 terdapat beberapa rumus dasar.

a. Jumlah subnet

Jumlah subnet = 2 pangkat n

n adalah jumlah bit yang dipinjam dari bagian host.

b. Jumlah alamat IP per subnet

Jumlah alamat IP = 2 pangkat h

h adalah jumlah bit host yang tersisa.

c. Jumlah host yang dapat digunakan

Untuk subnet IPv4 biasa:

Jumlah host = 2 pangkat h - 2

Dua alamat biasanya tidak digunakan untuk host, yaitu alamat network dan broadcast.

Catatan:
Aturan khusus berlaku untuk prefix /31 dan /32.

7. TABEL SUBNET MASK

Berikut beberapa prefix IPv4 yang sering digunakan:

/24 = 255.255.255.0
/25 = 255.255.255.128
/26 = 255.255.255.192
/27 = 255.255.255.224
/28 = 255.255.255.240
/29 = 255.255.255.248
/30 = 255.255.255.252

Tabel tersebut membantu menentukan subnet mask berdasarkan prefix yang digunakan.

8. ISTILAH PENTING DALAM SUBNETTING

a. Network Address
Alamat yang menunjukkan identitas suatu jaringan. Alamat ini tidak digunakan sebagai alamat host biasa.

b. Broadcast Address
Alamat yang digunakan untuk mengirim paket kepada seluruh perangkat dalam subnet IPv4 tertentu.

c. First Host
Alamat host pertama yang dapat digunakan dalam subnet biasa.

d. Last Host
Alamat host terakhir yang dapat digunakan dalam subnet biasa.

e. Subnet Mask
Penanda bagian network dan host pada alamat IPv4.

9. CONTOH PERHITUNGAN SUBNETTING

Diketahui:

IP Address: 192.168.1.0/26

Langkah 1: Menentukan subnet mask.

Prefix /26 menghasilkan subnet mask:

255.255.255.192

Langkah 2: Menghitung jumlah bit host.

32 - 26 = 6 bit host.

Langkah 3: Menghitung jumlah alamat IP.

2 pangkat 6 = 64 alamat IP.

Langkah 4: Menghitung jumlah host yang dapat digunakan.

64 - 2 = 62 host.

Langkah 5: Menentukan kelipatan subnet.

256 - 192 = 64.

Jadi, ukuran blok subnet adalah 64.

Langkah 6: Menentukan rentang subnet.

Subnet pertama:
Network: 192.168.1.0
First Host: 192.168.1.1
Last Host: 192.168.1.62
Broadcast: 192.168.1.63

Subnet kedua:
Network: 192.168.1.64
First Host: 192.168.1.65
Last Host: 192.168.1.126
Broadcast: 192.168.1.127

Subnet ketiga:
Network: 192.168.1.128
First Host: 192.168.1.129
Last Host: 192.168.1.190
Broadcast: 192.168.1.191

Subnet keempat:
Network: 192.168.1.192
First Host: 192.168.1.193
Last Host: 192.168.1.254
Broadcast: 192.168.1.255

10. CONTOH PERHITUNGAN LAIN

Diketahui:

IP Address: 192.168.10.0/27

Langkah 1: Subnet mask.

255.255.255.224

Langkah 2: Bit host.

32 - 27 = 5 bit.

Langkah 3: Jumlah alamat IP.

2 pangkat 5 = 32 alamat.

Langkah 4: Jumlah host yang dapat digunakan.

32 - 2 = 30 host.

Langkah 5: Ukuran blok.

256 - 224 = 32.

Hasil subnet pertama:

Network: 192.168.10.0
First Host: 192.168.10.1
Last Host: 192.168.10.30
Broadcast: 192.168.10.31

Hasil subnet kedua:

Network: 192.168.10.32
First Host: 192.168.10.33
Last Host: 192.168.10.62
Broadcast: 192.168.10.63

11. PERBEDAAN NETWORK DAN BROADCAST

Network Address merupakan alamat pertama dalam suatu subnet dan digunakan sebagai identitas jaringan.

Broadcast Address merupakan alamat terakhir dalam subnet IPv4 biasa dan digunakan untuk komunikasi broadcast pada subnet tersebut.

Keduanya tidak digunakan sebagai alamat host biasa.

12. KELEBIHAN SUBNETTING

- Penggunaan alamat IP menjadi lebih efisien.
- Pengelolaan jaringan lebih terstruktur.
- Mempermudah pemisahan jaringan.
- Membantu pengaturan keamanan.
- Mengurangi jangkauan broadcast pada setiap subnet.

13. KESALAHAN UMUM DALAM SUBNETTING

Beberapa kesalahan yang sering terjadi saat menghitung subnetting adalah:

a. Salah menentukan prefix.
b. Salah menghitung jumlah bit host.
c. Salah menentukan subnet mask.
d. Salah menghitung ukuran blok.
e. Tertukar antara network address dan broadcast address.
f. Menggunakan alamat network atau broadcast sebagai alamat host biasa.

14. PENERAPAN SUBNETTING DI SEKOLAH

Sebuah sekolah mempunyai beberapa ruangan, seperti laboratorium komputer, ruang guru, dan ruang administrasi.

Administrator dapat membagi jaringan berdasarkan kebutuhan masing-masing ruangan.

Dengan subnetting, pengelolaan alamat IP menjadi lebih teratur dan setiap kelompok perangkat dapat dikelola secara terpisah.

15. KESIMPULAN

Subnetting merupakan teknik pembagian jaringan menjadi beberapa subnet yang lebih kecil.

Dengan memahami IP address, subnet mask, prefix, jumlah host, network address, dan broadcast address, siswa TKJ dapat melakukan perencanaan jaringan komputer dengan lebih baik.

LATIHAN SOAL

1. Apa yang dimaksud subnetting?
2. Apa tujuan utama subnetting?
3. Apa fungsi subnet mask?
4. Apa arti prefix /24?
5. Berapa panjang alamat IPv4?
6. Apa yang dimaksud network address?
7. Apa yang dimaksud broadcast address?
8. Berapa jumlah bit host pada prefix /26?
9. Berapa jumlah alamat IP pada prefix /26?
10. Berapa jumlah host yang dapat digunakan pada prefix /26?
11. Tentukan subnet mask dari /27!
12. Tentukan ukuran blok dari subnet mask 255.255.255.224!

JAWABAN LATIHAN

1. Teknik membagi jaringan menjadi beberapa subnet.
2. Mengatur jaringan dan menggunakan alamat IP secara efisien.
3. Menentukan bagian network dan host.
4. Sebanyak 24 bit digunakan untuk bagian network.
5. 32 bit.
6. Alamat identitas jaringan.
7. Alamat untuk mengirim paket kepada seluruh perangkat dalam subnet.
8. 6 bit.
9. 64 alamat IP.
10. 62 host.
11. 255.255.255.224.
12. 32 alamat.`
  }
]