document.addEventListener('DOMContentLoaded', function () {
  // Variabel const untuk kunci penyimpanan dan referensi elemen HTML
  const KUNCI_STORAGE = 'daftarSiswa';
  const formPendaftaran = document.getElementById('formPendaftaran');
  const tombolReset = document.getElementById('resetForm');
  const tabelSiswa = document.getElementById('tabel-siswa');
  const kotakNotifikasi = document.getElementById('notifikasi');

  // Variabel let bertipe Array untuk menyimpan daftar data siswa
  let daftarSiswa = muatData();
  let timerNotifikasi;

  // Fungsi untuk memuat data dari localStorage menggunakan JSON.parse
  function muatData() {
    const dataTersimpan = localStorage.getItem(KUNCI_STORAGE);
    if (dataTersimpan) {
      try {
        const parsed = JSON.parse(dataTersimpan);
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }
    return [];
  }

  // Fungsi untuk menyimpan data ke localStorage menggunakan JSON.stringify
  function simpanData() {
    localStorage.setItem(KUNCI_STORAGE, JSON.stringify(daftarSiswa));
  }

  // Fungsi sistem notifikasi untuk memberi pesan kepada pengguna
  function tampilkanNotifikasi(pesan) {
    kotakNotifikasi.textContent = pesan;
    kotakNotifikasi.hidden = false;

    clearTimeout(timerNotifikasi);
    timerNotifikasi = setTimeout(function () {
      kotakNotifikasi.hidden = true;
    }, 3000);
  }

  // Fungsi untuk menampilkan daftar data siswa ke dalam tabel HTML
  function tampilkanData() {
    tabelSiswa.innerHTML = '';

    if (daftarSiswa.length === 0) {
      tabelSiswa.innerHTML =
        '<tr><td colspan="5">Belum ada data siswa yang terdaftar.</td></tr>';
      return;
    }

    for (let i = 0; i < daftarSiswa.length; i++) {
      const siswa = daftarSiswa[i];
      const baris = document.createElement('tr');

      const kolomNo = document.createElement('td');
      kolomNo.textContent = i + 1;

      const kolomNama = document.createElement('td');
      kolomNama.textContent = siswa.nama;

      const kolomKelas = document.createElement('td');
      kolomKelas.textContent = siswa.kelas;

      const kolomNilai = document.createElement('td');
      kolomNilai.textContent = siswa.nilai;

      const kolomAksi = document.createElement('td');
      const tombolHapus = document.createElement('button');
      tombolHapus.type = 'button';
      tombolHapus.className = 'tombol-hapus';
      tombolHapus.textContent = 'Hapus';
      tombolHapus.addEventListener('click', function () {
        hapusSiswa(i);
      });
      kolomAksi.appendChild(tombolHapus);

      baris.appendChild(kolomNo);
      baris.appendChild(kolomNama);
      baris.appendChild(kolomKelas);
      baris.appendChild(kolomNilai);
      baris.appendChild(kolomAksi);

      tabelSiswa.appendChild(baris);
    }
  }

  // Fungsi untuk menghapus data siswa berdasarkan indeks array dengan dialog confirm
  function hapusSiswa(indeks) {
    const siswa = daftarSiswa[indeks];
    const konfirmasi = confirm('Apakah Anda yakin ingin menghapus data "' + siswa.nama + '"?');

    if (konfirmasi) {
      daftarSiswa.splice(indeks, 1);
      simpanData();
      tampilkanData();
      tampilkanNotifikasi('Data siswa "' + siswa.nama + '" berhasil dihapus.');
    }
  }

  // Event listener saat formulir pendaftaran dikirim
  formPendaftaran.addEventListener('submit', function (event) {
    event.preventDefault();

    const namaInput = document.getElementById('nama').value.trim();
    const kelasInput = document.getElementById('kelas').value;
    const nilaiInput = Number(document.getElementById('nilai').value);

    if (!namaInput) {
      tampilkanNotifikasi('Nama lengkap tidak boleh kosong.');
      return;
    }

    // Tipe data Objek untuk merepresentasikan satu data siswa
    const siswaBaru = {
      nama: namaInput,
      kelas: kelasInput,
      nilai: nilaiInput
    };

    // Menambahkan objek siswa baru ke dalam array daftarSiswa
    daftarSiswa.push(siswaBaru);
    simpanData();
    tampilkanData();

    formPendaftaran.reset();
    tampilkanNotifikasi('Pendaftaran atas nama "' + siswaBaru.nama + '" berhasil disimpan.');
  });

  // Event listener untuk tombol reset formulir
  if (tombolReset) {
    tombolReset.addEventListener('click', function () {
      formPendaftaran.reset();
    });
  }

  // Menampilkan data awal saat halaman pertama kali dibuka
  tampilkanData();
});
