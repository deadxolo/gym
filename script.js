// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Mobile Menu Toggle =====
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Scroll to Top Button =====
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Timezone Support =====
function getUserTimezone() {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

function displayUserTimezone() {
    const timezone = getUserTimezone();
    const timezoneElement = document.getElementById('user-timezone');
    if (timezoneElement) {
        timezoneElement.textContent = timezone;
    }
}

// ===== Class Schedule Data =====
const classSchedule = [
    // Monday
    { day: 'monday', time: '06:00', class: 'HIIT Training', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },
    { day: 'monday', time: '08:00', class: 'Yoga & Pilates', trainer: 'Emily Chen', duration: '50 min', level: 'All Levels' },
    { day: 'monday', time: '10:00', class: 'Strength Training', trainer: 'Sarah Mitchell', duration: '60 min', level: 'Intermediate' },
    { day: 'monday', time: '17:00', class: 'Boxing & Kickboxing', trainer: 'David Rodriguez', duration: '55 min', level: 'All Levels' },
    { day: 'monday', time: '19:00', class: 'Spin Classes', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },

    // Tuesday
    { day: 'tuesday', time: '06:30', class: 'Cardio Blast', trainer: 'Sarah Mitchell', duration: '40 min', level: 'Beginner' },
    { day: 'tuesday', time: '09:00', class: 'Strength Training', trainer: 'Sarah Mitchell', duration: '60 min', level: 'Intermediate' },
    { day: 'tuesday', time: '12:00', class: 'Yoga & Pilates', trainer: 'Emily Chen', duration: '50 min', level: 'All Levels' },
    { day: 'tuesday', time: '18:00', class: 'HIIT Training', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },
    { day: 'tuesday', time: '20:00', class: 'Boxing & Kickboxing', trainer: 'David Rodriguez', duration: '55 min', level: 'All Levels' },

    // Wednesday
    { day: 'wednesday', time: '07:00', class: 'Spin Classes', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },
    { day: 'wednesday', time: '10:00', class: 'HIIT Training', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },
    { day: 'wednesday', time: '14:00', class: 'Yoga & Pilates', trainer: 'Emily Chen', duration: '50 min', level: 'All Levels' },
    { day: 'wednesday', time: '17:30', class: 'Strength Training', trainer: 'Sarah Mitchell', duration: '60 min', level: 'Intermediate' },
    { day: 'wednesday', time: '19:30', class: 'Cardio Blast', trainer: 'Sarah Mitchell', duration: '40 min', level: 'Beginner' },

    // Thursday
    { day: 'thursday', time: '06:00', class: 'Boxing & Kickboxing', trainer: 'David Rodriguez', duration: '55 min', level: 'All Levels' },
    { day: 'thursday', time: '09:30', class: 'Yoga & Pilates', trainer: 'Emily Chen', duration: '50 min', level: 'All Levels' },
    { day: 'thursday', time: '11:00', class: 'Strength Training', trainer: 'Sarah Mitchell', duration: '60 min', level: 'Intermediate' },
    { day: 'thursday', time: '18:00', class: 'HIIT Training', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },
    { day: 'thursday', time: '20:00', class: 'Spin Classes', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },

    // Friday
    { day: 'friday', time: '06:30', class: 'Cardio Blast', trainer: 'Sarah Mitchell', duration: '40 min', level: 'Beginner' },
    { day: 'friday', time: '08:30', class: 'HIIT Training', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },
    { day: 'friday', time: '10:30', class: 'Yoga & Pilates', trainer: 'Emily Chen', duration: '50 min', level: 'All Levels' },
    { day: 'friday', time: '17:00', class: 'Boxing & Kickboxing', trainer: 'David Rodriguez', duration: '55 min', level: 'All Levels' },
    { day: 'friday', time: '19:00', class: 'Strength Training', trainer: 'Sarah Mitchell', duration: '60 min', level: 'Intermediate' },

    // Saturday
    { day: 'saturday', time: '08:00', class: 'Yoga & Pilates', trainer: 'Emily Chen', duration: '50 min', level: 'All Levels' },
    { day: 'saturday', time: '10:00', class: 'HIIT Training', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },
    { day: 'saturday', time: '12:00', class: 'Spin Classes', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },
    { day: 'saturday', time: '14:00', class: 'Strength Training', trainer: 'Sarah Mitchell', duration: '60 min', level: 'Intermediate' },
    { day: 'saturday', time: '16:00', class: 'Boxing & Kickboxing', trainer: 'David Rodriguez', duration: '55 min', level: 'All Levels' },

    // Sunday
    { day: 'sunday', time: '09:00', class: 'Yoga & Pilates', trainer: 'Emily Chen', duration: '50 min', level: 'All Levels' },
    { day: 'sunday', time: '11:00', class: 'Cardio Blast', trainer: 'Sarah Mitchell', duration: '40 min', level: 'Beginner' },
    { day: 'sunday', time: '13:00', class: 'HIIT Training', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },
    { day: 'sunday', time: '15:00', class: 'Strength Training', trainer: 'Sarah Mitchell', duration: '60 min', level: 'Intermediate' },
    { day: 'sunday', time: '17:00', class: 'Spin Classes', trainer: 'Marcus Johnson', duration: '45 min', level: 'All Levels' },
];

// ===== Format Time to User's Timezone =====
function formatTimeToUserTimezone(timeString, day) {
    // Create a date object for the class time
    const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = new Date();
    const currentDay = today.getDay();
    const targetDay = daysOfWeek.indexOf(day.toLowerCase());

    // Calculate days difference
    let dayDiff = targetDay - currentDay;
    if (dayDiff < 0) dayDiff += 7;

    const classDate = new Date(today);
    classDate.setDate(today.getDate() + dayDiff);

    const [hours, minutes] = timeString.split(':');
    classDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    // Format time in user's locale
    return classDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
}

// ===== Render Schedule =====
function renderSchedule(filterDay = 'all') {
    const scheduleBody = document.getElementById('schedule-body');
    if (!scheduleBody) return;

    scheduleBody.innerHTML = '';

    const filteredSchedule = filterDay === 'all'
        ? classSchedule
        : classSchedule.filter(item => item.day === filterDay);

    filteredSchedule.forEach(item => {
        const formattedTime = formatTimeToUserTimezone(item.time, item.day);

        let levelClass = 'level-beginner';
        if (item.level.includes('Intermediate')) levelClass = 'level-intermediate';
        if (item.level.includes('Advanced')) levelClass = 'level-advanced';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${formattedTime}</strong></td>
            <td>${item.class}</td>
            <td>${item.trainer}</td>
            <td>${item.duration}</td>
            <td><span class="class-level ${levelClass}">${item.level}</span></td>
            <td><button class="btn-book" onclick="bookClass('${item.class}', '${formattedTime}')">Book</button></td>
        `;
        scheduleBody.appendChild(row);
    });
}

// ===== Schedule Filter Buttons =====
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(b => b.classList.remove('active'));

        // Add active class to clicked button
        btn.classList.add('active');

        // Filter schedule
        const day = btn.getAttribute('data-day');
        renderSchedule(day);
    });
});

// ===== Book Class Function =====
function bookClass(className, time) {
    alert(`Class booked successfully!\n\nClass: ${className}\nTime: ${time}\n\nYou will receive a confirmation email shortly.`);
}

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const interest = document.getElementById('interest').value;
        const message = document.getElementById('message').value;

        // Validate form
        if (!name || !email || !phone || !interest || !message) {
            formMessage.textContent = 'Please fill in all fields';
            formMessage.className = 'form-message error';
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            formMessage.textContent = 'Please enter a valid email address';
            formMessage.className = 'form-message error';
            return;
        }

        // Phone validation
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(phone)) {
            formMessage.textContent = 'Please enter a valid phone number';
            formMessage.className = 'form-message error';
            return;
        }

        // Simulate form submission
        formMessage.textContent = 'Sending message...';
        formMessage.className = 'form-message';
        formMessage.style.display = 'block';
        formMessage.style.background = 'rgba(102, 126, 234, 0.1)';
        formMessage.style.color = '#667eea';

        setTimeout(() => {
            formMessage.textContent = 'Thank you! Your message has been sent successfully. We will contact you soon!';
            formMessage.className = 'form-message success';

            // Reset form
            contactForm.reset();

            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }, 2000);
    });
}

// ===== Newsletter Form =====
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');

        if (emailInput.value) {
            alert('Thank you for subscribing to our newsletter!');
            emailInput.value = '';
        }
    });
}

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .class-card, .pricing-card, .trainer-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ===== Counter Animation =====
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = entry.target.querySelectorAll('.stat h3');
            const values = [5000, 50, 100];

            stats.forEach((stat, index) => {
                animateCounter(stat, values[index]);
            });

            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===== Parallax Effect on Hero =====
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.querySelector('.hero-content');

    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 700);
    }
});

// ===== Initialize on Page Load =====
document.addEventListener('DOMContentLoaded', function() {
    // Display user's timezone
    displayUserTimezone();

    // Render initial schedule
    renderSchedule();

    // Add hover effect to buttons
    document.querySelectorAll('.btn, .btn-book').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });

        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Preload animation
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Prevent default behavior for demo links =====
document.querySelectorAll('a[href="#"]').forEach(link => {
    if (!link.classList.contains('nav-link')) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
        });
    }
});

// ===== Add active class to current section in nav =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===== Loading Animation =====
window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.3s ease';
    document.body.style.opacity = '1';
});

// Set initial body opacity
document.body.style.opacity = '0';
