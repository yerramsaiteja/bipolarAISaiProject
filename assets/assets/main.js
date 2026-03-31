// NAV SCROLL EFFECT
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 24);
});

// CURSOR
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    cursorDot.style.transform = `translate(${clientX}px, ${clientY}px)`;
    cursorRing.style.left = clientX + 'px';
    cursorRing.style.top = clientY + 'px';
});

document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .card')) {
        cursorRing.classList.add('hover');
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .card')) {
        cursorRing.classList.remove('hover');
    }
});

// FADE-IN SECTIONS
const fadeSections = document.querySelectorAll('.fade-section');
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    },
    { threshold: 0.1 }
);
fadeSections.forEach((sec) => observer.observe(sec));

// CHATBOT
const chatLauncher = document.getElementById('chatLauncher');
const chatPanel = document.getElementById('chatPanel');
const chatCloseBtn = document.getElementById('chatCloseBtn');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');

chatLauncher.addEventListener('click', () => {
    chatPanel.classList.toggle('open');
});

chatCloseBtn.addEventListener('click', () => {
    chatPanel.classList.remove('open');
});

function appendMessage(text, type = 'user') {
    const div = document.createElement('div');
    div.classList.add('chat-message');
    if (type === 'system') div.classList.add('system');
    div.innerHTML = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function handleSend() {
    const value = chatInput.value.trim();
    if (!value) return;

    appendMessage(value, 'user');
    chatInput.value = '';

    setTimeout(() => {
        const lower = value.toLowerCase();
        let reply;

        if (lower.includes('oly')) {
            reply = "OLY Store Sync turns your existing CCTV cameras into a real‑time retail analytics platform.";
        } else if (lower.includes('custom') || lower.includes('development')) {
            reply = "Yes, we build custom applications and AI/IoT solutions as a technology partner.";
        } else if (lower.includes('contact')) {
            reply = "You can contact us using the details in the Contact section of this page.";
        } else {
            reply = "Thanks! This is a demo bot. For detailed info, please reach out via the Contact section.";
        }

        appendMessage(reply, 'system');
    }, 500);
}

chatSendBtn.addEventListener('click', handleSend);
chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
});