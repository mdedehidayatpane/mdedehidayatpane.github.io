/* --- Fitur 1: Smooth Scroll --- */

// 1. Pilih semua link di navbar yang memiliki class '.nav-link'
const navLinks = document.querySelectorAll(".nav-link");

// 2. Loop (ulangi) untuk setiap link
navLinks.forEach(function (link) {
  // 3. Tambahkan 'pendengar' (event listener) yang menunggu 'klik'
  link.addEventListener("click", function (event) {
    // 4. Hentikan perilaku default browser (yang 'melompat')
    event.preventDefault();

    // 5. Ambil ID tujuan dari atribut 'href' link (cth: '#projects')
    const targetId = link.getAttribute("href");

    // 6. Cari elemen di halaman yang punya ID tersebut
    const targetElement = document.querySelector(targetId);

    // 7. Perintahkan browser untuk scroll ke elemen itu dengan mulus
    targetElement.scrollIntoView({
      behavior: "smooth",
    });
  });
});

/* --- Fitur 2: Active Link on Scroll --- */

// 1. Pilih semua 'section' yang memiliki 'id'
const sections = document.querySelectorAll(".content-section[id]");

// 2. Buat fungsi untuk dijalankan saat scroll
function checkActiveSection() {
  // 3. Dapatkan posisi scroll pengguna saat ini
  // 'window.innerHeight / 2' adalah titik tengah layar
  const triggerPoint = window.innerHeight / 2;

  // 4. Loop (ulangi) untuk setiap section
  sections.forEach(function (section) {
    // 5. Dapatkan informasi posisi & ukuran section
    const sectionInfo = section.getBoundingClientRect();

    // 6. Cek apakah bagian atas section sudah melewati titik tengah
    //    DAN apakah bagian bawah section belum melewati titik tengah
    const isSectionOnScreen =
      sectionInfo.top < triggerPoint && sectionInfo.bottom > triggerPoint;

    // 7. Ambil ID section (cth: 'about')
    const sectionId = section.getAttribute("id");

    // 8. Cari link di navbar yang 'href'-nya cocok dengan ID section
    const activeLink = document.querySelector(
      `.nav-link[href="#${sectionId}"]`
    );

    if (isSectionOnScreen) {
      // 9. Jika section ada di layar, tambahkan class 'active' ke link-nya
      activeLink.classList.add("active");
    } else {
      // 10. Jika section TIDAK ada di layar, hapus class 'active'
      activeLink.classList.remove("active");
    }
  });
}

// 11. Tambahkan 'pendengar' ke 'window' (jendela browser)
//     yang akan menjalankan fungsi 'checkActiveSection' SETIAP KALI pengguna 'scroll'
window.addEventListener("scroll", checkActiveSection);

// 12. Jalankan fungsi sekali saat halaman baru dimuat (agar 'About' langsung aktif)
document.addEventListener("DOMContentLoaded", checkActiveSection);
