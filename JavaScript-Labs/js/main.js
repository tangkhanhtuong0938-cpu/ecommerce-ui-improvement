:root {
  --bg: #f8fafc;
  --bg-alt: #eef4fb;
  --surface: #ffffff;
  --text: #1e293b;
  --text-muted: #475569;
  --primary: #2563eb;
  --primary-hover: #1d4ed8;
  --border: #e2e8f0;
  --shadow: 0 10px 25px rgba(15, 23, 42, 0.07);
  --radius: 14px;
}

body.dark-mode {
  --bg: #0f172a;
  --bg-alt: #162033;
  --surface: #1e293b;
  --text: #f1f5f9;
  --text-muted: #cbd5e1;
  --primary: #56aeff;
  --primary-hover: #3b82f6;
  --border: #334155;
  --shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: "Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.7;
  transition: background-color 0.25s ease, color 0.25s ease;
}
h1, h2, h3, .brand { font-family: "Paytone One", "Montserrat", sans-serif; letter-spacing: 0.2px; }
.container { width: min(1100px, 92%); margin: 0 auto; }

#scroll-progress {
  position: fixed; top: 0; left: 0; height: 3px; width: 0;
  background: var(--primary); z-index: 1000;
}

.site-header {
  position: sticky; top: 0; z-index: 900;
  background: var(--surface); border-bottom: 1px solid var(--border);
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
}
.nav-wrapper { display: flex; align-items: center; justify-content: space-between; min-height: 68px; }
.brand { text-decoration: none; font-size: 1.4rem; color: var(--text); }
.brand span { color: var(--primary); }
.nav-links { display: flex; align-items: center; gap: 20px; }
.nav-links a { text-decoration: none; color: var(--text-muted); font-weight: 600; font-size: 0.92rem; }
.nav-links a:hover { color: var(--primary); }
.theme-btn {
  background: var(--bg-alt); color: var(--text); border: 1px solid var(--border);
  padding: 8px 14px; border-radius: 999px; font: 600 0.85rem inherit; cursor: pointer;
}
.menu-toggle {
  display: none; background: none; border: 1px solid var(--border); color: var(--text);
  font-size: 1.3rem; padding: 6px 12px; border-radius: 8px; cursor: pointer;
}

.hero { padding: 56px 0 36px; }
.profile-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
  box-shadow: var(--shadow); padding: 36px; display: grid;
  grid-template-columns: 180px 1fr; gap: 32px; align-items: center;
}
.avatar-wrap {
  width: 170px; height: 170px; border-radius: 50%; overflow: hidden;
  border: 4px solid var(--primary); margin: 0 auto; background: var(--bg-alt);
}
.avatar-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.avatar-fallback {
  display: none; width: 100%; height: 100%; align-items: center; justify-content: center;
  background: var(--primary); color: #fff; font: 2.6rem "Paytone One", sans-serif;
}
.badge {
  display: inline-block; background: var(--bg-alt); color: var(--primary);
  font-weight: 700; font-size: 0.82rem; padding: 6px 14px; border-radius: 999px; margin-bottom: 12px;
}
.profile-info h1 { font-size: 2.1rem; margin-bottom: 14px; }
.student-meta { list-style: none; display: grid; gap: 6px; color: var(--text-muted); margin-bottom: 22px; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }

