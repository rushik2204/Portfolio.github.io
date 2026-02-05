// Initialize GSAP and create custom cursor
document.addEventListener('DOMContentLoaded', function() {
    // Create custom cursor
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    document.body.appendChild(cursor);
    
    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    document.body.appendChild(cursorFollower);
    
    // Cursor movement
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 100);
    });
    
    // Cursor hover effects
    document.querySelectorAll('a, button, .btn').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursorFollower.style.transform = 'scale(1.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.transform = 'scale(1)';
        });
    });
});

// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    if (hamburger) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Advanced Counter Animation with GSAP
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        
        gsap.to(counter, {
            duration: 2,
            innerHTML: target,
            ease: "power2.out",
            snap: { innerHTML: 1 },
            onUpdate: function() {
                counter.innerHTML = Math.ceil(counter.innerHTML);
            }
        });
    });
}

// Enhanced Skill Bars Animation
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach((bar, index) => {
        const width = bar.getAttribute('data-width');
        
        gsap.to(bar, {
            width: width,
            duration: 1.5,
            delay: index * 0.2,
            ease: "power2.out"
        });
    });
}

// Particles.js Configuration
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: "#00f5ff"
                },
                shape: {
                    type: "circle",
                    stroke: {
                        width: 0,
                        color: "#000000"
                    }
                },
                opacity: {
                    value: 0.5,
                    random: false,
                    anim: {
                        enable: false,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false,
                        speed: 40,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#00f5ff",
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 6,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "repulse"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 400,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }
}

