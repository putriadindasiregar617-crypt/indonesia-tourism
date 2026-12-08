// =====================================================
// DATA: disimpan dalam array supaya mudah diubah
// Semua nama file foto ada di folder assets/
// =====================================================

const dataBudaya = [
  { kategori: "Tarian", nama: "Tari Kecak", asal: "Bali", foto: "tari-kecak.jpg",
    deskripsi: "Dibawakan puluhan penari laki-laki yang duduk melingkar sambil menyerukan 'cak' secara bersahutan tanpa alat musik. Menceritakan kisah Ramayana, biasanya dipentaskan saat matahari terbenam." },
  { kategori: "Tarian", nama: "Tari Saman", asal: "Aceh (suku Gayo)", foto: "tari-saman.jpg",
    deskripsi: "Gerakan tepuk tangan dan tepuk dada yang sangat kompak, diiringi syair. Sudah diakui UNESCO sebagai warisan budaya tak benda." },
  { kategori: "Tarian", nama: "Tari Pendet", asal: "Bali", foto: "tari-pendet.jpg",
    deskripsi: "Tarian penyambutan dengan membawa bokor berisi bunga. Awalnya merupakan tarian persembahan di pura." },
  { kategori: "Upacara Adat", nama: "Ngaben", asal: "Bali", foto: "upacara-ngaben.jpg",
    deskripsi: "Upacara kremasi umat Hindu Bali untuk mengantarkan roh orang yang meninggal ke alam berikutnya. Ditandai arak-arakan menara jenazah." },
  { kategori: "Upacara Adat", nama: "Rambu Solo'", asal: "Tana Toraja, Sulawesi Selatan", foto: "upacara-rambu-solo.jpg",
    deskripsi: "Upacara pemakaman adat Toraja yang megah, biasanya disertai penyembelihan kerbau dan berlangsung beberapa hari." },
  { kategori: "Upacara Adat", nama: "Sekaten", asal: "Yogyakarta dan Surakarta", foto: "upacara-sekaten.jpg",
    deskripsi: "Perayaan Maulid Nabi oleh keraton, ditandai dengan gamelan pusaka dan grebeg gunungan." },
  { kategori: "Tradisi", nama: "Pasola", asal: "Sumba, Nusa Tenggara Timur", foto: "tradisi-pasola.jpg",
    deskripsi: "Dua kelompok penunggang kuda saling melempar tombak kayu. Digelar setiap tahun sebagai bagian dari ritual adat penanda musim tanam." },
  { kategori: "Tradisi", nama: "Lompat Batu (Fahombo)", asal: "Nias, Sumatera Utara", foto: "tradisi-lompat-batu.jpg",
    deskripsi: "Pemuda melompati susunan batu setinggi sekitar 2 meter sebagai tanda kedewasaan." },
  { kategori: "Tradisi", nama: "Tabuik", asal: "Pariaman, Sumatera Barat", foto: "tradisi-tabuik.jpg",
    deskripsi: "Tradisi memperingati Asyura dengan membuat replika menara besar yang diarak lalu dibuang ke laut." }
];

// harga = harga paket contoh per orang (Rupiah)
const dataWisata = [
  { id: "bali", nama: "Bali: Ubud dan Pantai", pulau: "Bali", lokasi: "Provinsi Bali", harga: 1500000, foto: "wisata-bali.jpg",
    deskripsi: "Pantai, sawah terasering Tegalalang, pura, dan seni budaya dalam satu pulau.",
    daya: ["Pantai", "Sawah terasering", "Pura", "Seni budaya"] },
  { id: "borobudur", nama: "Candi Borobudur", pulau: "Jawa", lokasi: "Magelang, Jawa Tengah", harga: 800000, foto: "wisata-borobudur.jpg",
    deskripsi: "Candi Buddha terbesar di dunia dari abad ke-9. Pemandangan matahari terbit di sini sangat terkenal.",
    daya: ["Situs UNESCO", "Sunrise", "Sejarah"] },
  { id: "rajaampat", nama: "Raja Ampat", pulau: "Papua", lokasi: "Papua Barat Daya", harga: 6500000, foto: "wisata-raja-ampat.jpg",
    deskripsi: "Surga menyelam dengan keanekaragaman laut tertinggi di dunia dan gugusan pulau karst.",
    daya: ["Menyelam", "Pulau karst", "Terumbu karang"] },
  { id: "komodo", nama: "Taman Nasional Komodo", pulau: "Nusa Tenggara", lokasi: "Labuan Bajo, NTT", harga: 3200000, foto: "wisata-komodo.jpg",
    deskripsi: "Habitat asli komodo, ditambah Pulau Padar dan Pink Beach.",
    daya: ["Komodo", "Pulau Padar", "Pink Beach"] },
  { id: "bromo", nama: "Gunung Bromo", pulau: "Jawa", lokasi: "Jawa Timur", harga: 1200000, foto: "wisata-bromo.jpg",
    deskripsi: "Lautan pasir dan kawah aktif dengan pemandangan matahari terbit dari Penanjakan.",
    daya: ["Gunung berapi", "Sunrise", "Lautan pasir"] },
  { id: "toba", nama: "Danau Toba", pulau: "Sumatera", lokasi: "Sumatera Utara", harga: 1800000, foto: "wisata-danau-toba.jpg",
    deskripsi: "Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir dan budaya Batak.",
    daya: ["Danau vulkanik", "Pulau Samosir", "Budaya Batak"] }
];

