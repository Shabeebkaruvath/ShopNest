import React, { useState, useEffect } from "react";
import { ShoppingCart, LogOut, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebase/firebase";

const s = `
  @import url('https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

  :root {
    --md-sys-color-bg: #F6F5F9;
    --md-sys-color-surface: rgba(255, 255, 255, 0.92);
    --md-sys-color-surface-container: #EFEFF6;
    --md-sys-color-on-surface: #1B1B1F;
    --md-sys-color-on-surface-variant: #46464F;
    --md-sys-color-primary: #495D92;
    --md-sys-color-on-primary: #FFFFFF;
    --md-sys-color-secondary-container: #E0E0F9;
    --md-sys-color-on-secondary-container: #171A2E;
    --md-sys-color-error-container: #FFDAD6;
    --md-sys-color-on-error-container: #410002;
    --md-sys-color-outline-variant: rgba(70, 70, 79, 0.12);
    --md-elevation-card: 0 8px 32px -6px rgba(27, 27, 31, 0.08),
                         0 2px 8px -2px rgba(27, 27, 31, 0.04);
  }

  [data-theme="dark"] {
    --md-sys-color-bg: #121216;
    --md-sys-color-surface: rgba(27, 27, 33, 0.9);
    --md-sys-color-surface-container: #24242C;
    --md-sys-color-on-surface: #E4E1E9;
    --md-sys-color-on-surface-variant: #C7C5D0;
    --md-sys-color-primary: #B4C5FF;
    --md-sys-color-on-primary: #142B5E;
    --md-sys-color-secondary-container: #3F445C;
    --md-sys-color-on-secondary-container: #E0E0F9;
    --md-sys-color-error-container: #93000A;
    --md-sys-color-on-error-container: #FFDAD6;
    --md-sys-color-outline-variant: rgba(199, 197, 208, 0.14);
    --md-elevation-card: 0 12px 36px -8px rgba(0, 0, 0, 0.45);
  }

  .prof-root {
    min-height: 100vh;
    background: var(--md-sys-color-bg);
    font-family: 'Google Sans Flex', 'Plus Jakarta Sans', -apple-system, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 96px 20px 116px;
    color: var(--md-sys-color-on-surface);
  }

  .prof-card {
    background: var(--md-sys-color-surface);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 32px;
    width: 100%;
    max-width: 400px;
    overflow: hidden;
    box-shadow: var(--md-elevation-card);
    padding: 28px 20px 20px;
  }

  .prof-top {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 8px 12px 24px;
  }

  .prof-avatar {
    width: 72px;
    height: 72px;
    border-radius: 9999px;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    font-weight: 700;
    margin-bottom: 16px;
    letter-spacing: -0.02em;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
  }

  .prof-name {
    font-size: 22px;
    font-weight: 600;
    color: var(--md-sys-color-on-surface);
    letter-spacing: -0.025em;
    margin: 0 0 4px;
  }

  .prof-email {
    font-size: 13.5px;
    color: var(--md-sys-color-on-surface-variant);
    font-weight: 400;
    margin: 0;
  }

  /* ── Tonal Metadata Container ── */
  .prof-meta {
    background: var(--md-sys-color-surface-container);
    border-radius: 22px;
    padding: 4px 18px;
    margin-bottom: 16px;
  }

  .prof-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 13px 0;
    border-bottom: 1px solid var(--md-sys-color-outline-variant);
    font-size: 14px;
  }

  .prof-row:last-child {
    border-bottom: none;
  }

  .prof-row-label {
    color: var(--md-sys-color-on-surface-variant);
    font-weight: 500;
  }

  .prof-row-val {
    color: var(--md-sys-color-on-surface);
    font-weight: 600;
  }

  .prof-tier-pill {
    font-size: 12px;
    font-weight: 600;
    color: var(--md-sys-color-on-secondary-container);
    background: var(--md-sys-color-secondary-container);
    padding: 4px 12px;
    border-radius: 9999px;
  }

  /* ── Pill Action Buttons ── */
  .prof-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .prof-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    border-radius: 9999px;
    font-family: inherit;
    font-size: 14.5px;
    font-weight: 600;
    text-decoration: none;
    border: 1px solid var(--md-sys-color-outline-variant);
    cursor: pointer;
    background: var(--md-sys-color-surface);
    width: 100%;
    color: var(--md-sys-color-on-surface);
    transition: background-color 0.22s cubic-bezier(0.2, 0, 0, 1),
                transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
                border-color 0.2s ease;
  }

  .prof-btn:hover {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    border-color: transparent;
  }

  .prof-btn:active {
    transform: scale(0.97);
  }

  .prof-btn.logout {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
    border-color: transparent;
  }

  .prof-btn.logout:hover {
    filter: brightness(0.96);
  }

  .prof-btn-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  @media (max-width: 640px) {
    .prof-root {
      padding: 84px 14px 116px;
    }
  }
`;

const initials = (email) => (email ? email.slice(0, 2).toUpperCase() : "??");

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      if (u) setUser(u);
      else navigate("/login");
    });
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth).catch(console.error);
    navigate("/login");
  };

  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";
  const lastLogin = user?.metadata?.lastSignInTime
    ? new Date(user.metadata.lastSignInTime).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <>
      <style>{s}</style>
      <div className="prof-root">
        <div className="prof-card">
          <div className="prof-top">
            <div className="prof-avatar">{user ? initials(user.email) : "…"}</div>
            <p className="prof-name">{displayName}</p>
            <p className="prof-email">{user?.email}</p>
          </div>

          <div className="prof-meta">
            {lastLogin && (
              <div className="prof-row">
                <span className="prof-row-label">Last login</span>
                <span className="prof-row-val">{lastLogin}</span>
              </div>
            )}
            <div className="prof-row">
              <span className="prof-row-label">Account</span>
              <span className="prof-tier-pill">Standard</span>
            </div>
          </div>

          <div className="prof-actions">
            <Link to="/cart" className="prof-btn">
              <span className="prof-btn-left">
                <ShoppingCart size={18} strokeWidth={2} />
                Cart
              </span>
              <ChevronRight size={18} strokeWidth={2} />
            </Link>

            <button className="prof-btn logout" onClick={handleLogout}>
              <span className="prof-btn-left">
                <LogOut size={18} strokeWidth={2} />
                Sign out
              </span>
              <ChevronRight size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}