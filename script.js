// PAGE 1 - Question Page
if (document.body.classList.contains('page1')) {
    // Yes button size multiplier
    let yesButtonMultiplier = 1;

    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');

    // Yes button click - redirect to yes page
    yesBtn.addEventListener('click', () => {
        window.location.href = 'yes.html';
    });

    // No button click - make yes button bigger
    noBtn.addEventListener('click', () => {
        yesButtonMultiplier += 0.3;
        yesBtn.style.transform = `scale(${yesButtonMultiplier})`;
        
        // Move no button away randomly
        const randomX = (Math.random() - 0.5) * 200;
        const randomY = (Math.random() - 0.5) * 200;
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
        
        // Create particle explosion
        createParticles(noBtn.getBoundingClientRect());
        
        // Random "No" messages
        const noMessages = ['Nope!', 'Try again!', 'Really?', 'Come on!', 'Seriously?'];
        noBtn.textContent = noMessages[Math.floor(Math.random() * noMessages.length)];
    });

    // Generate falling hearts
    function createFallingHearts() {
        const heartsContainer = document.querySelector('.hearts-container');
        const hearts = ['❤️', '💖', '💕', '💗', '💝'];
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.classList.add('heart-fall');
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                
                const randomX = Math.random() * window.innerWidth;
                const randomDuration = 5 + Math.random() * 5;
                const randomDelay = Math.random() * 2;
                
                heart.style.left = randomX + 'px';
                heart.style.top = '-50px';
                heart.style.animation = `fall ${randomDuration}s linear ${randomDelay}s forwards, sway 3s ease-in-out infinite`;
                
                heartsContainer.appendChild(heart);
                
                setTimeout(() => heart.remove(), (randomDuration + randomDelay) * 1000);
            }, i * 300);
        }
    }

    // Canvas heart particles
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = [];

    class Particle {
        constructor(x, y) {
            this.x = x || Math.random() * canvas.width;
            this.y = y || Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.life = 255;
            this.size = Math.random() * 3 + 1;
            this.color = `hsl(${Math.random() * 50 + 330}, 100%, ${Math.random() * 30 + 50}%)`;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.vy += 0.1; // gravity
            this.life -= 3;
        }

        draw() {
            ctx.fillStyle = `rgba(255, 100, 150, ${this.life / 255})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function createParticles(rect) {
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        for (let i = 0; i < 30; i++) {
            particles.push(new Particle(x, y));
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();
            
            if (particles[i].life <= 0) {
                particles.splice(i, 1);
            }
        }
        
        requestAnimationFrame(animateParticles);
    }

    animateParticles();

    // Start the animation on load
    window.addEventListener('load', () => {
        createFallingHearts();
        setInterval(createFallingHearts, 8000);
    });
}

// PAGE 2 - Celebration Page
if (document.body.classList.contains('page2')) {
    // Create stars
    function createStars() {
        const starsContainer = document.querySelector('.stars-container');
        const starCount = 100;
        
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            
            const size = Math.random() * 3 + 1;
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDuration = (Math.random() * 3 + 2) + 's';
            star.style.animationDelay = Math.random() * 3 + 's';
            
            starsContainer.appendChild(star);
        }
    }

    // Create floating roses
    function createRoses() {
        const roseContainer = document.querySelector('.rose-container');
        const roses = ['🌹', '🌷', '🌹'];
        
        for (let i = 0; i < 6; i++) {
            const rose = document.createElement('div');
            rose.classList.add('rose');
            rose.textContent = roses[Math.floor(Math.random() * roses.length)];
            
            rose.style.left = Math.random() * 100 + '%';
            rose.style.top = Math.random() * 100 + '%';
            rose.style.animationDuration = (Math.random() * 4 + 4) + 's';
            rose.style.animationDelay = Math.random() * 2 + 's';
            
            roseContainer.appendChild(rose);
        }
    }

    // Canvas animation for page 2
    const canvas2 = document.getElementById('canvas2');
    const ctx2 = canvas2.getContext('2d');

    function resizeCanvas() {
        canvas2.width = window.innerWidth;
        canvas2.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles2 = [];

    class Particle2 {
        constructor() {
            this.x = Math.random() * canvas2.width;
            this.y = Math.random() * canvas2.height;
            this.vx = (Math.random() - 0.5) * 1;
            this.vy = (Math.random() - 0.5) * 1;
            this.life = 255;
            this.size = Math.random() * 4 + 1;
            this.angle = Math.random() * Math.PI * 2;
        }

        update() {
            this.x += Math.cos(this.angle) * 0.5;
            this.y += Math.sin(this.angle) * 0.5;
            this.angle += Math.random() * 0.1 - 0.05;
            this.life -= 1;
        }

        draw() {
            ctx2.fillStyle = `rgba(255, 100, 150, ${this.life / 255})`;
            ctx2.beginPath();
            ctx2.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx2.fill();
            
            // Add glow
            ctx2.strokeStyle = `rgba(255, 200, 220, ${this.life / 255 * 0.5})`;
            ctx2.lineWidth = 2;
            ctx2.stroke();
        }
    }

    // Create confetti
    function createConfetti() {
        for (let i = 0; i < 15; i++) {
            particles2.push(new Particle2());
        }
    }

    function animateParticles2() {
        ctx2.clearRect(0, 0, canvas2.width, canvas2.height);
        
        for (let i = particles2.length - 1; i >= 0; i--) {
            particles2[i].update();
            particles2[i].draw();
            
            if (particles2[i].life <= 0) {
                particles2.splice(i, 1);
            }
        }
        
        requestAnimationFrame(animateParticles2);
    }

    animateParticles2();

    // Continuous confetti creation
    window.addEventListener('load', () => {
        createStars();
        createRoses();
        
        setInterval(() => {
            createConfetti();
        }, 500);
    });

    // Create particle effects on mouse move
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.8) {
            for (let i = 0; i < 3; i++) {
                const particle = new Particle2();
                particle.x = e.clientX + (Math.random() - 0.5) * 50;
                particle.y = e.clientY + (Math.random() - 0.5) * 50;
                particles2.push(particle);
            }
        }
    });
}
