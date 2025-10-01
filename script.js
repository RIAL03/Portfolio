// Efek Mengetik dan Animasi Scroll
document.addEventListener("DOMContentLoaded", function() {
  const typedTextSpan = document.getElementById("typed-text");
  const cursorSpan = document.querySelector(".cursor");

  const textArray = ["Programmer", "Designer", "Mahasiswa", "Game Dev", "Gamer"];
  const typingDelay = 150;
  const erasingDelay = 100;
  const newTextDelay = 2000;
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingDelay);
    } else {
      cursorSpan.classList.remove("typing");
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
      charIndex--;
      setTimeout(erase, erasingDelay);
    } else {
      cursorSpan.classList.remove("typing");
      textArrayIndex++;
      if(textArrayIndex>=textArray.length) textArrayIndex=0;
      setTimeout(type, typingDelay + 1100);
    }
  }

  if(textArray.length && typedTextSpan) setTimeout(type, newTextDelay + 250);
  
  // --- LOGIKA ANIMASI SCROLL ---
  const elementsToAnimate = document.querySelectorAll('#about h3, #about p, #skills h3, .skills-container, #projects h3, .projects-container, #contact h3, .contact-container');

  // Tambahkan kelas .animatable ke semua elemen
  elementsToAnimate.forEach(el => {
    el.classList.add('animatable');
  });

  // Buat Observer untuk menangani semua elemen
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const target = entry.target;

      // Jika elemen masuk ke viewport
      if (entry.isIntersecting) {
        target.classList.remove('hiding');
        target.classList.add('visible');
      } 
      else {
        target.classList.remove('visible');
      }
    });
  }, {
    threshold: 0.1
  });

  elementsToAnimate.forEach(el => {
    observer.observe(el);
  });
});