// harga = per kamar per malam
const dataHotel = [
  { id: "kempinski", nama: "Hotel Indonesia Kempinski", kota: "Jakarta", harga: 2800000, foto: "hotel-1.jpg",
    alamat: "Jl. M.H. Thamrin No. 1, Jakarta Pusat",
    fasilitas: ["Kolam renang", "Spa", "Wi-Fi", "Restoran", "Pusat kebugaran"],
    tipe: "Deluxe, Executive Suite", checkin: "14.00", checkout: "12.00",
    kontak: "Reservasi lewat situs resmi hotel",
    info: "Dekat Bundaran HI, akses mudah ke MRT." },
  { id: "phoenix", nama: "Phoenix Hotel Yogyakarta", kota: "Yogyakarta", harga: 1100000, foto: "hotel-2.jpg",
    alamat: "Jl. Jenderal Sudirman No. 9, Yogyakarta",
    fasilitas: ["Kolam renang", "Wi-Fi", "Sarapan", "Restoran", "Parkir"],
    tipe: "Superior, Deluxe", checkin: "14.00", checkout: "12.00",
    kontak: "Reservasi lewat situs resmi hotel",
    info: "Bangunan kolonial, dekat dengan Tugu dan Malioboro." },
  { id: "padma", nama: "Padma Resort Legian", kota: "Bali", harga: 2200000, foto: "hotel-3.jpg",
    alamat: "Jl. Padma No. 1, Legian, Kuta, Bali",
    fasilitas: ["Kolam renang", "Spa", "Wi-Fi", "Akses pantai", "Kids club"],
    tipe: "Deluxe, Family Room", checkin: "14.00", checkout: "12.00",
    kontak: "Reservasi lewat situs resmi hotel",
    info: "Cocok untuk keluarga, dekat dengan pusat Legian." },
  { id: "preanger", nama: "Grand Hotel Preanger", kota: "Bandung", harga: 900000, foto: "hotel-4.jpg",
    alamat: "Jl. Asia Afrika No. 81, Bandung",
    fasilitas: ["Wi-Fi", "Sarapan", "Restoran", "Ruang rapat"],
    tipe: "Standard, Deluxe", checkin: "14.00", checkout: "12.00",
    kontak: "Reservasi lewat situs resmi hotel",
    info: "Hotel bersejarah di kawasan Asia Afrika." }
];

const PAJAK = 0.1; // pajak 10%

// =====================================================
// FUNGSI BANTU
// =====================================================

// Mengubah angka menjadi format Rupiah
function formatRupiah(angka) {
  return "Rp " + Math.round(angka).toLocaleString("id-ID");
}

