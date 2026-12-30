import React from "react";
import { Home, User, MessageCircle, ShoppingCart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const NAV = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/cart", icon: ShoppingCart, label: "Cart" },
  { to: "/feedback", icon: MessageCircle, label: "Feedback" },
  { to: "/profile", icon: User, label: "Profile" },
];

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

  :root {
    /* Material 3 Expressive Light Tokens (Pixel Neutral-Tonal) */
    --md-sys-color-surface: rgba(250, 249, 253, 0.78);
    --md-sys-color-surface-container: rgba(242, 241, 247, 0.85);
    --md-sys-color-on-surface: #1B1B1F;
    --md-sys-color-on-surface-variant: #46464F;
    --md-sys-color-secondary-container: #E0E0F9;
    --md-sys-color-on-secondary-container: #171A2E;
    --md-sys-color-primary: #495D92;
    --md-sys-color-outline-variant: rgba(70, 70, 79, 0.14);
    --md-elevation-floating: 0 8px 32px -4px rgba(27, 27, 31, 0.08),
                             0 2px 8px -2px rgba(27, 27, 31, 0.05),
                             inset 0 1px 0 rgba(255, 255, 255, 0.75);
  }

  [data-theme="dark"] {
  --md-sys-color-surface: rgba(27, 27, 33, 0.76);
  --md-sys-color-surface-container: rgba(34, 34, 42, 0.82);
  --md-sys-color-on-surface: #E4E1E9;
  --md-sys-color-on-surface-variant: #C7C5D0;
  --md-sys-color-secondary-container: #3F445C;
  --md-sys-color-on-secondary-container: #E0E0F9;
  --md-sys-color-primary: #B4C5FF;
  --md-sys-color-outline-variant: rgba(199, 197, 208, 0.14);
}

  /* ── Desktop & Tablet Top Floating Pill Bar ── */
  .sn-nav-wrapper {
    position: fixed;
    top: 16px;
    left: 0;
    right: 0;
    z-index: 50;
    display: flex;
    justify-content: center;
    padding: 0 20px;
    pointer-events: none;
    font-family: 'Google Sans Flex', 'Plus Jakarta Sans', -apple-system, sans-serif;
  }

  .sn-nav-pill {
    pointer-events: auto;
    width: 100%;
    max-width: 960px;
    height: 60px;
    padding: 0 8px 0 22px;
    border-radius: 9999px;
    background: var(--md-sys-color-surface);
    backdrop-filter: blur(28px) saturate(1.9);
    -webkit-backdrop-filter: blur(28px) saturate(1.9);
    border: 1px solid var(--md-sys-color-outline-variant);
    box-shadow: var(--md-elevation-floating);
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: transform 0.3s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.3s ease;
  }

  .sn-logo {
    display: flex;
    align-items: center;
    gap: 2px;
    text-decoration: none;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.025em;
    color: var(--md-sys-color-on-surface);
    transition: opacity 0.2s ease;
  }

  .sn-logo:hover {
    opacity: 0.85;
  }

  .sn-logo-accent {
    color: var(--md-sys-color-primary);
    font-weight: 500;
  }

  .sn-links {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px;
    border-radius: 9999px;
    background: rgba(128, 128, 144, 0.06);
  }

  .sn-link {
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 18px;
    border-radius: 9999px;
    font-size: 14px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface-variant);
    text-decoration: none;
    letter-spacing: 0.01em;
    transition: color 0.22s cubic-bezier(0.2, 0, 0, 1),
                background-color 0.28s cubic-bezier(0.2, 0, 0, 1),
                transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .sn-link:hover {
    color: var(--md-sys-color-on-surface);
    background: rgba(128, 128, 144, 0.1);
  }

  .sn-link:active {
    transform: scale(0.95);
  }

  .sn-link.active {
    color: var(--md-sys-color-on-secondary-container);
    background: var(--md-sys-color-secondary-container);
    font-weight: 600;
  }

  .sn-link svg {
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .sn-link.active svg {
    transform: scale(1.08);
  }

  /* ── Mobile Floating Pill Navigation Dock (Android 17 M3 Expressive) ── */
  .sn-mobile-wrapper {
    position: fixed;
    bottom: max(16px, env(safe-area-inset-bottom));
    left: 0;
    right: 0;
    z-index: 50;
    display: flex;
    justify-content: center;
    padding: 0 16px;
    pointer-events: none;
    font-family: 'Google Sans Flex', 'Plus Jakarta Sans', -apple-system, sans-serif;
  }

  .sn-mobile-pill {
    pointer-events: auto;
    width: 100%;
    max-width: 390px;
    height: 70px;
    padding: 0 10px;
    border-radius: 9999px;
    background: var(--md-sys-color-surface-container);
    backdrop-filter: blur(28px) saturate(2);
    -webkit-backdrop-filter: blur(28px) saturate(2);
    border: 1px solid var(--md-sys-color-outline-variant);
    box-shadow: var(--md-elevation-floating);
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    align-items: center;
  }

  .sn-mobile-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    text-decoration: none;
    color: var(--md-sys-color-on-surface-variant);
    -webkit-tap-highlight-color: transparent;
    transition: color 0.2s ease;
  }

  .sn-mobile-icon-pill {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 54px;
    height: 30px;
    border-radius: 9999px;
    background: transparent;
    transition: background-color 0.28s cubic-bezier(0.2, 0, 0, 1),
                transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
                width 0.28s cubic-bezier(0.2, 0, 0, 1);
  }

  .sn-mobile-link:active .sn-mobile-icon-pill {
    transform: scale(0.9);
  }

  .sn-mobile-link.active .sn-mobile-icon-pill {
    width: 60px;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  .sn-mobile-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.015em;
    line-height: 1;
    transition: color 0.2s ease, font-weight 0.2s ease;
  }

  .sn-mobile-link.active {
    color: var(--md-sys-color-on-surface);
  }

  .sn-mobile-link.active .sn-mobile-label {
    font-weight: 600;
  }

  /* ── Responsive Visibility ── */
  @media (max-width: 640px) {
    .sn-nav-wrapper {
      top: 12px;
      padding: 0 14px;
    }
    .sn-nav-pill {
      height: 52px;
      width: auto;
      padding: 0 22px;
      justify-content: center;
    }
    .sn-links {
      display: none;
    }
  }

  @media (min-width: 641px) {
    .sn-mobile-wrapper {
      display: none;
    }
  }
`;

export default function Navbar() {
  const location = useLocation();

  return (
    <>
      <style>{style}</style>

      {/* Top Floating Pill Bar (Full on Desktop, Compact Brand Pill on Mobile) */}
      <header className="sn-nav-wrapper">
        <nav className="sn-nav-pill" aria-label="Primary Navigation">
          <Link to="/" className="sn-logo">
            Shop<span className="sn-logo-accent">Nest</span>
          </Link>

          <div className="sn-links">
            {NAV.map(({ to, icon: Icon, label }) => {
              const isActive = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`sn-link ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon size={17} strokeWidth={isActive ? 2.3 : 1.8} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Bottom Floating Pill Dock (Mobile) */}
      <nav className="sn-mobile-wrapper" aria-label="Mobile Navigation">
        <div className="sn-mobile-pill">
          {NAV.map(({ to, icon: Icon, label }) => {
            const isActive = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`sn-mobile-link ${isActive ? "active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                <div className="sn-mobile-icon-pill">
                  <Icon size={20} strokeWidth={isActive ? 2.3 : 1.75} />
                </div>
                <span className="sn-mobile-label">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
