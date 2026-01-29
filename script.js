document.querySelector(".contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    // በተኑን ለጊዜው 'Sending...' እንዲል ማድረግ
    const btn = this.querySelector(".btn");
    const originalText = btn.innerText;
    btn.innerText = "Sending...";
    btn.style.opacity = "0.7";
    btn.disabled = true;

    // መላኩን ለማስመሰል (Simulate network delay)
    setTimeout(() => {
        // መልእክቱ መላኩን የሚገልጽ ማሳሰቢያ
        alert("Thank you, Solomon received your message! (Frontend Demo)");
        
        // ፎርሙን ማጽዳት
        this.reset();
        
        // በተኑን ወደ ቀድሞ ሁኔታው መመለስ
        btn.innerText = originalText;
        btn.style.opacity = "1";
        btn.disabled = false;
    }, 1500);
});

// Smooth Scrolling ለሊንኮች (Navbar links)
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        section.scrollIntoView({ behavior: 'smooth' });
    });
});