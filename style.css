/* =========================================================
   style.css – foundations: tokens, reset, typography, layout
   Colours live in themes.css. Components live in components.css.
   Mobile-first; larger screens are handled in responsive.css.
   ========================================================= */

:root {
  /* Typography */
  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-display: "Space Grotesk", var(--font-sans);
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --font-math: "STIX Two Text", "Cambria Math", "Latin Modern Math", "Times New Roman", serif;

  /* Spacing, radii, sizes */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --radius-sm: 0.5rem;
  --radius-md: 0.75rem;
  --radius-lg: 1.1rem;
  --radius-xl: 1.5rem;
  --topbar-h: 3.75rem;
  --sidebar-w: 17rem;
  --content-max: 76rem;
  --bottom-nav-h: 4rem;

  /* Layers */
  --z-topbar: 40;
  --z-drawer: 60;
  --z-search: 70;
  --z-toast: 90;
  --z-loading: 100;

  /* Easing */
  --ease: cubic-bezier(0.22, 0.8, 0.28, 1);
}

/* ---------- Reset ---------- */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; scroll-padding-top: calc(var(--topbar-h) + 1rem); }
body {
  margin: 0;
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.6;
  overflow-x: hidden;
}
/* Soft background glow that stays behind everything */
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  background: var(--bg-image);
  pointer-events: none;
}
img, svg { max-width: 100%; }
button, input, select, textarea { font: inherit; color: inherit; }
[hidden] { display: none !important; }

/* ---------- Typography ---------- */
h1, h2, h3, h4 { font-family: var(--font-display); line-height: 1.2; margin: 0; letter-spacing: -0.01em; }
h1 { font-size: clamp(1.6rem, 6vw, 2.6rem); }
h2 { font-size: clamp(1.15rem, 3.6vw, 1.45rem); }
h3 { font-size: 1.05rem; }
p { margin: 0 0 0.75rem; }
a { color: var(--cyan); }
code, kbd {
  font-family: var(--font-mono);
  font-size: 0.88em;
  padding: 0.1em 0.4em;
  border-radius: 0.35rem;
  background: var(--surface-input);
  border: 1px solid var(--border);
}
.lede { color: var(--text-muted); font-size: 1.02rem; max-width: 46rem; }
.hint { color: var(--text-faint); font-size: 0.85rem; margin: 0.35rem 0 0.9rem; }
.eyebrow {
  margin: 0 0 0.5rem;
  color: var(--cyan);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.gradient-text {
  background: var(--gradient-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

/* ---------- Accessibility helpers ---------- */
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}
.skip-link {
  position: absolute; left: 0.75rem; top: -4rem; z-index: 200;
  padding: 0.6rem 1rem; border-radius: var(--radius-md);
  background: var(--gradient-primary); color: var(--on-primary); font-weight: 700; text-decoration: none;
}
.skip-link:focus { top: 0.75rem; }
:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
.main:focus { outline: none; }

/* ---------- Icons ---------- */
.sprite { position: absolute; width: 0; height: 0; overflow: hidden; }
.icon {
  width: 1.25rem; height: 1.25rem; flex: none;
  fill: none; stroke: currentColor; stroke-width: 2;
  stroke-linecap: round; stroke-linejoin: round;
}
.icon--lg { width: 1.9rem; height: 1.9rem; color: var(--cyan); }

/* ---------- App shell ---------- */
.app-shell {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  min-height: 100vh;
  min-height: 100dvh;
}

.topbar {
  grid-column: 1 / -1;
  position: sticky; top: 0; z-index: var(--z-topbar);
  display: flex; align-items: center; gap: 0.5rem;
  min-height: var(--topbar-h);
  padding: 0.5rem max(0.75rem, env(safe-area-inset-right)) 0.5rem max(0.75rem, env(safe-area-inset-left));
  background: var(--surface-glass-strong);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  backdrop-filter: blur(16px) saturate(140%);
  border-bottom: 1px solid var(--border);
}

.brand {
  display: inline-flex; align-items: center; gap: 0.55rem;
  text-decoration: none; color: var(--text);
  font-family: var(--font-display); font-weight: 700; letter-spacing: 0.06em;
}
.brand__mark {
  display: grid; place-items: center;
  width: 2.2rem; height: 2.2rem; border-radius: 0.7rem;
  background: var(--gradient-primary); color: var(--on-primary);
  font-size: 1.25rem; box-shadow: var(--glow-violet);
}
.brand__text { display: none; font-size: 1.05rem; }

/* ---------- Search (in top bar) ---------- */
.search { position: relative; flex: 1 1 auto; min-width: 0; }
.search__icon {
  position: absolute; left: 0.8rem; top: 50%; transform: translateY(-50%);
  color: var(--text-faint); pointer-events: none;
}
.search__input { padding-left: 2.5rem; }
.search__results {
  position: absolute; left: 0; right: 0; top: calc(100% + 0.4rem); z-index: var(--z-search);
  margin: 0; padding: 0.35rem; list-style: none;
  max-height: min(60vh, 22rem); overflow-y: auto;
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong); border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}
.search__results li { margin: 0; }
.search__results a, .search__results [role="option"] {
  display: flex; flex-direction: column; gap: 0.1rem;
  padding: 0.6rem 0.75rem; border-radius: var(--radius-sm);
  color: var(--text); text-decoration: none; cursor: pointer;
}
.search__results [aria-selected="true"], .search__results a:hover { background: var(--key-op-bg); }
.search__results small { color: var(--text-faint); }

/* ---------- Sidebar (drawer on small screens) ---------- */
.sidebar {
  position: fixed; top: 0; bottom: 0; left: 0; z-index: var(--z-drawer);
  width: min(86vw, 19rem);
  padding: 1rem max(1rem, env(safe-area-inset-left)) 1.5rem 1rem;
  overflow-y: auto; overscroll-behavior: contain;
  display: flex; flex-direction: column; gap: 1.25rem;
  background: var(--bg-elevated);
  border-right: 1px solid var(--border-strong);
  transform: translateX(-104%);
  visibility: hidden;
}
.sidebar.is-open { transform: none; visibility: visible; }
.sidebar__head { display: flex; align-items: center; justify-content: space-between; }
.sidebar__title { font-family: var(--font-display); font-weight: 700; }
.sidebar__foot { margin-top: auto; color: var(--text-faint); font-size: 0.8rem; }
.scrim {
  position: fixed; inset: 0; z-index: calc(var(--z-drawer) - 1);
  background: rgba(2, 4, 16, 0.62);
  -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px);
}

