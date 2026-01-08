// DOM Elements
const popupOverlay = document.getElementById('welcomePopup');
const closePopup = document.querySelector('.close-popup');
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const carousel = document.querySelector('.carousel');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const indicators = document.querySelectorAll('.indicator');
const carouselSlides = document.querySelectorAll('.carousel-slide');
const mapRegions = document.querySelectorAll('.region');
const btnInfo = document.querySelectorAll('.btn-info');

// Variables
let currentSlide = 0;
const totalSlides = carouselSlides.length;
let slideInterval;

// Show welcome popup on page load
window.addEventListener('load', () => {
    setTimeout(() => {
        popupOverlay.style.display = 'flex';
    }, 1000);
});

// Close popup
closePopup.addEventListener('click', () => {
    popupOverlay.style.display = 'none';
});

// Close popup when clicking outside
popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
        popupOverlay.style.display = 'none';
    }
});

// Navigation functionality
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Get target section
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        // Update active nav link
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        link.classList.add('active');
        
        // Hide all sections
        sections.forEach(section => section.classList.remove('active'));
        
        // Show target section
        targetSection.classList.add('active');
        
        // Close mobile menu if open
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Carousel functionality
function updateCarousel() {
    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update indicators
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
    
    // Update slides
    carouselSlides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateCarousel();
}

// Carousel event listeners
prevBtn.addEventListener('click', () => {
    prevSlide();
    resetInterval();
});

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetInterval();
});

indicators.forEach(indicator => {
    indicator.addEventListener('click', () => {
        const slideIndex = parseInt(indicator.getAttribute('data-slide'));
        goToSlide(slideIndex);
        resetInterval();
    });
});

// SVG Map Interactivity
mapRegions.forEach(region => {
    region.addEventListener('click', function() {
        const regionId = this.id;
        showRegionInfo(regionId);
        
        // Highlight the region
        mapRegions.forEach(r => r.style.opacity = '0.6');
        this.style.opacity = '1';
        this.style.fill = '#ff9900';
        
        // Reset after 2 seconds
        setTimeout(() => {
            this.style.fill = '';
            mapRegions.forEach(r => r.style.opacity = '1');
        }, 2000);
    });
    
    region.addEventListener('mouseenter', function() {
        this.style.opacity = '0.8';
    });
    
    region.addEventListener('mouseleave', function() {
        this.style.opacity = '1';
    });
});

// Button info event listeners
btnInfo.forEach(button => {
    button.addEventListener('click', function() {
        const regionId = this.getAttribute('data-region');
        showRegionInfo(regionId);
    });
});

// Function to show region information
function showRegionInfo(regionId) {
    const regionInfo = {
        'mamuju': {
            name: 'Kabupaten Mamuju',
            description: 'Ibu kota provinsi Sulawesi Barat',
            luas: '4.999,69 km²',
            populasi: '278.764 jiwa',
            potensi: 'Perikanan, Perkebunan, Pariwisata',
            ibuKota: 'Mamuju'
        },
        'majene': {
            name: 'Kabupaten Majene',
            description: 'Daerah dengan sejarah kerajaan Mandar',
            luas: '947,84 km²',
            populasi: '166.505 jiwa',
            potensi: 'Pertanian, Perikanan, Kerajinan',
            ibuKota: 'Majene'
        },
        'polewali': {
            name: 'Kabupaten Polewali Mandar',
            description: 'Pusat industri dan kerajinan tradisional',
            luas: '1.775,65 km²',
            populasi: '517.677 jiwa',
            potensi: 'Industri, Perkebunan, Perikanan',
            ibuKota: 'Polewali'
        },
        'mamasa': {
            name: 'Kabupaten Mamasa',
            description: 'Daerah pegunungan dengan wisata alam',
            luas: '3.005,88 km²',
            populasi: '140.082 jiwa',
            potensi: 'Pariwisata, Pertanian, Perkebunan',
            ibuKota: 'Mamasa'
        },
        'pasangkayu': {
            name: 'Kabupaten Pasangkayu',
            description: 'Daerah dengan potensi perikanan besar',
            luas: '3.043,75 km²',
            populasi: '174.873 jiwa',
            potensi: 'Perikanan, Perkebunan, Pertambangan',
            ibuKota: 'Pasangkayu'
        },
        'mamuju-tengah': {
            name: 'Kabupaten Mamuju Tengah',
            description: 'Daerah pemekaran dari Kabupaten Mamuju',
            luas: '3.014,37 km²',
            populasi: '142.913 jiwa',
            potensi: 'Pertanian, Perkebunan, Peternakan',
            ibuKota: 'Tobadak'
        }
    };
    
    const info = regionInfo[regionId];
    if (info) {
        alert(`${info.name}\n\nDeskripsi: ${info.description}\nLuas Wilayah: ${info.luas}\nPopulasi: ${info.populasi}\nPotensi: ${info.potensi}\nIbu Kota: ${info.ibuKota}`);
    }
}

// Auto slide
function startInterval() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Start carousel auto slide
    startInterval();
    
    // Pause carousel on hover
    carousel.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    carousel.addEventListener('mouseleave', () => {
        startInterval();
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `fadeIn 0.5s ease forwards`;
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.struktur-item, .berita-item, .potensi-card, .wisata-card').forEach(el => {
        observer.observe(el);
    });
});