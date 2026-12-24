(() => {
  const toggle = document.getElementById("languageToggle");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.querySelector(".desktop-nav");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  function setLanguage(lang) {
    const isArabic = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.body.dir = isArabic ? "rtl" : "ltr";
    document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
      el.innerHTML = isArabic ? el.dataset.ar : el.dataset.en;
    });
    if (toggle) toggle.textContent = isArabic ? "English" : "العربية";
    try { localStorage.setItem("tavora-language", lang); } catch (_) {}
  }

  if (toggle) toggle.addEventListener("click", () => {
    setLanguage(document.documentElement.lang === "ar" ? "en" : "ar");
  });

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  let savedLanguage = "en";
  try { savedLanguage = localStorage.getItem("tavora-language") || "en"; } catch (_) {}
  setLanguage(savedLanguage);
})();