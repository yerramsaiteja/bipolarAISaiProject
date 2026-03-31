        // â•â•â• CURSOR â•â•â•
        const cd = document.getElementById('cd'), cr = document.getElementById('cr');
        let mx = 0, my = 0, rx = 0, ry = 0;
        document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cd.style.left = mx + 'px'; cd.style.top = my + 'px' });
        (function rl() { rx += (mx - rx) * .11; ry += (my - ry) * .11; cr.style.left = rx + 'px'; cr.style.top = ry + 'px'; requestAnimationFrame(rl) })();
        document.querySelectorAll('a,button,.pc,.cc,.tc,.sc,.sg').forEach(el => {
            el.addEventListener('mouseenter', () => { cd.classList.add('h'); cr.classList.add('h') });
            el.addEventListener('mouseleave', () => { cd.classList.remove('h'); cr.classList.remove('h') });
        });

        // â•â•â• NAV â•â•â•
        const nav = document.getElementById('nav');
        window.addEventListener('scroll', () => nav.classList.toggle('sk', scrollY > 60), { passive: true });

        // â•â•â• HAMBURGER â•â•â•
        const ham = document.getElementById('ham'), mob = document.getElementById('mobMenu');
        ham.addEventListener('click', () => mob.classList.toggle('open'));
        function closeMob() { mob.classList.remove('open') }

        // â•â•â• SCROLL REVEAL â•â•â•
        const ro = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); ro.unobserve(e.target) } }) }, { threshold: .1, rootMargin: '0px 0px -50px 0px' });
        document.querySelectorAll('.rv').forEach(el => ro.observe(el));

        // â•â•â• HERO ENTRANCE â•â•â•
        document.querySelectorAll('.he').forEach((el, i) => {
            el.style.cssText = `opacity:0;transform:translateY(40px) scale(0.98);transition:opacity 1.2s cubic-bezier(0.16,1,0.3,1) ${i * .18}s,transform 1.2s cubic-bezier(0.16,1,0.3,1) ${i * .18}s`;
            setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)' }, 80);
        });

        // â•â•â• PARTICLE CANVAS â•â•â•
        const cv = document.getElementById('hc'), ctx = cv.getContext('2d');
        let W, H, pts = [];
        function rsz() { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight }
        rsz(); window.addEventListener('resize', () => { rsz(); spawn() });
        function spawn() { pts = []; const n = Math.min(Math.floor(W / 16), 88); const cols = ['#8B5CF6', '#22D3EE', '#F472B6', '#34D399']; for (let i = 0; i < n; i++)pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45, r: Math.random() * 1.6 + .4, c: cols[Math.floor(Math.random() * 4)], a: Math.random() * .55 + .2 }) }
        spawn();
        function draw() { ctx.clearRect(0, 0, W, H); pts.forEach((p, i) => { p.x += p.vx; p.y += p.vy; if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.globalAlpha = p.a; ctx.fill(); for (let j = i + 1; j < pts.length; j++) { const dx = pts[j].x - p.x, dy = pts[j].y - p.y, d = Math.sqrt(dx * dx + dy * dy); if (d < 118) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pts[j].x, pts[j].y); ctx.strokeStyle = '#8B5CF6'; ctx.globalAlpha = .07 * (1 - d / 118); ctx.lineWidth = .6; ctx.stroke() } } ctx.globalAlpha = 1 }); requestAnimationFrame(draw) }
        draw();

        // â•â•â• COUNTERS â•â•â•
        const co = new IntersectionObserver(es => { es.forEach(e => { if (!e.isIntersecting) return; const el = e.target, t = parseFloat(el.dataset.t), s = el.dataset.s || ''; let st = null; const dur = 2000; (function step(ts) { if (!st) st = ts; const p = Math.min((ts - st) / dur, 1), ease = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(ease * t) + s; if (p < 1) requestAnimationFrame(step) })(performance.now()); co.unobserve(el) }) }, { threshold: .5 });
        document.querySelectorAll('.sn[data-t]').forEach(el => co.observe(el));

        // â•â•â• CARD TILT â•â•â•
        document.querySelectorAll('.pc,.cc').forEach(c => {
            c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width - .5) * 8, y = ((e.clientY - r.top) / r.height - .5) * 8; c.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-8px) scale(1.01)` });
            c.addEventListener('mouseleave', () => { c.style.transform = '' });
        });

        // â•â•â• MAGNETIC BUTTONS â•â•â•
        document.querySelectorAll('.btn').forEach(b => {
            b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) * .25, y = (e.clientY - r.top - r.height / 2) * .25; b.style.transform = `translate(${x}px,${y}px) translateY(-2px)` });
            b.addEventListener('mouseleave', () => { b.style.transform = '' });
        });

        // â•â•â• SMOOTH SCROLL â•â•â•
        document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = document.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }) } }));

        // â•â•â• ABOUT GRID RESPONSIVE â•â•â•
        function fixAbout() { const g = document.querySelector('.about-grid'); if (g) { g.style.gridTemplateColumns = window.innerWidth < 768 ? '1fr' : '1fr 1fr' } }
        fixAbout(); window.addEventListener('resize', fixAbout);

        // â•â•â• CHATBOT â•â•â•
        const SYSTEM = `You are the AI assistant for Bipolar Factory â€” a dedicated technology partner based in Coimbatore, Tamil Nadu, India. Be warm, sharp, and direct. Keep answers 2â€“4 sentences unless more detail is clearly needed. Never invent facts beyond what is listed.