// Mencegah teks input pengguna dibaca sebagai HTML
function amankan(teks) {
  return String(teks).replace(/&/g, "&amp;").replace(/</g, "&lt;")
                     .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Membuat frame foto. Jika file belum ada, kotak tetap tampil
// dan menunjukkan nama file yang harus diisi (lihat class "kosong" di CSS)
function buatFoto(file, alt, tambahan) {
  return '<figure class="foto" data-file="assets/' + file + '">' +
         '<img src="assets/' + file + '" alt="' + alt + '" ' +
         'onerror="this.parentElement.classList.add(\'kosong\')">' +
         (tambahan || "") + '</figure>';
}

// =====================================================
// FUNGSI TAMPILAN
// =====================================================

// Kebudayaan: baris selang-seling, bisa difilter per kategori
function tampilkanBudaya(kategori) {
  let html = "";
  dataBudaya.forEach(function (b) {
    if (kategori !== "Semua" && b.kategori !== kategori) return;
    html += '<article class="budaya-item">' +
              buatFoto(b.foto, b.nama) +
              '<div class="budaya-isi">' +
                '<span class="tag">' + b.kategori + '</span>' +
                '<h3>' + b.nama + '</h3>' +
                '<p class="asal">Asal: ' + b.asal + '</p>' +
                '<p>' + b.deskripsi + '</p>' +
              '</div></article>';
  });
  document.getElementById("daftar-budaya").innerHTML = html;
}

function pasangFilterBudaya() {
  const tombol = document.querySelectorAll("#filter-budaya button");
  tombol.forEach(function (t) {
    t.addEventListener("click", function () {
      tombol.forEach(function (x) { x.classList.remove("aktif"); });
      t.classList.add("aktif");
      tampilkanBudaya(t.dataset.kategori);
    });
  });
}

// Tempat wisata: kartu berfoto + tombol "Pesan Paket Ini"
function tampilkanWisata() {
  let html = "";
  dataWisata.forEach(function (w) {
    const daya = w.daya.map(function (d) { return "<li>" + d + "</li>"; }).join("");
    html += '<article class="kartu-wisata">' +
              buatFoto(w.foto, w.nama, '<span class="label-pulau">' + w.pulau + '</span>') +
              '<div class="kartu-isi">' +
                '<h3>' + w.nama + '</h3>' +
                '<p class="lokasi">' + w.lokasi + '</p>' +
                '<p>' + w.deskripsi + '</p>' +
                '<ul class="daya">' + daya + '</ul>' +
                '<div class="harga-baris">' +
                  '<span class="harga">' + formatRupiah(w.harga) + ' / orang</span>' +
                  '<button type="button" class="tombol" data-pesan-wisata="' + w.id + '">Pesan Paket Ini</button>' +
                '</div>' +
              '</div></article>';
  });
  document.getElementById("daftar-wisata").innerHTML = html;

  document.querySelectorAll("[data-pesan-wisata]").forEach(function (t) {
    t.addEventListener("click", function () {
      document.getElementById("destinasi").value = t.dataset.pesanWisata;
      tampilkanBagian("transaksi");
    });
  });
}

// Hotel: daftar horizontal (foto kiri, detail kanan)
function tampilkanHotel() {
  let html = "";
  dataHotel.forEach(function (h) {
    const fas = h.fasilitas.map(function (f) { return "<li>" + f + "</li>"; }).join("");
    html += '<article class="hotel-item">' +
              buatFoto(h.foto, h.nama) +
              '<div class="hotel-isi">' +
                '<div class="hotel-atas"><h3>' + h.nama + '</h3>' +
                  '<span class="hotel-harga">' + formatRupiah(h.harga) + ' / malam</span></div>' +
                '<p class="lokasi">' + h.kota + '</p>' +
                '<p>Alamat: ' + h.alamat + '</p>' +
                '<ul class="fasilitas">' + fas + '</ul>' +
                '<div class="info-grid">' +
                  '<p><b>Tipe kamar:</b> ' + h.tipe + '</p>' +
                  '<p><b>Check-in / check-out:</b> ' + h.checkin + ' / ' + h.checkout + '</p>' +
                  '<p><b>Kontak:</b> ' + h.kontak + '</p>' +
                  '<p><b>Catatan:</b> ' + h.info + '</p>' +
                '</div>' +
                '<div class="harga-baris"><span></span>' +
                  '<button type="button" class="tombol sekunder" data-pilih-hotel="' + h.id + '">Pilih Hotel Ini</button></div>' +
              '</div></article>';
  });
  document.getElementById("daftar-hotel").innerHTML = html;

  document.querySelectorAll("[data-pilih-hotel]").forEach(function (t) {
    t.addEventListener("click", function () {
      document.getElementById("hotel-pilih").value = t.dataset.pilihHotel;
      tampilkanBagian("transaksi");
    });
  });
}

// Mengisi pilihan dropdown di form transaksi
function isiPilihan() {
  const selDest = document.getElementById("destinasi");
  const selHotel = document.getElementById("hotel-pilih");

  selDest.innerHTML = '<option value="">-- Pilih destinasi --</option>';
  dataWisata.forEach(function (w) {
    selDest.innerHTML += '<option value="' + w.id + '">' + w.nama + ' (' + formatRupiah(w.harga) + '/orang)</option>';
  });

  selHotel.innerHTML = '<option value="">-- Pilih hotel --</option>';
  dataHotel.forEach(function (h) {
    selHotel.innerHTML += '<option value="' + h.id + '">' + h.nama + ' (' + formatRupiah(h.harga) + '/malam)</option>';
  });
}

// =====================================================
// FUNGSI NAVIGASI
// =====================================================

// Menampilkan satu bagian dan menyembunyikan yang lain
function tampilkanBagian(id) {
  document.querySelectorAll(".bagian").forEach(function (b) { b.classList.remove("tampil"); });
  document.getElementById(id).classList.add("tampil");

  document.querySelectorAll(".menu a").forEach(function (a) {
    a.classList.toggle("aktif", a.dataset.target === id);
  });
  window.scrollTo(0, 0);
}

// Semua elemen dengan atribut data-target berfungsi sebagai tautan menu
function pasangNavigasi() {
  document.querySelectorAll("[data-target]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      tampilkanBagian(el.dataset.target);
    });
  });
}

