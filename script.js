window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  
  // Hanya jalankan efek scrolled jika lebar layar DI ATAS 991px (Desktop)
  if (window.innerWidth > 991.98) {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  } else {
    // Di layar mobile, pastikan class 'scrolled' selalu dilepas
    navbar.classList.remove('scrolled');
  }
});