COMPANY: Bipolar Factory Private Limited. Tagline: "Innovations of tomorrow, delivered today." Address: 2/118, First Floor, Nehru Nagar, Koundampalayam Road, Edayarpalayam, Coimbatore, Tamil Nadu 641025. Website: https://www.bipolarfactory.com

PRODUCTS:
1. OLY Store Sync â€” Revolutionary SaaS for video security networks. Real-time sync, fleet analytics, remote management.
2. OLY Control Center â€” Enterprise Video Management System (VMS). Centralized monitoring, AI-assisted alerts, incident response.
3. Metawood â€” Gamified streaming platform + decentralized creator economy. Web3, creators earn and own content.

SERVICES: Technical Consulting, Digital Transformation, Research, Custom Application Development.

CASE STUDIES:
1. Automated Vote Counting â€” Bihar State Election Commission. Transparent, tamper-proof counting. Partner: iNET Secure Labs.
2. Indoor GPS for Weaving Units â€” WoTA, Coimbatore. Enhanced worker productivity and precision.
3. EPR Compliance Portal â€” Zigma. Modernized waste management compliance.

CLIENTS: Zigma, WoTA, iNET Secure Labs, Bihar State Election Commission.
Social: facebook.com/bipolarfactory | twitter.com/bipolarfactory | linkedin.com/company/31221841
Careers: bipolarfactory.zohorecruit.in/jobs/Careers`;

        const fab = document.getElementById('cfab'), win = document.getElementById('cwin'), cclose = document.getElementById('cclose'), cbody = document.getElementById('cbody'), cinput = document.getElementById('cinput'), csend = document.getElementById('csend'), csugs = document.getElementById('csugs');

        fab.addEventListener('click', e => { e.stopPropagation(); win.classList.toggle('open'); if (win.classList.contains('open')) setTimeout(() => cinput.focus(), 300) });
        cclose.addEventListener('click', () => win.classList.remove('open'));
        document.addEventListener('click', e => { if (!win.contains(e.target) && e.target !== fab) win.classList.remove('open') });

        document.querySelectorAll('.sg').forEach(b => b.addEventListener('click', () => { cinput.value = b.textContent.trim(); sendMsg() }));
        cinput.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMsg() } });
        csend.addEventListener('click', sendMsg);

        function addBbl(content, role) { const d = document.createElement('div'); d.className = 'bbl ' + role; if (role === 'typing') { d.innerHTML = '<div class="tdots"><span></span><span></span><span></span></div>' } else { d.textContent = content } cbody.appendChild(d); cbody.scrollTop = cbody.scrollHeight; return d }

        async function sendMsg() {
            const txt = cinput.value.trim(); if (!txt) return;
            cinput.value = ''; csend.disabled = true;
            if (csugs) csugs.style.display = 'none';
            addBbl(txt, 'user');
            const typing = addBbl('', 'typing');
            try {
                const apiKey = ''; // Insert your Anthropic API Key here to use real API
                if (!apiKey) {
                    // Mock Response
                    setTimeout(() => {
                        typing.remove();
                        addBbl("Hi, how can I help you? This is Bipolar bot (Mock Response: please add an API key).", 'bot');
                    }, 1200);
                    return;
                }

                const res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': apiKey, 'Content-Type': 'application/json', 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, body: JSON.stringify({ model: 'claude-3-5-sonnet-20241022', max_tokens: 1000, system: SYSTEM, messages: [{ role: 'user', content: txt }] }) });
                const data = await res.json();
                if (data.error) { typing.remove(); addBbl('Error: ' + (data.error.message || 'Something went wrong') + '. Visit bipolarfactory.com/contact-us', 'bot'); return }
                const reply = data.content?.[0]?.text || "Couldn't fetch a response. Visit bipolarfactory.com/contact-us!";
                typing.remove(); addBbl(reply, 'bot');
            } catch (err) { typing.remove(); addBbl("Connection issue. Please visit bipolarfactory.com/contact-us!", "bot") }
            finally { csend.disabled = false; cinput.focus() }
        }
