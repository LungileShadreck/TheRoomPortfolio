document.addEventListener('DOMContentLoaded', () => {
    // Initialize Mobile Menu
    initMobileMenu();

    // Initialize Animations
    initScrollObserver();
});

function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        // Close menu when a link is clicked
        const links = menu.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.add('hidden');
            });
        });
    }
}

function initScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Modal Logic
function openModal(projectId) {
    const modal = document.getElementById('project-modal');
    const content = document.getElementById(`modal-${projectId}`);

    if (modal && content) {
        modal.classList.remove('hidden');
        // Force reflow
        void modal.offsetWidth;
        modal.classList.remove('opacity-0');

        content.classList.remove('hidden');
        // Small delay for scale effect
        setTimeout(() => {
            content.classList.remove('scale-95');
            content.classList.add('scale-100');
        }, 50);

        document.body.style.overflow = 'hidden'; // Lock scroll
    }
}

function closeModal() {
    const modal = document.getElementById('project-modal');
    // Hide all contents
    const contents = modal.querySelectorAll('[id^="modal-"]');

    if (modal) {
        modal.classList.add('opacity-0');

        contents.forEach(c => {
            c.classList.remove('scale-100');
            c.classList.add('scale-95');
        });

        setTimeout(() => {
            modal.classList.add('hidden');
            contents.forEach(c => c.classList.add('hidden'));
            document.body.style.overflow = ''; // Unlock scroll
        }, 500); // Match transition duration
    }
}

// Close on Escape Key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});