// =====================================================
// FUNGSI TRANSAKSI
// =====================================================

// 1. Ambil semua isian form menjadi satu objek
function ambilDataForm() {
  return {
    nama: document.getElementById("nama").value.trim(),
    email: document.getElementById("email").value.trim(),
    telepon: document.getElementById("telepon").value.trim(),
    idDest: document.getElementById("destinasi").value,
    idHotel: document.getElementById("hotel-pilih").value,
    tanggal: document.getElementById("tanggal").value,
    tamu: parseInt(document.getElementById("tamu").value),
    malam: parseInt(document.getElementById("malam").value)
  };
}

// 2. Validasi. Mengembalikan teks error, atau "" jika semua benar
function validasiInput(d) {
  if (d.nama === "") return "Nama wajib diisi.";
  if (!/^\S+@\S+\.\S+$/.test(d.email)) return "Format email tidak valid.";
  if (!/^[0-9]{9,14}$/.test(d.telepon)) return "No. telepon harus berupa angka (9-14 digit).";
  if (d.idDest === "") return "Pilih paket destinasi terlebih dahulu.";
  if (d.idHotel === "") return "Pilih hotel terlebih dahulu.";
  if (d.tanggal === "") return "Tanggal kunjungan wajib diisi.";
  if (d.tanggal < tanggalHariIni()) return "Tanggal kunjungan tidak boleh sebelum hari ini.";
  if (isNaN(d.tamu) || d.tamu < 1) return "Jumlah tamu minimal 1.";
  if (isNaN(d.malam) || d.malam < 1) return "Jumlah malam minimal 1.";
  return "";
}

// Tanggal hari ini format yyyy-mm-dd (waktu lokal)
function tanggalHariIni() {
  const t = new Date();
  const bulan = String(t.getMonth() + 1).padStart(2, "0");
  const hari = String(t.getDate()).padStart(2, "0");
  return t.getFullYear() + "-" + bulan + "-" + hari;
}

