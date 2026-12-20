// ---anvas partículas پس‌زمینه---
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? '#00f2ff' : '#7000ff';
        this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

for (let i = 0; i < 60; i++) particles.push(new Particle());

function animateBg() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    // خطوط ارتباطی بین ذرات نزدیک
    particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                ctx.strokeStyle = dist < 100 ? '#00f2ff' : '#7000ff';
                ctx.globalAlpha = 0.15 * (1 - dist / 150);
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
        });
    });
    requestAnimationFrame(animateBg);
}
animateBg();

// ---ساعت نوار ناوبری---
function updateTime() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('fa-IR', { hour12: false });
    const el = document.getElementById('navTime');
    if (el) el.textContent = timeStr;
}
setInterval(updateTime, 1000);
updateTime();

// ---فرم تماس---
const form = document.getElementById('contactForm');
const msgEl = document.getElementById('contactMsg');
const toast = document.getElementById('toast');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);

        try {
            const res = await fetch('/contact', {
                method: 'POST',
                body: formData,
                headers: { 'X-Requested-With': 'XMLHttpRequest' }
            });

            if (res.ok) {
                showToast('پیام شما با موفقیت ارسال شد!', 'success');
                msgEl.textContent = 'پیام شما با موفقیت ارسال شد!';
                msgEl.className = 'contact-msg success';
                form.reset();
            } else {
                showToast('خطا در ارسال پیام.', 'error');
                msgEl.textContent = 'خطا در ارسال پیام.';
                msgEl.className = 'contact-msg error';
            }
        } catch (err) {
            showToast('خطا در ارتباط با سرور.', 'error');
            msgEl.textContent = 'خطا در ارتباط با سرور.';
            msgEl.className = 'contact-msg error';
        }
    });
}

// ---اعلان توست---
function showToast(text, type = 'info') {
    toast.textContent = text;
    toast.className = 'toast show';
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ---فعال کردن لینک ناوبری بر اساسScroll---
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function highlightNav() {
    let current = '';
    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 100;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        if (top >= offset && top < offset + height) current = id;
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}
window.addEventListener('scroll', highlightNav);

// ---سال کپی رایت---
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