.nav-label {
  margin: 0 0 0.35rem 0.5rem;
  color: var(--text-faint); font-size: 0.72rem; font-weight: 700;
  letter-spacing: 0.12em; text-transform: uppercase;
}
.nav-item {
  display: flex; align-items: center; gap: 0.75rem;
  min-height: 2.75rem; padding: 0.55rem 0.8rem; margin-bottom: 0.15rem;
  border-radius: var(--radius-md);
  color: var(--text-muted); text-decoration: none; font-weight: 600;
}
.nav-item:hover { background: var(--key-num-bg); color: var(--text); }
.nav-item[aria-current="page"] {
  color: var(--text);
  background: linear-gradient(90deg, var(--key-op-bg), transparent);
  box-shadow: inset 3px 0 0 var(--cyan);
}
.nav-item--sub { padding-left: 1.4rem; font-size: 0.95rem; }
.nav-item--sub .icon { color: var(--pillar, var(--cyan)); }

/* ---------- Main content ---------- */
.main {
  min-width: 0;
  width: 100%;
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 1.25rem max(1rem, env(safe-area-inset-left)) calc(var(--bottom-nav-h) + 2rem + env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-right));
}
.view { display: block; }
.view-header { margin-bottom: 1.25rem; }
.view-title { margin-bottom: 0.4rem; }
.section { margin-top: 1.75rem; }
.section__title { display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.9rem; }
.section__title .icon { color: var(--cyan); }
.app-footer {
  margin-top: 2.5rem; padding-top: 1rem;
  border-top: 1px solid var(--border);
  color: var(--text-faint); font-size: 0.82rem;
}

/* ---------- Bottom navigation (phones) ---------- */
.bottom-nav {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: var(--z-topbar);
  display: grid; grid-template-columns: repeat(6, minmax(0, 1fr));
  height: calc(var(--bottom-nav-h) + env(safe-area-inset-bottom));
  padding: 0.25rem max(0.25rem, env(safe-area-inset-right)) env(safe-area-inset-bottom) max(0.25rem, env(safe-area-inset-left));
  background: var(--surface-glass-strong);
  -webkit-backdrop-filter: blur(16px) saturate(140%); backdrop-filter: blur(16px) saturate(140%);
  border-top: 1px solid var(--border);
}
.bottom-nav__item {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.15rem;
  min-width: 0; border: 0; border-radius: var(--radius-md);
  background: transparent; color: var(--text-muted);
  font-size: 0.68rem; font-weight: 600; text-decoration: none; cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.bottom-nav__item[aria-current="page"] { color: var(--cyan); }
.bottom-nav__item[aria-current="page"] .icon { filter: drop-shadow(0 0 6px var(--cyan)); }

/* ---------- Layout helpers ---------- */
.stack { display: grid; gap: 1rem; align-content: start; min-width: 0; }
.cluster { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; margin: 0.75rem 0 0; }
.grid { display: grid; gap: 1rem; grid-template-columns: minmax(0, 1fr); }
.grid--auto { grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); }
.calc-layout, .solver-layout, .graph-layout { display: grid; gap: 1rem; grid-template-columns: minmax(0, 1fr); }