// Tanggal check-out = tanggal kunjungan + jumlah malam
function hitungCheckout(tanggal, malam) {
  const t = new Date(tanggal + "T00:00:00");
  t.setDate(t.getDate() + malam);
  return t.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

// 3. Hitung total biaya
//    biaya wisata = harga paket x jumlah tamu
//    biaya hotel  = harga kamar x malam x jumlah kamar (1 kamar untuk 2 tamu)
function hitungTotal(d) {
  const wisata = dataWisata.find(function (w) { return w.id === d.idDest; });
  const hotel = dataHotel.find(function (h) { return h.id === d.idHotel; });

  const jumlahKamar = Math.ceil(d.tamu / 2);
  const biayaWisata = wisata.harga * d.tamu;
  const biayaHotel = hotel.harga * d.malam * jumlahKamar;
  const subtotal = biayaWisata + biayaHotel;
  const pajak = subtotal * PAJAK;

  return {
    wisata: wisata, hotel: hotel, jumlahKamar: jumlahKamar,
    biayaWisata: biayaWisata, biayaHotel: biayaHotel,
    subtotal: subtotal, pajak: pajak, total: subtotal + pajak
  };
}

// 4. Tampilkan ringkasan / bukti transaksi di layar
function tampilkanRingkasan(d, h, konfirmasi) {
  const tglKunjungan = new Date(d.tanggal + "T00:00:00")
    .toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  let html = "<h3>" + (konfirmasi ? "Bukti Pemesanan" : "Ringkasan Transaksi") + "</h3>";

  if (konfirmasi) {
    const kode = "IT-" + Date.now().toString().slice(-6);
    html += '<div class="sukses">Pesanan berhasil dibuat. Kode pesanan: <b>' + kode +
            '</b><br>Konfirmasi dikirim ke ' + amankan(d.email) + ' (simulasi).</div>';
  }

  html += "<table>" +
    "<tr><td>Nama</td><td>" + amankan(d.nama) + "</td></tr>" +
    "<tr><td>Email</td><td>" + amankan(d.email) + "</td></tr>" +
    "<tr><td>Telepon</td><td>" + amankan(d.telepon) + "</td></tr>" +
    "<tr><td>Check-in</td><td>" + tglKunjungan + "</td></tr>" +
    "<tr><td>Check-out</td><td>" + hitungCheckout(d.tanggal, d.malam) + "</td></tr>" +
    "<tr><td>Destinasi</td><td>" + h.wisata.nama + "</td></tr>" +
    "<tr><td>Hotel</td><td>" + h.hotel.nama + "</td></tr>" +
    "<tr><td>Jumlah tamu</td><td>" + d.tamu + " orang</td></tr>" +
    "<tr><td>Jumlah kamar</td><td>" + h.jumlahKamar + " kamar</td></tr>" +
    "<tr><td>Menginap</td><td>" + d.malam + " malam</td></tr>" +
    "<tr><td>Paket wisata (" + formatRupiah(h.wisata.harga) + " x " + d.tamu + ")</td><td>" + formatRupiah(h.biayaWisata) + "</td></tr>" +
    "<tr><td>Hotel (" + formatRupiah(h.hotel.harga) + " x " + d.malam + " x " + h.jumlahKamar + ")</td><td>" + formatRupiah(h.biayaHotel) + "</td></tr>" +
    "<tr><td>Subtotal</td><td>" + formatRupiah(h.subtotal) + "</td></tr>" +
    "<tr><td>Pajak 10%</td><td>" + formatRupiah(h.pajak) + "</td></tr>" +
    '<tr class="total"><td>TOTAL</td><td>' + formatRupiah(h.total) + "</td></tr></table>";

  if (konfirmasi) {
    html += '<p class="tombol-cetak"><button type="button" class="tombol sekunder" onclick="window.print()">Cetak Bukti</button></p>';
  }
  document.getElementById("ringkasan").innerHTML = html;
}

// 5. Proses utama, dipanggil oleh tombol Hitung Total dan Pesan Sekarang
function prosesTransaksi(konfirmasi) {
  const pesanError = document.getElementById("pesan-error");
  const data = ambilDataForm();
  const error = validasiInput(data);

  if (error !== "") {
    pesanError.textContent = error;
    return;
  }
  pesanError.textContent = "";
  tampilkanRingkasan(data, hitungTotal(data), konfirmasi);
}

function resetForm() {
  ["nama", "email", "telepon", "tanggal"].forEach(function (id) {
    document.getElementById(id).value = "";
  });
  document.getElementById("destinasi").value = "";
  document.getElementById("hotel-pilih").value = "";
  document.getElementById("tamu").value = 1;
  document.getElementById("malam").value = 1;
  document.getElementById("pesan-error").textContent = "";
  document.getElementById("ringkasan").innerHTML =
    '<h3>Ringkasan Transaksi</h3><p class="catatan">Ringkasan akan tampil di sini setelah Anda menekan tombol di sebelah kiri.</p>';
}

// =====================================================
// PROGRAM UTAMA
// =====================================================
document.addEventListener("DOMContentLoaded", function () {
  tampilkanBudaya("Semua");
  pasangFilterBudaya();
  tampilkanWisata();
  tampilkanHotel();
  isiPilihan();
  pasangNavigasi();

  document.getElementById("tanggal").min = tanggalHariIni();
  document.getElementById("btn-hitung").addEventListener("click", function () { prosesTransaksi(false); });
  document.getElementById("btn-pesan").addEventListener("click", function () { prosesTransaksi(true); });
  document.getElementById("btn-reset").addEventListener("click", resetForm);

  // jika URL berisi #hotel dll, langsung buka bagian itu
  const hash = window.location.hash.replace("#", "");
  if (hash && document.getElementById(hash)) tampilkanBagian(hash);
});
