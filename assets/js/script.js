document.addEventListener("DOMContentLoaded", () => {
  const downloadButton = document.getElementById("downloadBabyeyiBtn");

  if (!downloadButton) return;

  downloadButton.addEventListener("click", (event) => {
    event.preventDefault();
    const shouldOpen = window.confirm("are e you sure you want to download the babyeyi.pdf?");

    if (!shouldOpen) return;

    window.open("assets/babyeyi.pdf", "_blank", "noopener,noreferrer");
  });

  // ================= HAMBURGER MENU FUNCTIONALITY =================
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mainNav = document.getElementById("mainNav");
  const navLinks = mainNav?.querySelectorAll("a");

  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const closeMenuBtn = document.getElementById('closeMenuBtn');

  if (hamburgerBtn && mainNav) {
    // Toggle menu on hamburger click
    hamburgerBtn.addEventListener("click", () => {
      hamburgerBtn.classList.toggle("active");
      mainNav.classList.toggle("active");
      sidebarOverlay?.classList.toggle("active");
    });

    // Close menu when close button clicked
    closeMenuBtn?.addEventListener("click", closeMenu);

    // Close menu when overlay clicked
    sidebarOverlay?.addEventListener("click", closeMenu);

    // Close menu when a link is clicked
    navLinks?.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside header/nav area
    document.addEventListener("click", (event) => {
      if (!event.target.closest("header") && !event.target.closest(".main-nav")) {
        closeMenu();
      }
    });
  }

  function closeMenu() {
    hamburgerBtn.classList.remove("active");
    mainNav.classList.remove("active");
    sidebarOverlay?.classList.remove("active");
  }
});

const items = document.querySelectorAll(".service-card, .course-card, .trade-card");

function showOnScroll() {
    items.forEach(item => {
        let position = item.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }
    });
}

window.addEventListener("scroll", showOnScroll);
document.addEventListener("DOMContentLoaded", function () {

    const feedbackForm  = document.getElementById("feedback-form");
    const feedbackAlert = document.getElementById("feedback-alert");
    const feedbackList  = document.getElementById("feedback-list");
    const listTitle     = document.getElementById("feedback-list-title");

    const avatarColors = [
        "#3498db", "#e74c3c", "#2ecc71", "#9b59b6",
        "#f39c12", "#1abc9c", "#e67e22", "#2c3e50"
    ];
    let colorIndex = 0;

    function showFeedbackAlert(msg, color) {
        if (!feedbackAlert) return;
        feedbackAlert.style.display      = "block";
        feedbackAlert.style.background   = color;
        feedbackAlert.style.color        = "#fff";
        feedbackAlert.style.padding      = "12px 16px";
        feedbackAlert.style.borderRadius = "8px";
        feedbackAlert.style.fontWeight   = "600";
        feedbackAlert.innerText          = msg;
        setTimeout(() => { feedbackAlert.style.display = "none"; }, 3000);
    }

    function addFeedbackCard(name, role, message) {
        if (listTitle) listTitle.style.display = "block";

        const initials = name.trim().charAt(0).toUpperCase() || "?";
        const color    = avatarColors[colorIndex % avatarColors.length];
        colorIndex++;

        const card = document.createElement("div");

        // ✅ Same style as the existing testimonial cards
        card.style.cssText = `
            background: #fff;
            padding: 40px 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.05);
            position: relative;
            animation: slideInUp 0.4s ease forwards;
            opacity: 0;
            margin-bottom: 20px;
            transition: transform 0.3s;
        `;

        card.onmouseover = () => card.style.transform = "translateY(-10px)";
        card.onmouseout  = () => card.style.transform = "translateY(0)";

        card.innerHTML = `
            <!-- Big quote icon top-right like original cards -->
            <i class="fas fa-quote-right" style="
                position: absolute; top: 30px; right: 30px;
                font-size: 3rem; color: #f1f5f9; opacity: 0.8; z-index: 0;
            "></i>

            <!-- 5 gold stars -->
            <div style="
                display: flex; gap: 5px; color: #f1c40f;
                margin-bottom: 20px; font-size: 1.1rem;
                position: relative; z-index: 1;
            ">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
            </div>

            <!-- Italic feedback message -->
            <p style="
                color: #555; font-size: 1.05rem; line-height: 1.7;
                font-style: italic; margin-bottom: 25px;
                position: relative; z-index: 1;
            ">"${message}"</p>

            <!-- Avatar + name + role -->
            <div style="
                display: flex; align-items: center; gap: 15px;
                position: relative; z-index: 1;
            ">
                <div style="
                    width: 50px; height: 50px; border-radius: 50%;
                    background: ${color}; color: #fff;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 1.5rem; font-weight: bold;
                ">${initials}</div>
                <div>
                    <h5 style="color: #2c3e50; font-size: 1.1rem; margin: 0 0 5px 0;">
                        ${name.toUpperCase()}
                    </h5>
                    <span style="color: #7f8c8d; font-size: 0.9rem;">
                        ${role || "Community Member"}
                    </span>
                </div>
            </div>
        `;

        feedbackList.insertBefore(card, feedbackList.firstChild);
        card.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    if (feedbackForm) {
        feedbackForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name    = document.getElementById("fb-name").value.trim();
            const role    = document.getElementById("fb-role").value;
            const message = document.getElementById("fb-message").value.trim();

            if (!name) {
                showFeedbackAlert("Please enter your name.", "#e74c3c");
                return;
            }
            if (!message) {
                showFeedbackAlert("Please write your feedback before submitting.", "#e74c3c");
                return;
            }

            addFeedbackCard(name, role, message);
            feedbackForm.reset();
            showFeedbackAlert("Thank you! Your feedback has been submitted.", "#2ecc71");
        });
    }

    // Add the slide-in animation to the page
    const style = document.createElement("style");
    style.innerHTML = `
        @keyframes slideInUp {
            from { opacity: 0; transform: translateY(20px); }
            to   { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
});
