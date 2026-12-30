import React, { useState } from "react";
import { Send, Check } from "lucide-react";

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
    --md-sys-color-outline-variant: rgba(199, 197, 208, 0.14);
    --md-elevation-card: 0 12px 36px -8px rgba(0, 0, 0, 0.45);
  }

  .fb-root {
    min-height: 100vh;
    background: var(--md-sys-color-bg);
    font-family: 'Google Sans Flex', 'Plus Jakarta Sans', -apple-system, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 96px 20px 116px;
    color: var(--md-sys-color-on-surface);
  }

  .fb-card {
    background: var(--md-sys-color-surface);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 32px;
    width: 100%;
    max-width: 420px;
    padding: 32px 26px 26px;
    box-shadow: var(--md-elevation-card);
  }

  .fb-header {
    margin-bottom: 24px;
    padding: 0 4px;
  }

  .fb-badge {
    display: inline-block;
    font-size: 12px;
    font-weight: 600;
    color: var(--md-sys-color-on-secondary-container);
    background: var(--md-sys-color-secondary-container);
    padding: 5px 12px;
    border-radius: 9999px;
    margin: 0 0 12px;
  }

  .fb-title {
    font-size: 26px;
    font-weight: 600;
    letter-spacing: -0.03em;
    color: var(--md-sys-color-on-surface);
    margin: 0 0 4px;
  }

  .fb-sub {
    font-size: 13.5px;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0;
  }

  .fb-label {
    display: block;
    font-size: 12.5px;
    font-weight: 600;
    letter-spacing: 0.01em;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0 0 8px 6px;
  }

  .fb-input,
  .fb-textarea {
    width: 100%;
    font-family: inherit;
    font-size: 14.5px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface);
    background: var(--md-sys-color-surface-container);
    border: 1.5px solid transparent;
    outline: none;
    transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
    margin-bottom: 18px;
    box-sizing: border-box;
  }

  .fb-input {
    border-radius: 9999px;
    padding: 13px 18px;
  }

  .fb-textarea {
    border-radius: 22px;
    padding: 14px 18px;
    min-height: 132px;
    resize: vertical;
    line-height: 1.45;
  }

  .fb-input::placeholder,
  .fb-textarea::placeholder {
    color: var(--md-sys-color-on-surface-variant);
    opacity: 0.65;
  }

  .fb-input:focus,
  .fb-textarea:focus {
    background: var(--md-sys-color-surface);
    border-color: var(--md-sys-color-primary);
    box-shadow: 0 0 0 3px rgba(73, 93, 146, 0.14);
  }

  .fb-submit {
    width: 100%;
    padding: 14px 20px;
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
    border: none;
    border-radius: 9999px;
    font-family: inherit;
    font-size: 14.5px;
    font-weight: 600;
    letter-spacing: 0.01em;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
                filter 0.2s ease,
                opacity 0.2s ease;
  }

  .fb-submit:hover:not(:disabled) {
    filter: brightness(1.06);
  }

  .fb-submit:active:not(:disabled) {
    transform: scale(0.97);
  }

  .fb-submit:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  /* ── Confirmation State ── */
  .fb-sent {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 32px 12px;
  }

  .fb-sent-pill {
    width: 64px;
    height: 64px;
    border-radius: 9999px;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 18px;
  }

  .fb-sent-text {
    font-size: 19px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: var(--md-sys-color-on-surface);
    margin: 0 0 6px;
  }

  .fb-sent-sub {
    font-size: 13.5px;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0;
  }

  @media (max-width: 640px) {
    .fb-root {
      padding: 84px 14px 116px;
    }
    .fb-card {
      padding: 28px 20px 22px;
    }
  }
`;

export default function Feedback() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;
    const data = new FormData(form);
    try {
      await fetch("https://formsubmit.co/shabeebkaruvath@gmail.com", {
        method: "POST",
        body: data,
      });
      setSent(true);
    } catch {
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{s}</style>
      <div className="fb-root">
        <div className="fb-card">
          {sent ? (
            <div className="fb-sent">
              <div className="fb-sent-pill">
                <Check size={28} strokeWidth={2.5} />
              </div>
              <p className="fb-sent-text">Thanks for your feedback</p>
              <p className="fb-sent-sub">We'll read it carefully.</p>
            </div>
          ) : (
            <>
              <div className="fb-header">
                <span className="fb-badge">ShopNest Support</span>
                <h1 className="fb-title">Feedback</h1>
                <p className="fb-sub">Share what's on your mind.</p>
              </div>
              <form onSubmit={handleSubmit}>
                <label className="fb-label">Subject</label>
                <input
                  name="subject"
                  type="text"
                  className="fb-input"
                  placeholder="What's this about?"
                />
                <label className="fb-label">Message</label>
                <textarea
                  name="message"
                  className="fb-textarea"
                  placeholder="Tell us anything…"
                  required
                />
                <button type="submit" className="fb-submit" disabled={loading}>
                  {loading ? (
                    "Sending…"
                  ) : (
                    <>
                      <span>Send feedback</span>
                      <Send size={16} strokeWidth={2.2} />
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}