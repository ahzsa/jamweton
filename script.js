function updateClock() {
  const now = new Date();

  const hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  const bulan = [
    "Januari","Februari","Maret","April","Mei","Juni",
    "Juli","Agustus","September","Oktober","November","Desember"
  ];

  const tanggal = `${hari[now.getDay()]}, ${now.getDate()} ${bulan[now.getMonth()]} ${now.getFullYear()}`;

  const jam = String(now.getHours()).padStart(2, '0');
  const menit = String(now.getMinutes()).padStart(2, '0');
  const detik = String(now.getSeconds()).padStart(2, '0');

  document.getElementById("date").innerText = tanggal;
  document.getElementById("time").innerText = `${jam}:${menit}:${detik}`;

   // Daftar pasaran Jawa
  let pasaran = ["Wage","Kliwon","Legi","Pahing","Pon"];

  // Hitung jumlah hari sejak 1 Januari 1970
  let epoch = new Date(1970, 0, 1);
  let selisihHari = Math.floor((now - epoch) / (1000 * 60 * 60 * 24));

  let indeksPasaran = selisihHari % 5;

  document.getElementById("weton").innerHTML = pasaran[indeksPasaran];

}

// update tiap detik
setInterval(updateClock, 1000);
updateClock();