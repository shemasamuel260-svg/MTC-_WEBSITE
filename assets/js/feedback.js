document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("feedback-form");
    const nameInput = document.getElementById("fb-name");
    const roleInput = document.getElementById("fb-role");
    const messageInput = document.getElementById("fb-message");
    const alertBox = document.getElementById("feedback-alert");
    const feedbackList = document.getElementById("feedback-list");

    if (!form || !nameInput || !roleInput || !messageInput || !alertBox || !feedbackList) return;

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

    function displayFeedbacks() {
        feedbackList.innerHTML = "";

        feedbacks.forEach((fb) => {
            feedbackList.innerHTML += `
                <div style="background:#fff;padding:15px;margin:10px 0;border-radius:10px;">
                    <h4>${fb.name} (${fb.role})</h4>
                    <p>${fb.message}</p>
                </div>
            `;
        });
    }

    function showAlert(msg, color) {
        alertBox.style.display = "block";
        alertBox.style.padding = "10px";
        alertBox.style.margin = "10px 0";
        alertBox.style.background = color;
        alertBox.style.color = "#fff";
        alertBox.style.borderRadius = "5px";
        alertBox.innerText = msg;

        setTimeout(() => {
            alertBox.style.display = "none";
        }, 3000);
    }

    function validateFeedback() {
        let valid = true;

        if (nameInput.value.trim().length < 3) {
            nameInput.classList.add("error");
            valid = false;
        } else {
            nameInput.classList.remove("error");
        }

        if (roleInput.value === "") {
            roleInput.classList.add("error");
            valid = false;
        } else {
            roleInput.classList.remove("error");
        }

        if (messageInput.value.trim().length < 5) {
            messageInput.classList.add("error");
            valid = false;
        } else {
            messageInput.classList.remove("error");
        }

        if (!valid) {
            showAlert("Please fill all fields correctly!", "#e74c3c");
        }

        return valid;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!validateFeedback()) return;

        const newFeedback = {
            name: nameInput.value.trim(),
            role: roleInput.value,
            message: messageInput.value.trim()
        };

        feedbacks.push(newFeedback);
        localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
        form.reset();
        displayFeedbacks();
        showAlert("Feedback sent successfully!", "#2ecc71");
    });

    nameInput.addEventListener("input", validateFeedback);
    roleInput.addEventListener("change", validateFeedback);
    messageInput.addEventListener("input", validateFeedback);

    displayFeedbacks();
});
