import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import {
  Search,
  ShoppingCart,
  Laptop,
  Smartphone,
  Camera,
  Headphones,
  Watch,
  Tv,
  Gamepad2,
  Speaker,
  ArrowUpDown,
  Check,
  ChevronDown,
} from "lucide-react";
import { auth, db } from "../../firebase/firebase";
import { collection, addDoc, doc, deleteDoc, getDocs } from "firebase/firestore";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

const SUGGESTIONS = [
  { keyword: "Laptops", icon: Laptop },
  { keyword: "Phones", icon: Smartphone },
  { keyword: "Cameras", icon: Camera },
  { keyword: "Headphones", icon: Headphones },
  { keyword: "Smartwatch", icon: Watch },
  { keyword: "Television", icon: Tv },
  { keyword: "Gaming", icon: Gamepad2 },
  { keyword: "Speakers", icon: Speaker },
];

const SORT_OPTIONS = [
  { value: "default", label: "Relevance" },
  { value: "lowToHigh", label: "Price: Low to High" },
  { value: "highToLow", label: "Price: High to Low" },
];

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
    --md-elevation-card: 0 8px 28px -6px rgba(27, 27, 31, 0.07),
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
    --md-sys-color-outline-variant: rgba(199, 197, 208, 0.14);
    --md-elevation-card: 0 12px 34px -8px rgba(0, 0, 0, 0.42);
  }

  .sn-root {
    min-height: 100vh;
    background: var(--md-sys-color-bg);
    font-family: 'Google Sans Flex', 'Plus Jakarta Sans', -apple-system, sans-serif;
    color: var(--md-sys-color-on-surface);
    padding: 0 20px 116px;
  }

  /* ── Hero & Search Section ── */
  .sn-hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: padding 0.35s cubic-bezier(0.2, 0, 0, 1);
  }

  .sn-hero.expanded {
    min-height: calc(100vh - 116px);
    padding: 96px 0 32px;
  }

  .sn-hero.compact {
    padding: 96px 0 24px;
  }

  .sn-hero-inner {
    width: 100%;
    max-width: 680px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .sn-eyebrow {
    font-size: 12.5px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: var(--md-sys-color-on-secondary-container);
    background: var(--md-sys-color-secondary-container);
    padding: 6px 14px;
    border-radius: 9999px;
    margin: 0 0 18px;
  }

  .sn-headline {
    font-size: clamp(32px, 6vw, 52px);
    font-weight: 700;
    line-height: 1.08;
    letter-spacing: -0.035em;
    color: var(--md-sys-color-on-surface);
    margin: 0 0 28px;
  }

  /* ── Floating Pill Search Bar ── */
  .sn-search-wrap {
    position: relative;
    width: 100%;
    max-width: 560px;
    display: flex;
    align-items: center;
    background: var(--md-sys-color-surface);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 9999px;
    padding: 6px 6px 6px 22px;
    box-shadow: var(--md-elevation-card);
    transition: box-shadow 0.25s ease, border-color 0.25s ease;
  }

  .sn-search-wrap:focus-within {
    border-color: var(--md-sys-color-primary);
    box-shadow: 0 0 0 3px rgba(73, 93, 146, 0.14), var(--md-elevation-card);
  }

  .sn-search-input {
    flex: 1;
    border: none;
    outline: none;
    background: transparent;
    font-family: inherit;
    font-size: 15.5px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface);
    padding: 10px 0;
  }

  .sn-search-input::placeholder {
    color: var(--md-sys-color-on-surface-variant);
    opacity: 0.7;
  }

  .sn-search-btn {
    width: 44px;
    height: 44px;
    border-radius: 9999px;
    border: none;
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.2s ease;
  }

  .sn-search-btn:hover {
    filter: brightness(1.06);
  }

  .sn-search-btn:active {
    transform: scale(0.92);
  }

  /* ── Suggestion Chips ── */
  .sn-chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    margin-top: 22px;
    max-width: 600px;
  }

  .sn-chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 9px 16px;
    border-radius: 9999px;
    border: 1px solid var(--md-sys-color-outline-variant);
    background: var(--md-sys-color-surface);
    color: var(--md-sys-color-on-surface-variant);
    font-family: inherit;
    font-size: 13.5px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.2s ease,
                color 0.2s ease,
                border-color 0.2s ease,
                transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .sn-chip:hover {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    border-color: transparent;
  }

  .sn-chip:active {
    transform: scale(0.94);
  }

  /* ── Content & Results ── */
  .sn-content {
    max-width: 1040px;
    margin: 0 auto;
  }

  .sn-content.without-results {
    display: none;
  }

  .sn-loader {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 64px 0;
    gap: 14px;
  }

  .sn-loader-dots {
    display: flex;
    gap: 8px;
  }

  .sn-loader-dot {
    width: 10px;
    height: 10px;
    border-radius: 9999px;
    background: var(--md-sys-color-primary);
    animation: m3-bounce 1.2s infinite ease-in-out both;
  }

  .sn-loader-dot:nth-child(1) { animation-delay: -0.24s; }
  .sn-loader-dot:nth-child(2) { animation-delay: -0.12s; }

  @keyframes m3-bounce {
    0%, 80%, 100% { transform: scale(0.5); opacity: 0.4; }
    40% { transform: scale(1); opacity: 1; }
  }

  .sn-loader-text {
    font-size: 14px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0;
  }

  /* ── Results Toolbar & M3 Sort Menu ── */
  .sn-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 18px;
    padding: 0 4px;
  }

  .sn-result-count {
    font-size: 13.5px;
    font-weight: 600;
    color: var(--md-sys-color-on-surface-variant);
    background: var(--md-sys-color-surface-container);
    padding: 7px 14px;
    border-radius: 9999px;
  }

  .sn-sort-wrap {
    position: relative;
    display: inline-flex;
  }

  .sn-sort-chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 16px;
    border-radius: 9999px;
    font-family: inherit;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid var(--md-sys-color-outline-variant);
    background: var(--md-sys-color-surface);
    color: var(--md-sys-color-on-surface);
    transition: background-color 0.2s ease,
                color 0.2s ease,
                border-color 0.2s ease,
                transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .sn-sort-chip.active,
  .sn-sort-chip:hover {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    border-color: transparent;
  }

  .sn-sort-chip:active {
    transform: scale(0.95);
  }

  .sn-sort-chevron {
    transition: transform 0.24s cubic-bezier(0.2, 0, 0, 1);
  }

  .sn-sort-chevron.open {
    transform: rotate(180deg);
  }

  .sn-sort-menu {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    z-index: 40;
    min-width: 210px;
    padding: 6px;
    border-radius: 24px;
    background: var(--md-sys-color-surface);
    backdrop-filter: blur(24px) saturate(1.8);
    -webkit-backdrop-filter: blur(24px) saturate(1.8);
    border: 1px solid var(--md-sys-color-outline-variant);
    box-shadow: 0 12px 32px -6px rgba(27, 27, 31, 0.14),
                0 4px 12px -2px rgba(27, 27, 31, 0.06);
    display: flex;
    flex-direction: column;
    gap: 4px;
    animation: m3-sort-pop 0.22s cubic-bezier(0.2, 0, 0, 1);
  }

  .sn-sort-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    padding: 11px 14px;
    border: none;
    border-radius: 9999px;
    background: transparent;
    color: var(--md-sys-color-on-surface-variant);
    font-family: inherit;
    font-size: 13.5px;
    font-weight: 500;
    text-align: left;
    cursor: pointer;
    transition: background-color 0.18s ease, color 0.18s ease;
  }

  .sn-sort-item:hover {
    background: rgba(128, 128, 144, 0.08);
    color: var(--md-sys-color-on-surface);
  }

  .sn-sort-item.selected {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    font-weight: 600;
  }

  @keyframes m3-sort-pop {
    from {
      opacity: 0;
      transform: translateY(-6px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  /* ── Product Grid & Cards ── */
  .sn-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
  }

  .sn-card {
    background: var(--md-sys-color-surface);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 26px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: var(--md-elevation-card);
    transition: transform 0.24s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.24s ease;
  }

  .sn-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 14px 32px -10px rgba(27, 27, 31, 0.12);
  }

  .sn-card-img-wrap {
    height: 170px;
    background: var(--md-sys-color-surface-container);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .sn-card-img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  .sn-card-body {
    padding: 14px 16px 16px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .sn-card-name {
    font-size: 14.5px;
    font-weight: 600;
    color: var(--md-sys-color-on-surface);
    line-height: 1.35;
    margin: 0 0 4px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .sn-card-source {
    font-size: 12px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0 0 14px;
  }

  .sn-card-footer {
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .sn-card-price {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--md-sys-color-primary);
  }

  .sn-card-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .sn-btn-view {
    padding: 8px 14px;
    border-radius: 9999px;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    font-size: 12.5px;
    font-weight: 600;
    text-decoration: none;
    transition: filter 0.2s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .sn-btn-view:hover {
    filter: brightness(0.95);
  }

  .sn-btn-view:active {
    transform: scale(0.94);
  }

  .sn-btn-cart {
    width: 34px;
    height: 34px;
    border-radius: 9999px;
    border: 1px solid var(--md-sys-color-outline-variant);
    background: var(--md-sys-color-surface);
    color: var(--md-sys-color-on-surface-variant);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .sn-btn-cart:hover {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    border-color: transparent;
  }

  .sn-btn-cart.in-cart {
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
    border-color: transparent;
  }

  .sn-btn-cart:active {
    transform: scale(0.9);
  }

  .sn-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 64px 20px;
    gap: 10px;
    background: var(--md-sys-color-surface);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 28px;
    box-shadow: var(--md-elevation-card);
  }

  .sn-empty-icon {
    font-size: 40px;
    opacity: 0.25;
  }

  .sn-empty-text {
    font-size: 14.5px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0;
  }

  @media (max-width: 640px) {
    .sn-root {
      padding: 0 14px 116px;
    }
    .sn-hero.expanded,
    .sn-hero.compact {
      padding-top: 84px;
    }
    .sn-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
    .sn-card-img-wrap {
      height: 135px;
      padding: 12px;
    }
    .sn-card-body {
      padding: 12px;
    }
  }
`;

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const [sortOrder, setSortOrder] = useState("default");
  const [sortOpen, setSortOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const inputRef = useRef(null);
  const sortRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchCartItems = useCallback(async () => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      const snap = await getDocs(collection(db, "users", user.uid, "cart"));
      setCartItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((i) => i.title));
    } catch (e) {
      console.error("Cart fetch error:", e);
    }
  }, []);

  useEffect(() => {
    fetchCartItems();
  }, [fetchCartItems]);

  const fetchProducts = async (q) => {
    if (!q) return;
    setLoading(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/products/?q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error("Bad response");
      const data = await res.json();
      const list = Array.isArray(data) ? data : data.results || [];
      setProducts(list);
      setShowProducts(true);
    } catch (e) {
      console.error("Fetch error:", e);
      setProducts([]);
      setShowProducts(true);
    } finally {
      setLoading(false);
    }
  };

  const parsePrice = (price) => {
    if (typeof price === "number") return price;
    if (!price) return Infinity;
    const cleaned = String(price).replace(/[^0-9.]/g, "");
    const num = parseFloat(cleaned);
    return Number.isNaN(num) ? Infinity : num;
  };

  const sortedProducts = useMemo(() => {
    if (sortOrder === "default") return products;
    return [...products].sort((a, b) => {
      const pa = parsePrice(a.price);
      const pb = parsePrice(b.price);
      return sortOrder === "lowToHigh" ? pa - pb : pb - pa;
    });
  }, [products, sortOrder]);

  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.value === sortOrder)?.label || "Relevance";

  const toggleCart = async (product) => {
    const user = auth.currentUser;
    if (!user) return;
    const inCartItem = cartItems.find((i) => i.title === product.name);
    if (inCartItem) {
      setCartItems((prev) => prev.filter((i) => i.title !== product.name));
      try {
        await deleteDoc(doc(db, "users", user.uid, "cart", inCartItem.id));
      } catch (e) {
        fetchCartItems();
      }
    } else {
      const newItem = {
        productId: product.id || product.name,
        imgUrl: product.image,
        title: product.name,
        price: product.price,
        buyUrl: product.buy_url,
      };
      setCartItems((prev) => [...prev, newItem]);
      try {
        const ref = await addDoc(collection(db, "users", user.uid, "cart"), newItem);
        setCartItems((prev) =>
          prev.map((i) => (i.title === product.name ? { ...i, id: ref.id } : i))
        );
      } catch (e) {
        fetchCartItems();
      }
    }
  };

  const compact = showProducts || loading;

  return (
    <>
      <style>{s}</style>
      <div className="sn-root">
        <div className={`sn-hero ${compact ? "compact" : "expanded"}`}>
          <div className="sn-hero-inner">
            {!compact && <p className="sn-eyebrow">ShopNest — Find anything</p>}
            {!compact && (
              <h1 className="sn-headline">
                What are you
                <br />
                looking for?
              </h1>
            )}
            <div className="sn-search-wrap">
              <input
                ref={inputRef}
                type="text"
                className="sn-search-input"
                placeholder="Search products…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (!e.target.value) setShowProducts(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && fetchProducts(query.trim())}
              />
              <button
                className="sn-search-btn"
                onClick={() => fetchProducts(query.trim())}
                aria-label="Search"
              >
                <Search size={18} strokeWidth={2.3} />
              </button>
            </div>
            {!compact && (
              <div className="sn-chips">
                {SUGGESTIONS.map(({ keyword, icon: Icon }) => (
                  <button
                    key={keyword}
                    className="sn-chip"
                    onClick={() => {
                      setQuery(keyword);
                      fetchProducts(keyword);
                    }}
                  >
                    <Icon size={15} strokeWidth={1.9} />
                    {keyword}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={`sn-content ${compact ? "with-results" : "without-results"}`}>
          {loading && (
            <div className="sn-loader">
              <div className="sn-loader-dots">
                <div className="sn-loader-dot" />
                <div className="sn-loader-dot" />
                <div className="sn-loader-dot" />
              </div>
              <p className="sn-loader-text">Searching across the web…</p>
            </div>
          )}

          {showProducts && !loading && (
            <>
              <div className="sn-toolbar">
                <span className="sn-result-count">
                  {sortedProducts.length} results for "{query}"
                </span>

                <div className="sn-sort-wrap" ref={sortRef}>
                  <button
                    type="button"
                    className={`sn-sort-chip ${sortOrder !== "default" ? "active" : ""}`}
                    onClick={() => setSortOpen((o) => !o)}
                    aria-expanded={sortOpen}
                    aria-haspopup="listbox"
                  >
                    <ArrowUpDown size={14} strokeWidth={2.2} />
                    <span>{activeSortLabel}</span>
                    <ChevronDown
                      size={15}
                      strokeWidth={2.2}
                      className={`sn-sort-chevron ${sortOpen ? "open" : ""}`}
                    />
                  </button>

                  {sortOpen && (
                    <div className="sn-sort-menu" role="listbox">
                      {SORT_OPTIONS.map((option) => {
                        const selected = sortOrder === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            className={`sn-sort-item ${selected ? "selected" : ""}`}
                            onClick={() => {
                              setSortOrder(option.value);
                              setSortOpen(false);
                            }}
                          >
                            <span>{option.label}</span>
                            {selected && <Check size={15} strokeWidth={2.5} />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {sortedProducts.length === 0 ? (
                <div className="sn-empty">
                  <div className="sn-empty-icon">∅</div>
                  <p className="sn-empty-text">No products found. Try a different search.</p>
                </div>
              ) : (
                <div className="sn-grid">
                  {sortedProducts.map((product, i) => {
                    const inCart = cartItems.some((c) => c.title === product.name);
                    return (
                      <div className="sn-card" key={product.id || `${product.name}-${i}`}>
                        <div className="sn-card-img-wrap">
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="sn-card-img"
                              loading="lazy"
                            />
                          ) : (
                            <span style={{ fontSize: 32, opacity: 0.2 }}>📦</span>
                          )}
                        </div>
                        <div className="sn-card-body">
                          <p className="sn-card-name">{product.name}</p>
                          <p className="sn-card-source">{product.source}</p>
                          <div className="sn-card-footer">
                            <span className="sn-card-price">{product.price}</span>
                            <div className="sn-card-actions">
                              <a
                                href={product.buy_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sn-btn-view"
                              >
                                View
                              </a>
                              <button
                                className={`sn-btn-cart ${inCart ? "in-cart" : ""}`}
                                onClick={() => toggleCart(product)}
                                aria-label={inCart ? "Remove from cart" : "Add to cart"}
                              >
                                <ShoppingCart size={15} strokeWidth={2} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}