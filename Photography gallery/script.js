//Mobil Menü
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Galeri Filtreleme

const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Aktif buton stili
    filterBtns.forEach((b) => {
      b.classList.remove("bg-accent", "text-white");
      b.classList.add("bg-slate-100");
    });
    btn.classList.remove("bg-slate-100");
    btn.classList.add("bg-accent", "text-white");
    const filter = btn.dataset.filter;
    galleryItems.forEach((item) => {
      const cat = item.dataset.category;
      if (filter === "hepsi" || cat === filter) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// İletişim Formu İşlemleri

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  //Basit Doğrulama
  const ad = contactForm.ad.value.trim();
  const email = contactForm.email.value.trim();
  const mesaj = contactForm.mesaj.value.trim();
  if (!ad || !email || !mesaj) {
    formMessage.classList.remove("hidden", "bg-green-100", "text-green-700");
    formMessage.classList.add("bg-red-100", "text-red-700");
    formMessage.textContent = "Lütfen zorunlu alanları doldurun.";
    return;
  }

  //Başarılı simülasyon
  formMessage.classList.remove("hidden", "bg-red-100", "text-red-700");
  formMessage.classList.add("bg-green-100", "text-green-700");
  formMessage.textContent =
    "Mesajınız başarılı ile gönderildi!En kısa sürede dönüş yapacağız.";

  //Formu Sıfırla

  contactForm.reset();

  //5 saniye sonra mesajı gizle

  setTimeout(() => {
    formMessage.classList.add("hidden");
  }, 5000);

});


//Yumuşak Kaydırma
document.querySelectorAll('a[href^="#"]').forEach(anchor =>{
  anchor.addEventListener("click",function(e){
    e.preventDefault();
    const targetId=this.getAttribute("href");
    const targetEl=document.querySelector(targetId);
    if(targetEl){
      window.scrollTo({top:targetEl.offsetTop-80,behavior:"smooth"});
      //Mobil menüyü kapat
      mobileMenu.classList.add("hidden");
    }
  });
});