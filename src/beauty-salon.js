import {
    createIcons,
    Leaf,
    Heart,
    Sparkles,
    Clock,
    Instagram,
    Facebook,
    Youtube
} from 'lucide';

// Initialize Lucide Icons
createIcons({
    icons: {
        Leaf,
        Heart,
        Sparkles,
        Clock,
        Instagram,
        Facebook,
        Pinterest
    },
});

// Gallery Filtering Logic
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        galleryItems.forEach(item => {
            if (filter === 'all' || item.classList.contains(filter)) {
                item.classList.remove('hide');
                // Simple fade in effect
                item.style.opacity = '0';
                setTimeout(() => {
                    item.style.opacity = '1';
                }, 10);
            } else {
                item.classList.add('hide');
            }
        });
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

console.log('Lumina Spa & Salon Demo Loaded');