.btn {
  display: inline-block; text-decoration: none; padding: 11px 20px; border-radius: 10px;
  font-weight: 600; font-size: 0.92rem; white-space: nowrap;
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}
.btn:hover { transform: translateY(-2px); }
.btn-primary { background: var(--primary); color: #fff; }
.btn-primary:hover { background: var(--primary-hover); }
.btn-outline { border: 1.5px solid var(--primary); color: var(--primary); background: transparent; }
.btn-outline:hover { background: var(--primary); color: #fff; }
.btn-card {
  margin-top: auto; background: var(--bg-alt); color: var(--primary);
  text-align: center; border: 1px solid var(--border);
}
.btn-card:hover { background: var(--primary); color: #fff; border-color: var(--primary); }

.section { padding: 56px 0; }
.section-alt { background: var(--bg-alt); }
.section-header { text-align: center; margin-bottom: 32px; }
.section-header h2 { font-size: 1.75rem; margin-bottom: 8px; }
.section-subtitle { color: var(--text-muted); font-size: 0.96rem; }

.intro-box, .reflection-box, .lab-header-box {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 28px 32px; box-shadow: var(--shadow); display: grid; gap: 14px;
}
.reflection-box { border-left: 5px solid var(--primary); }

.lab-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.lab-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 26px; box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 14px;
}
.lab-tag {
  align-self: flex-start; background: var(--primary); color: #fff;
  font-weight: 700; font-size: 0.8rem; padding: 4px 12px; border-radius: 999px;
}
.lab-card h3 { font-size: 1.15rem; }
.lab-card p { color: var(--text-muted); font-size: 0.93rem; }

.filter-tabs { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; margin-bottom: 24px; }
.tab-btn {
  padding: 8px 18px; border-radius: 999px; border: 1px solid var(--border);
  background: var(--surface); color: var(--text-muted); font: 600 0.9rem inherit; cursor: pointer;
}
.tab-btn.active { background: var(--primary); color: #fff; border-color: var(--primary); }

.skills-list, .exercise-list { display: grid; gap: 16px; }
.skill-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 24px 28px; box-shadow: var(--shadow);
}
.skill-card.hidden { display: none; }
.skill-card h3 { font-size: 1.15rem; margin-bottom: 12px; color: var(--primary); }
.skill-card ul { padding-left: 20px; display: grid; gap: 8px; color: var(--text-muted); }
code {
  background: var(--bg-alt); padding: 2px 6px; border-radius: 5px;
  font-size: 0.88rem; color: var(--text);
}

/* Lab subpages */
.lab-page { padding: 36px 0 56px; }
.lab-container { width: min(920px, 92%); margin: 0 auto; }
.back-link { display: inline-block; margin-bottom: 20px; text-decoration: none; color: var(--primary); font-weight: 600; }
.lab-header-box { margin-bottom: 24px; }
.lab-header-box h1 { font-size: 1.75rem; }
.exercise-item {
  background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
  padding: 18px 22px; display: flex; justify-content: space-between; align-items: center;
  gap: 16px; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
}
.exercise-item h2 { font-family: "Montserrat", sans-serif; font-size: 1.02rem; font-weight: 700; margin-bottom: 4px; }
.exercise-item p { font-size: 0.9rem; color: var(--text-muted); }

.site-footer { background: var(--surface); border-top: 1px solid var(--border); padding: 24px 0; }
.footer-content {
  display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
  gap: 12px; font-size: 0.9rem; color: var(--text-muted);
}
.footer-content a { color: var(--primary); text-decoration: none; font-weight: 600; }

.back-to-top {
  position: fixed; right: 22px; bottom: 22px; width: 44px; height: 44px; border-radius: 50%;
  border: none; background: var(--primary); color: #fff; font-size: 1.2rem; cursor: pointer;
  box-shadow: var(--shadow); opacity: 0; pointer-events: none; transition: opacity 0.25s ease;
}
.back-to-top.show { opacity: 1; pointer-events: auto; }

@media (max-width: 900px) {
  .lab-grid { grid-template-columns: 1fr; }
  .profile-card { grid-template-columns: 1fr; text-align: center; }
  .hero-actions { justify-content: center; }
}
@media (max-width: 720px) {
  .menu-toggle { display: block; }
  .nav-links {
    display: none; position: absolute; top: 68px; left: 0; right: 0;
    background: var(--surface); border-bottom: 1px solid var(--border);
    flex-direction: column; padding: 18px; gap: 14px;
  }
  .nav-links.open { display: flex; }
  .exercise-item { flex-direction: column; align-items: flex-start; }
  .profile-card, .intro-box, .reflection-box { padding: 22px; }
}
