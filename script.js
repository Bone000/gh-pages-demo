// 年份自动更新
document.getElementById('year').textContent = new Date().getFullYear();

// 主题切换（带本地记忆）
const toggle = document.getElementById('themeToggle');
const icon = document.getElementById('themeIcon');
const root = document.documentElement;

function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    try { localStorage.setItem('gh-demo-theme', theme); } catch (e) {}
}

const saved = (() => { try { return localStorage.getItem('gh-demo-theme'); } catch (e) { return null; } })();
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(saved || (prefersDark ? 'dark' : 'light'));

toggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
});
