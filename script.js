document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Dynamic Header on Scroll ---
    const header = document.querySelector('header');
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
            scrollTopBtn.classList.add('visible');
        } else {
            header.classList.remove('scrolled');
            scrollTopBtn.classList.remove('visible');
        }
    });

    // --- 2. Scroll to Top Functionality ---
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- 3. Reservation Modal Logic ---
    const modal = document.getElementById('reservation-modal');
    const reserveBtn = document.getElementById('reserve-btn');
    const closeBtns = document.querySelectorAll('.close-modal, .close-modal-btn');
    const reservationForm = document.getElementById('reservation-form');
    const formContainer = document.getElementById('modal-form-container');
    const successMessage = document.getElementById('modal-success-message');

    // Open Modal
    reserveBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });

    // Close Modal
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            // Reset modal state after a small delay
            setTimeout(() => {
                formContainer.style.display = 'block';
                successMessage.style.display = 'none';
                reservationForm.reset();
            }, 300);
        });
    });

    // Close on Outside Click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Form Submission (Dynamic Update)
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate an API call
        const submitBtn = reservationForm.querySelector('button');
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;

        setTimeout(() => {
            formContainer.style.display = 'none';
            successMessage.style.display = 'block';
            submitBtn.textContent = 'Confirm Booking';
            submitBtn.disabled = false;
        }, 1500);
    });

    // --- 4. Interactive Menu "Likes" ---
    const likeButtons = document.querySelectorAll('.like-btn');
    const favCountDisplay = document.getElementById('fav-count');
    let favoritesCount = 0;

    likeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('liked');
            
            if (btn.classList.contains('liked')) {
                favoritesCount++;
                btn.innerHTML = '&hearts;';
            } else {
                favoritesCount--;
            }
            
            favCountDisplay.textContent = favoritesCount;
            favCountDisplay.style.transform = 'scale(1.2)';
            setTimeout(() => {
                favCountDisplay.style.transform = 'scale(1)';
            }, 200);
        });
    });

    // --- 5. Dark Mode Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        if (body.classList.contains('dark-theme')) {
            themeToggle.textContent = '☀️';
        } else {
            themeToggle.textContent = '🌙';
        }
    });

    // --- 6. Menu Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const featureCards = document.querySelectorAll('.feature-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            featureCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    card.classList.remove('hide');
                    card.classList.add('show');
                } else {
                    card.classList.remove('show');
                    card.classList.add('hide');
                }
            });
        });
    });
});
