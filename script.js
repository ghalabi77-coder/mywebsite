function showMessage() {
    const msg = document.getElementById("welcome-msg");
    msg.textContent = "أهلاً بك في موقعي الشخصي! يسعدني جداً زيارتك ❤️";
    msg.classList.remove("hidden");
}

function applyTheme(isDark) {
    const btn = document.getElementById("theme-toggle");
    document.body.classList.toggle("dark", isDark);
    if (btn) {
        btn.textContent = isDark ? "☀️ وضع فاتح" : "🌙 وضع داكن";
    }
}

function toggleTheme() {
    const nextDark = !document.body.classList.contains("dark");
    localStorage.setItem("theme", nextDark ? "dark" : "light");
    applyTheme(nextDark);
}
// زر العودة للأعلى
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 180) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
// إرسال نموذج التواصل
function sendMessage(event) {
    event.preventDefault(); // يمنع إعادة تحميل الصفحة

    const nameInput = document.getElementById("sender-name");
    const messageInput = document.getElementById("sender-message");
    const feedback = document.getElementById("welcome-msg");

    const name = nameInput.value.trim();

    feedback.textContent = `شكراً لك يا ${name}! وصلتني رسالتك بنجاح وسأرد عليك قريباً ❤️`;
    feedback.classList.remove("hidden");

    // تفريغ الحقول بعد الإرسال
    nameInput.value = "";
    messageInput.value = "";
}
const contactForm = document.getElementById("contact-form");
const welcomeMsg = document.getElementById("welcome-msg");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : "";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "جاري الإرسال...";
    }

    if (welcomeMsg) {
      welcomeMsg.textContent = "";
      welcomeMsg.classList.add("hidden");
    }

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method || "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        contactForm.reset();
        if (welcomeMsg) {
          welcomeMsg.textContent = "تم استلام رسالتك بنجاح، شكرًا لتواصلك ✨";
          welcomeMsg.classList.remove("hidden");
        }
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      if (welcomeMsg) {
        welcomeMsg.textContent = "تعذر إرسال الرسالة حاليًا، حاولي مرة أخرى.";
        welcomeMsg.classList.remove("hidden");
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
}
const scrollProgress = document.getElementById("scroll-progress");

if (scrollProgress) {
    window.addEventListener("scroll", () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        scrollProgress.style.width = `${progress}%`;
    }, { passive: true });
}