// Advanced Neural Network Animation
function initNeuralNetwork() {
    const canvas = document.getElementById('neural-network');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const nodes = [];
    const connections = [];
    const nodeCount = 30;
    
    class Node {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 3 + 2;
            this.pulse = Math.random() * Math.PI * 2;
            this.connections = [];
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.pulse += 0.02;
            
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            
            // Keep nodes within bounds
            this.x = Math.max(0, Math.min(canvas.width, this.x));
            this.y = Math.max(0, Math.min(canvas.height, this.y));
        }
        
        draw() {
            const pulseRadius = this.radius + Math.sin(this.pulse) * 2;
            const alpha = 0.6 + Math.sin(this.pulse) * 0.4;
            
            // Outer glow
            ctx.beginPath();
            ctx.arc(this.x, this.y, pulseRadius * 2, 0, Math.PI * 2);
            const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, pulseRadius * 2);
            gradient.addColorStop(0, `rgba(0, 245, 255, ${alpha * 0.3})`);
            gradient.addColorStop(1, 'rgba(0, 245, 255, 0)');
            ctx.fillStyle = gradient;
            ctx.fill();
            
            // Core
            ctx.beginPath();
            ctx.arc(this.x, this.y, pulseRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 245, 255, ${alpha})`;
            ctx.fill();
        }
    }
    
    // Create nodes
    for (let i = 0; i < nodeCount; i++) {
        nodes.push(new Node());
    }
    
    function drawConnections() {
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    const alpha = (1 - distance / 150) * 0.5;
                    
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    
                    // Animated connection
                    const gradient = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
                    gradient.addColorStop(0, `rgba(0, 245, 255, ${alpha})`);
                    gradient.addColorStop(0.5, `rgba(131, 56, 236, ${alpha})`);
                    gradient.addColorStop(1, `rgba(255, 0, 110, ${alpha})`);
                    
                    ctx.strokeStyle = gradient;
                    ctx.lineWidth = 2;
                    ctx.stroke();
                    
                    // Data pulse effect
                    const pulsePos = (Date.now() * 0.001) % 1;
                    const pulseX = nodes[i].x + (nodes[j].x - nodes[i].x) * pulsePos;
                    const pulseY = nodes[i].y + (nodes[j].y - nodes[i].y) * pulsePos;
                    
                    ctx.beginPath();
                    ctx.arc(pulseX, pulseY, 3, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
                    ctx.fill();
                }
            }
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        nodes.forEach(node => {
            node.update();
            node.draw();
        });
        
        drawConnections();
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Enhanced Skills Chart with 3D effect
function initSkillsChart() {
    const ctx = document.getElementById('skillsChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Python', 'ML', 'Data Analysis', 'Statistics', 'AI Agents', 'SQL'],
            datasets: [{
                label: 'Skill Level',
                data: [90, 80, 85, 75, 80, 85],
                backgroundColor: 'rgba(0, 245, 255, 0.2)',
                borderColor: '#00f5ff',
                borderWidth: 3,
                pointBackgroundColor: '#00f5ff',
                pointBorderColor: '#ffffff',
                pointHoverBackgroundColor: '#ffffff',
                pointHoverBorderColor: '#00f5ff',
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        display: false
                    },
                    grid: {
                        color: 'rgba(0, 245, 255, 0.3)',
                        lineWidth: 2
                    },
                    angleLines: {
                        color: 'rgba(0, 245, 255, 0.3)',
                        lineWidth: 2
                    },
                    pointLabels: {
                        color: '#ffffff',
                        font: {
                            family: 'JetBrains Mono',
                            size: 12,
                            weight: 'bold'
                        }
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    });
}

// Intersection Observer for advanced animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // GSAP animations
            gsap.from(entry.target.children, {
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power2.out"
            });
            
            // Trigger specific animations
            if (entry.target.classList.contains('hero-stats')) {
                setTimeout(animateCounters, 500);
            }
            
            if (entry.target.classList.contains('skills')) {
                setTimeout(animateSkillBars, 800);
            }
            
            // Add glow effect to cards
            if (entry.target.classList.contains('projects-grid')) {
                gsap.to(entry.target.querySelectorAll('.project-card'), {
                    boxShadow: '0 0 30px rgba(0, 245, 255, 0.3)',
                    duration: 1,
                    stagger: 0.2,
                    ease: "power2.out"
                });
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.hero-stats, .about, .skills, .projects, .contact').forEach(el => {
    observer.observe(el);
});

// Navbar scroll effect with GSAP
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
        gsap.to(navbar, {
            background: 'rgba(10, 10, 10, 0.98)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 2px 20px rgba(0, 245, 255, 0.2)',
            duration: 0.3
        });
    } else {
        gsap.to(navbar, {
            background: 'rgba(10, 10, 10, 0.9)',
            boxShadow: 'none',
            duration: 0.3
        });
    }
    
    // Hide/show navbar on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        gsap.to(navbar, { y: -100, duration: 0.3 });
    } else {
        gsap.to(navbar, { y: 0, duration: 0.3 });
    }
    
    lastScrollY = currentScrollY;
});

// Enhanced form submission with animation
document.querySelector('.contact-form form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const button = this.querySelector('.btn');
    const originalText = button.innerHTML;
    
    // Animate button
    gsap.to(button, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
    
    // Change button text with animation
    button.innerHTML = 'Sending...';
    
    // Simulate form submission
    setTimeout(() => {
        button.innerHTML = 'Message Sent!';
        gsap.to(button, {
            backgroundColor: '#28ca42',
            duration: 0.3
        });
        
        setTimeout(() => {
            button.innerHTML = originalText;
            gsap.to(button, {
                backgroundColor: '',
                duration: 0.3
            });
            this.reset();
        }, 2000);
    }, 1000);
});

// Matrix rain effect for background
function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-10';
    canvas.style.opacity = '0.1';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const chars = '01';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let i = 0; i < columns; i++) {
        drops[i] = 1;
    }
    
    function draw() {
        ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00f5ff';
        ctx.font = fontSize + 'px JetBrains Mono';
        
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(draw, 100);
}

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    if (!element) return;
    
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 3D Tilt effect for cards
function init3DTilt() {
    const cards = document.querySelectorAll('.project-card, .cyber-card, .glass-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            gsap.to(card, {
                rotationX: rotateX,
                rotationY: rotateY,
                transformPerspective: 1000,
                duration: 0.3
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotationX: 0,
                rotationY: 0,
                duration: 0.3
            });
        });
    });
}

// Loading screen
function showLoadingScreen() {
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading-screen';
    loadingScreen.innerHTML = '<div class="loading-spinner"></div>';
    document.body.appendChild(loadingScreen);
    
    setTimeout(() => {
        gsap.to(loadingScreen, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                loadingScreen.remove();
            }
        });
    }, 2000);
}

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    showLoadingScreen();
    
    setTimeout(() => {
        initParticles();
        initNeuralNetwork();
        createMatrixRain();
        init3DTilt();
        
        // Initialize chart after a delay to ensure Chart.js is loaded
        setTimeout(() => {
            if (typeof Chart !== 'undefined') {
                initSkillsChart();
            }
        }, 1000);
        
        // GSAP entrance animations
        gsap.from('.hero-content', {
            y: 100,
            opacity: 0,
            duration: 1.5,
            ease: "power2.out",
            delay: 2.5
        });
        
        gsap.from('.nav-container', {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            delay: 2
        });
        
    }, 100);
});

// Parallax scrolling effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-icon');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        gsap.to(element, {
            y: scrolled * speed,
            duration: 0.3
        });
    });
});

// Add glitch effect to text on hover
document.querySelectorAll('.cyber-text, .neon-text').forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.style.animation = 'glitch 0.3s infinite';
    });
    
    element.addEventListener('mouseleave', () => {
        element.style.animation = '';
    });
});