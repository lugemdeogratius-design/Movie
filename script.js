
console.log("Welcome to Tee Jay Movie Center!");

// Homepage: open movie details
const movieCards = document.querySelectorAll(".movie-card");

movieCards.forEach(function(card) {
    card.addEventListener("click", function() {
        const movieName = card.querySelector("h3").textContent;
        const movieGenre = card.querySelector("p").textContent;

        window.location.href =
            "movie.html?title=" + encodeURIComponent(movieName) +
            "&genre=" + encodeURIComponent(movieGenre);
    });
});

// Movie details page: display selected movie
const params = new URLSearchParams(window.location.search);

const title = params.get("title");
const genre = params.get("genre");

if (title) {
    document.getElementById("movie-title").textContent = title;
    document.getElementById("movie-genre").textContent = genre;
}

// Temporary button actions
const trailerButton = document.getElementById("trailer-btn");
const buyButton = document.getElementById("buy-btn");

if (trailerButton) {
    trailerButton.addEventListener("click", function() {
        alert("The movie trailer will be available here.");
    });
}

if (buyButton) {
    buyButton.addEventListener("click", function() {
        alert("Movie purchasing will be connected to payments later.");
    });
}


function choosePlan(plan) {
    window.location.href =
        "account.html?plan=" + encodeURIComponent(plan);
}


// Switch between login and registration
function showForm(form) {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");

    const loginTab = document.getElementById("login-tab");
    const registerTab = document.getElementById("register-tab");

    if (!loginForm || !registerForm) return;

    loginForm.style.display = form === "login" ? "block" : "none";
    registerForm.style.display = form === "register" ? "block" : "none";

    loginTab.classList.toggle("active-tab", form === "login");
    registerTab.classList.toggle("active-tab", form === "register");
}

// Display the selected subscription plan
const selectedPlan = new URLSearchParams(window.location.search).get("plan");
const planMessage = document.getElementById("selected-plan");

if (selectedPlan && planMessage) {
    planMessage.textContent = "Selected subscription: " + selectedPlan;
}

// Demonstration only: authentication is not connected yet
const accountForms = document.querySelectorAll(".account-box form");

accountForms.forEach(function(form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Account services will be activated when we connect the backend.");
    });
});

