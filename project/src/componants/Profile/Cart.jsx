import React, { useEffect, useState } from "react";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { auth, db } from "../../firebase/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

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
    --md-elevation-card: 0 6px 24px -6px rgba(27, 27, 31, 0.06),
                         0 2px 6px -2px rgba(27, 27, 31, 0.04);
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
    --md-elevation-card: 0 10px 30px -8px rgba(0, 0, 0, 0.4);
  }

  .cart-root {
    min-height: 100vh;
    background: var(--md-sys-color-bg);
    font-family: 'Google Sans Flex', 'Plus Jakarta Sans', -apple-system, sans-serif;
    padding: 96px 20px 116px;
    color: var(--md-sys-color-on-surface);
  }

  .cart-inner {
    max-width: 760px;
    margin: 0 auto;
  }

  .cart-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
    padding: 0 4px;
  }

  .cart-title {
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.03em;
    color: var(--md-sys-color-on-surface);
    margin: 0;
  }

  .cart-sub-pill {
    font-size: 13px;
    font-weight: 600;
    color: var(--md-sys-color-on-secondary-container);
    background: var(--md-sys-color-secondary-container);
    padding: 6px 14px;
    border-radius: 9999px;
    margin: 0;
  }

  .cart-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .cart-item {
    display: flex;
    align-items: center;
    gap: 16px;
    background: var(--md-sys-color-surface);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 26px;
    padding: 14px;
    box-shadow: var(--md-elevation-card);
    transition: transform 0.24s cubic-bezier(0.2, 0, 0, 1),
                box-shadow 0.24s ease;
  }

  .cart-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px -8px rgba(27, 27, 31, 0.1);
  }

  .cart-item-img {
    width: 72px;
    height: 72px;
    border-radius: 18px;
    object-fit: contain;
    background: var(--md-sys-color-surface-container);
    padding: 6px;
    flex-shrink: 0;
  }

  .cart-item-img-placeholder {
    width: 72px;
    height: 72px;
    border-radius: 18px;
    background: var(--md-sys-color-surface-container);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    flex-shrink: 0;
  }

  .cart-item-info {
    flex: 1;
    min-width: 0;
  }

  .cart-item-name {
    font-size: 15px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin: 0 0 4px;
  }

  .cart-item-price {
    font-size: 16px;
    font-weight: 600;
    color: var(--md-sys-color-primary);
    letter-spacing: -0.02em;
    margin: 0;
  }

  .cart-item-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }

  .cart-btn {
    width: 40px;
    height: 40px;
    border-radius: 9999px;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    text-decoration: none;
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
                filter 0.2s ease,
                background-color 0.2s ease,
                color 0.2s ease;
  }

  .cart-btn:hover {
    filter: brightness(0.95);
    transform: scale(1.05);
  }

  .cart-btn:active {
    transform: scale(0.92);
  }

  .cart-btn.danger {
    background: rgba(128, 128, 144, 0.1);
    color: var(--md-sys-color-on-surface-variant);
  }

  .cart-btn.danger:hover {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
  }

  /* ── Summary Pill Card ── */
  .cart-footer {
    margin-top: 24px;
    padding: 18px 20px 18px 24px;
    background: var(--md-sys-color-surface);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 9999px;
    box-shadow: var(--md-elevation-card);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .cart-total-label {
    font-size: 12px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0 0 2px;
  }

  .cart-total-val {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: var(--md-sys-color-on-surface);
    margin: 0;
  }

  .cart-checkout-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 14px 24px;
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
    border: none;
    border-radius: 9999px;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.01em;
    cursor: pointer;
    font-family: inherit;
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
                filter 0.2s ease;
  }

  .cart-checkout-btn:hover {
    filter: brightness(1.06);
  }

  .cart-checkout-btn:active {
    transform: scale(0.95);
  }

  .cart-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 300px;
    gap: 12px;
    background: var(--md-sys-color-surface);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 28px;
    box-shadow: var(--md-elevation-card);
  }

  .cart-empty-icon {
    font-size: 46px;
    opacity: 0.25;
  }

  .cart-empty-text {
    font-size: 15px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0;
  }

  @media (max-width: 640px) {
    .cart-root {
      padding: 84px 14px 116px;
    }
    .cart-footer {
      border-radius: 28px;
      padding: 16px 18px;
    }
    .cart-total-val {
      font-size: 20px;
    }
    .cart-checkout-btn {
      padding: 12px 20px;
    }
  }
`;

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState("0.00");

  useEffect(() => {
    const fetchCart = async () => {
      const user = auth.currentUser;
      if (!user) return;
      const snap = await getDocs(collection(db, "users", user.uid, "cart")).catch(() => null);
      if (!snap) return;
      const items = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(i => i.title);
      setCartItems(items);
      calcTotal(items);
    };
    fetchCart();
  }, []);

  const calcTotal = (items) => {
    const sum = items.reduce((acc, item) => {
      const n = parseFloat((item.price || "0").replace(/[^0-9.-]+/g, ""));
      return acc + (isNaN(n) ? 0 : n);
    }, 0);
    setTotal(sum.toFixed(2));
  };

  const remove = async (id) => {
    const user = auth.currentUser;
    if (!user) return;
    await deleteDoc(doc(db, "users", user.uid, "cart", id)).catch(console.error);
    const updated = cartItems.filter(i => i.id !== id);
    setCartItems(updated);
    calcTotal(updated);
  };

  return (
    <>
      <style>{s}</style>
      <div className="cart-root">
        <div className="cart-inner">
          <div className="cart-header">
            <h1 className="cart-title">Your Cart</h1>
            <p className="cart-sub-pill">
              {cartItems.length} item{cartItems.length !== 1 ? "s" : ""}
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛍</div>
              <p className="cart-empty-text">Nothing here yet</p>
            </div>
          ) : (
            <>
              <div className="cart-list">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    {item.imgUrl
                      ? <img src={item.imgUrl} alt={item.title} className="cart-item-img" />
                      : <div className="cart-item-img-placeholder">📦</div>
                    }
                    <div className="cart-item-info">
                      <p className="cart-item-name">{item.title}</p>
                      <p className="cart-item-price">{item.price}</p>
                    </div>
                    <div className="cart-item-actions">
                      <a href={item.buyUrl} target="_blank" rel="noopener noreferrer" className="cart-btn" title="Buy">
                        <ShoppingBag size={17} />
                      </a>
                      <button className="cart-btn danger" onClick={() => remove(item.id)} title="Remove">
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="cart-footer">
                <div>
                  <p className="cart-total-label">Total</p>
                  <p className="cart-total-val">
                    ₹{parseFloat(total).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <button className="cart-checkout-btn">
                  Checkout <ArrowRight size={16} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}