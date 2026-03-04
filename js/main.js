// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// Project Filter
function filterProjects(category) {
    const projects = document.querySelectorAll(".project-card");

    projects.forEach(project => {
        if (category === "all") {
            project.style.display = "block";
        } else {
            if (project.classList.contains(category)) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }
        }
    });
}

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (name === "") {
        formMessage.textContent = "Name is required.";
        return;
    }

    if (!email.includes("@")) {
        formMessage.textContent = "Enter a valid email.";
        return;
    }

    if (message.length < 10) {
        formMessage.textContent = "Message must be at least 10 characters.";
        return;
    }

    formMessage.style.color = "green";
    formMessage.textContent = "Form submitted successfully!";
});
