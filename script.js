/* Dropdown */
const skillSelect = document.getElementById("skillSelect");
const skillResult = document.getElementById("skillResult");

skillSelect.addEventListener("change", function () {
    if (this.value === "") {
        skillResult.textContent = "";
    } else {
        skillResult.textContent = "You selected: " + this.value;
    }
});

/* Modal */
const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.addEventListener("click", function () {
    modal.style.display = "block";
});

closeModal.addEventListener("click", function () {
    modal.style.display = "none";
});

window.addEventListener("click", function (e) {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

/* Form Validation */
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name === "" || email === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "All fields are required!";
    } else {
        formMessage.style.color = "lightgreen";
        formMessage.textContent = "Form submitted successfully!";
        form.reset();
    }
});
