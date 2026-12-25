
// ScholarEase JavaScript

// Search scholarships
function searchScholarships() {
    const input = document.getElementById("searchInput");

    if (!input) return;

    const searchValue = input.value.toLowerCase().trim();
    const cards = document.querySelectorAll(".scholarship-card");

    cards.forEach(card => {
        const text = card.textContent.toLowerCase();

        card.style.display = text.includes(searchValue)
            ? "block"
            : "none";
    });
}

// Voice Search
function startVoiceSearch() {
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice search is not supported in this browser.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";

    recognition.onresult = function(event) {
        const input = document.getElementById("searchInput");

        if (input) {
            input.value = event.results[0][0].transcript;
            searchScholarships();
        }
    };

    recognition.start();
}

// Show welcome message
document.addEventListener("DOMContentLoaded", function() {
    console.log("Welcome to ScholarEase!");
});

