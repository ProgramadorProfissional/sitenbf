// Atualize este número para o WhatsApp oficial da NBF antes de publicar.
const NBF_WHATSAPP = "5511987654321";
const DEFAULT_TEXT = "Olá! Gostaria de conhecer a NEXT BUSINESS FUTURE e a plataforma NBF.";
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  const plan = link.dataset.plan;
  const message = plan
    ? `Olá! Tenho interesse no plano ${plan} da NEXT BUSINESS FUTURE. Gostaria de receber mais informações.`
    : DEFAULT_TEXT;
  link.href = `https://wa.me/${NBF_WHATSAPP}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navigation.querySelectorAll("a").forEach((item) => {
  item.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
