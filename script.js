// Navigasi responsif
function toggleNav() {
    document.getElementById('navLinks').classList.toggle('open');
}

// Logika perpindahan tab pada SOP
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const panel = document.getElementById('tab-' + target);
        panel.classList.add('active');

        panel.querySelectorAll('.reveal').forEach(el => {
            el.classList.remove('visible');
            setTimeout(() => el.classList.add('visible'), 60);
        });
    });
});

// Logika buka-tutup FAQ
function toggleFAQ(question) {
    const item = question.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
}

// Efek animasi scroll reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.10 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Simulasi tombol unduh SOP
function fakeDownload(btn) {
    const orig = btn.innerHTML;
    btn.innerHTML = '✅ Mengunduh...';
    btn.disabled = true;
    setTimeout(() => {
        btn.innerHTML = orig;
        btn.disabled = false;
    }, 2200);
}