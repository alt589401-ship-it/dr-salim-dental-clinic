/**
 * عيادة اللؤلؤة لطب وجراحة الأسنان - Pearl Dental Clinic
 * السكربت التفاعلي: قائمة الجوال، تصفية الخدمات، ربط الخدمة بالحجز، معرض الصور (Lightbox)، وإرسال طلب الحجز عبر واتساب.
 */

(function () {
  "use strict";

  // رقم الواتساب الرسمي للعيادة بصيغة دولية بدون + أو مسافات
  const CLINIC_WHATSAPP_NUMBER = "967772109886";

  // =========================================================================
  // 1. تفعيل الظل في الشريط العلوي وزر العودة للأعلى وتحديد القسم النشط
  // =========================================================================
  const navbar = document.getElementById("navbar");
  const backToTopBtn = document.getElementById("backToTop");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  const sections = document.querySelectorAll("section[id]");

  function handleScroll() {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 30);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 450);
    }

    // تمييز الرابط النشط أثناء التمرير
    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // =========================================================================
  // 2. قائمة الجوال الجانبية (Mobile Drawer)
  // =========================================================================
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileCloseBtn = document.getElementById("mobileCloseBtn");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-list a, .mobile-drawer-cta");

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openMobileDrawer);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", closeMobileDrawer);
  if (mobileDrawer) {
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target === mobileDrawer) closeMobileDrawer();
    });
  }
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", closeMobileDrawer);
  });

  // =========================================================================
  // 3. تصفية بطاقات الخدمات الطبية
  // =========================================================================
  const filterBtns = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      serviceCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        if (filter === "all" || categories.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // عند الضغط على "احجز هذه الخدمة" يتم التمرير لنموذج الحجز واختيار الخدمة تلقائياً
  const serviceSelect = document.getElementById("serviceSelect");
  const serviceBookBtns = document.querySelectorAll(".service-book-btn");
  const bookingSection = document.getElementById("booking");
  const patientNameInput = document.getElementById("patientName");

  serviceBookBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const serviceName = btn.dataset.service;
      if (serviceSelect && serviceName) {
        serviceSelect.value = serviceName;
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => {
          if (patientNameInput) patientNameInput.focus({ preventScroll: true });
        }, 550);
      }
    });
  });

  // =========================================================================
  // 4. معرض الصور التفاعلي (Lightbox)
  // =========================================================================
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxSub = document.getElementById("lightboxSub");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let currentGalleryIndex = 0;

  function renderLightbox(index) {
    if (!galleryItems.length || !lightboxImg) return;
    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentGalleryIndex];
    const img = item.querySelector("img");
    const title = item.dataset.title || "";
    const sub = item.dataset.sub || "";

    lightboxImg.src = img ? img.src : "";
    lightboxImg.alt = title;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxSub) lightboxSub.textContent = sub;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    renderLightbox(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener("click", () => openLightbox(idx));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => renderLightbox(currentGalleryIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => renderLightbox(currentGalleryIndex + 1));
  }
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && lightbox.classList.contains("open")) closeLightbox();
      if (mobileDrawer && mobileDrawer.classList.contains("open")) closeMobileDrawer();
    }
    if (lightbox && lightbox.classList.contains("open")) {
      if (e.key === "ArrowLeft") renderLightbox(currentGalleryIndex + 1);
      if (e.key === "ArrowRight") renderLightbox(currentGalleryIndex - 1);
    }
  });

  // =========================================================================
  // 5. نموذج حجز المواعيد وإرسال الطلب عبر واتساب العيادة
  // =========================================================================
  const bookingForm = document.getElementById("bookingForm");
  const preferredDateInput = document.getElementById("preferredDate");
  const bookingFeedback = document.getElementById("bookingFeedback");
  const bookingDirectWaLink = document.getElementById("bookingDirectWaLink");

  // ضبط أقل تاريخ مسموح ليكون تاريخ اليوم
  if (preferredDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    preferredDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("patientName")?.value.trim() || "";
      const phone = document.getElementById("patientPhone")?.value.trim() || "";
      const patientId = document.getElementById("patientId")?.value.trim() || "";
      const service = document.getElementById("serviceSelect")?.value || "";
      const date = document.getElementById("preferredDate")?.value || "";
      const time = document.getElementById("preferredTime")?.value || "";
      const notes = document.getElementById("patientNotes")?.value.trim() || "";

      if (!name || !phone || !service || !date || !time) {
        alert("يرجى تعبئة جميع الحقول المطلوبة لإرسال طلب الموعد.");
        return;
      }

      const lines = [
        "السلام عليكم ورحمة الله وبركاته،",
        "أرغب في تقديم *طلب حجز موعد مبدئي* في *عيادة اللؤلؤة لطب وجراحة الأسنان*:",
        "",
        `• *اسم المريض:* ${name}`,
        `• *رقم الهاتف:* ${phone}`,
      ];

      if (patientId) {
        lines.push(`• *رقم المريض / الملف:* ${patientId}`);
      }

      lines.push(
        `• *الخدمة المطلوبة:* ${service}`,
        `• *التاريخ المناسب:* ${date}`,
        `• *الوقت المناسب:* ${time}`
      );

      if (notes) {
        lines.push(`• *ملاحظات إضافية:* ${notes}`);
      }

      lines.push(
        "",
        "ملاحظة: أتفهم أن هذا طلب مبدئي ولن يتأكد الموعد إلا بعد رد العيادة وتأكيده."
      );

      const message = encodeURIComponent(lines.join("\n"));
      const whatsappUrl = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${message}`;

      if (bookingDirectWaLink) {
        bookingDirectWaLink.href = whatsappUrl;
      }

      if (bookingFeedback) {
        bookingFeedback.classList.add("show");
      }

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
