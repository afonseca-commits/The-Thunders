document.addEventListener('DOMContentLoaded', () => {
    const feedbackForm = document.getElementById('feedbackForm');
    const formMessage = document.getElementById('formMessage');

    feedbackForm.addEventListener('submit', (event) => {
        // Prevents default form submission/page reload
        event.preventDefault();

        // Retrieving input values
        const userName = document.getElementById('name').value;
        const userEmail = document.getElementById('email').value;
        const userReview = document.getElementById('review').value;

        // Simple Validation check
        if (userName && userEmail && userReview) {
            // Display localized English success message
            formMessage.textContent = `Thank you so much for your review, ${userName}! Your feedback helps us improve.`;
            formMessage.className = 'success'; // Adds green success styling

            // Clear form inputs
            feedbackForm.reset();
        }
    });
});