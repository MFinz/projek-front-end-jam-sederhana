window.setTimeout("waktu()", 1000);

function waktu()
{
    var waktu = new Date();
    // Waktu 
    setTimeout("waktu()", 1000);
    document.getElementById("jam").innerHTML = ("0" + waktu.getHours()).slice(-2) + ':';
    document.getElementById("menit").innerHTML = ("0" + waktu.getMinutes()).slice(-2) + ':';
    document.getElementById("detik").innerHTML = ("0" + waktu.getSeconds()).slice(-2);

    // Jam

    if (jam >= 6 && jam < 12) {
        document.body.style.backgroundColor = "#ffcc00"; // Warna latar belakang untuk pagi
      } else if (jam >= 12 && jam < 18) {
        document.body.style.backgroundColor = "#ff9900"; // Warna latar belakang untuk siang
      } else {
        document.body.style.backgroundColor = "#000033"; // Warna latar belakang untuk malam
      }
      
    // Tanggal
    document.getElementById("tanggal").innerHTML = ("0" + waktu.getDate()).slice(-2) + '&nbsp';
    document.getElementById("tahun").innerHTML = waktu.getFullYear();

    // Hari
    var namaHari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    var hari = namaHari[waktu.getDay()];
    document.getElementById("hari").innerHTML = hari;

    // Bulan
    var namaBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus' ,'September' ,'Oktober' ,'November' ,'Desember'];
    var bulan = namaBulan[waktu.getMonth()] + '&nbsp';
    document.getElementById("bulan").innerHTML = bulan ;
    
}