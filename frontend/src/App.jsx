import React, { useState, useEffect, useRef, useId } from "react";
import {
  ShoppingBag,
  ShoppingCart,
  Search,
  Star,
  Heart,
  Truck,
  ShieldCheck,
  Tag,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Activity,
  RotateCcw,
  ArrowRight,
  X,
  Gift,
  Zap,
  CreditCard,
  Eye,
  SlidersHorizontal,
  Sparkles,
  LogOut,
  Layers,
} from "lucide-react";

const API_BASE = "http://127.0.0.1:8000";

// Static Tailwind class maps so Vite/Tailwind NEVER purges card backgrounds
const CARD_THEMES = {
  audio: {
    surface: "bg-gradient-to-br from-slate-200 via-stone-100 to-zinc-300",
    pill: "bg-zinc-900/85 text-white",
    accentText: "text-emerald-700",
  },
  peripherals: {
    surface: "bg-gradient-to-br from-stone-200 via-neutral-100 to-emerald-100",
    pill: "bg-zinc-900/85 text-white",
    accentText: "text-emerald-700",
  },
  wearables: {
    surface: "bg-gradient-to-br from-amber-100 via-stone-100 to-orange-100",
    pill: "bg-zinc-900/85 text-white",
    accentText: "text-amber-700",
  },
  footwear: {
    surface: "bg-gradient-to-br from-zinc-200 via-stone-100 to-sky-100",
    pill: "bg-zinc-900/85 text-white",
    accentText: "text-sky-700",
  },
  default: {
    surface: "bg-gradient-to-br from-stone-200 via-stone-100 to-zinc-200",
    pill: "bg-zinc-900/85 text-white",
    accentText: "text-zinc-700",
  },
};

function getTheme(themeKey) {
  return CARD_THEMES[themeKey] || CARD_THEMES.default;
}

// High-craft studio-shaded SVG illustrations (shown automatically until real JPGs are added)
function ProductIllustration({ type, className = "w-28 h-28" }) {
  const uid = useId().replace(/:/g, "");

  if (type === "headphones") {
    return (
      <svg viewBox="0 0 220 180" className={className} fill="none">
        <defs>
          <linearGradient id={`${uid}-band`} x1="40" y1="15" x2="180" y2="110" gradientUnits="userSpaceOnUse">
            <stop stopColor="#52525B" />
            <stop offset="0.5" stopColor="#27272A" />
            <stop offset="1" stopColor="#18181B" />
          </linearGradient>
          <linearGradient id={`${uid}-cup`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#3F3F46" />
            <stop offset="1" stopColor="#09090B" />
          </linearGradient>
          <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#E4E4E7" />
            <stop offset="0.5" stopColor="#A1A1AA" />
            <stop offset="1" stopColor="#71717A" />
          </linearGradient>
          <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
            <stop stopColor="#09090B" stopOpacity="0.28" />
            <stop offset="1" stopColor="#09090B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="110" cy="158" rx="68" ry="12" fill={`url(#${uid}-shadow)`} />
        {/* Headband */}
        <path
          d="M52 104C52 54 78 24 110 24C142 24 168 54 168 104"
          stroke={`url(#${uid}-band)`}
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M66 64C78 40 93 32 110 32C127 32 142 40 154 64"
          stroke="#71717A"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />
        {/* Metal sliders */}
        <rect x="47" y="88" width="9" height="24" rx="4" fill={`url(#${uid}-metal)`} />
        <rect x="164" y="88" width="9" height="24" rx="4" fill={`url(#${uid}-metal)`} />
        {/* Left Earcup */}
        <g transform="rotate(-12 61 118)">
          <rect x="40" y="86" width="38" height="62" rx="19" fill={`url(#${uid}-cup)`} />
          <rect x="66" y="92" width="16" height="50" rx="8" fill="#18181B" stroke="#3F3F46" strokeWidth="1.5" />
          <ellipse cx="55" cy="116" rx="11" ry="19" stroke="#52525B" strokeWidth="1.5" strokeOpacity="0.7" />
          <circle cx="52" cy="133" r="2.2" fill="#10B981" />
        </g>
        {/* Right Earcup */}
        <g transform="rotate(12 159 118)">
          <rect x="142" y="86" width="38" height="62" rx="19" fill={`url(#${uid}-cup)`} />
          <rect x="138" y="92" width="16" height="50" rx="8" fill="#18181B" stroke="#3F3F46" strokeWidth="1.5" />
          <ellipse cx="165" cy="116" rx="11" ry="19" stroke="#52525B" strokeWidth="1.5" strokeOpacity="0.7" />
        </g>
      </svg>
    );
  }

  if (type === "keyboard") {
    const keyRows = [
      { y: 60, cols: 11, w: 12, gap: 3 },
      { y: 76, cols: 11, w: 12, gap: 3 },
      { y: 92, cols: 10, w: 13.5, gap: 3 },
      { y: 108, cols: 9, w: 15, gap: 3 },
    ];
    return (
      <svg viewBox="0 0 220 180" className={className} fill="none">
        <defs>
          <linearGradient id={`${uid}-deck`} x1="20" y1="45" x2="200" y2="145" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3F3F46" />
            <stop offset="1" stopColor="#18181B" />
          </linearGradient>
          <radialGradient id={`${uid}-kshadow`} cx="50%" cy="50%" r="50%">
            <stop stopColor="#09090B" stopOpacity="0.28" />
            <stop offset="1" stopColor="#09090B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="110" cy="150" rx="90" ry="13" fill={`url(#${uid}-kshadow)`} />
        {/* CNC Aluminum Chassis */}
        <rect x="18" y="48" width="184" height="92" rx="12" fill={`url(#${uid}-deck)`} />
        <rect x="20" y="50" width="180" height="86" rx="10" stroke="#52525B" strokeWidth="1" strokeOpacity="0.6" />
        {/* Recess Well */}
        <rect x="26" y="56" width="168" height="72" rx="6" fill="#09090B" />
        {/* Keycaps */}
        {keyRows.map((row, rIdx) =>
          Array.from({ length: row.cols }).map((_, cIdx) => {
            const x = 30 + cIdx * (row.w + row.gap);
            const isEsc = rIdx === 0 && cIdx === 0;
            const isEnter = rIdx === 2 && cIdx === row.cols - 1;
            const isMod = cIdx === 0 || cIdx === row.cols - 1;
            const fill = isEsc || isEnter ? "#10B981" : isMod ? "#3F3F46" : "#F4F4F5";
            return (
              <rect
                key={`${rIdx}-${cIdx}`}
                x={x}
                y={row.y}
                width={row.w}
                height="12"
                rx="2.5"
                fill={fill}
              />
            );
          })
        )}
        {/* Bottom spacebar row */}
        <rect x="30" y="123" width="16" height="10" rx="2.5" fill="#3F3F46" transform="translate(0 -9)" />
        <rect x="49" y="123" width="14" height="10" rx="2.5" fill="#3F3F46" transform="translate(0 -9)" />
        <rect x="66" y="123" width="76" height="10" rx="2.5" fill="#E4E4E7" transform="translate(0 -9)" />
        <rect x="145" y="123" width="14" height="10" rx="2.5" fill="#3F3F46" transform="translate(0 -9)" />
        <rect x="162" y="123" width="28" height="10" rx="2.5" fill="#27272A" transform="translate(0 -9)" />
        {/* Rotary Knob */}
        <circle cx="187" cy="66" r="5" fill="#D4D4D8" />
        <circle cx="187" cy="66" r="3" fill="#27272A" />
        {/* Subtle front accent strip */}
        <rect x="85" y="133" width="50" height="2" rx="1" fill="#10B981" fillOpacity="0.8" />
      </svg>
    );
  }

  if (type === "watch") {
    return (
      <svg viewBox="0 0 220 180" className={className} fill="none">
        <defs>
          <linearGradient id={`${uid}-strap`} x1="88" y1="10" x2="132" y2="170" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3F3F46" />
            <stop offset="0.5" stopColor="#18181B" />
            <stop offset="1" stopColor="#27272A" />
          </linearGradient>
          <linearGradient id={`${uid}-bezel`} x1="65" y1="45" x2="155" y2="135" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E4E4E7" />
            <stop offset="0.45" stopColor="#71717A" />
            <stop offset="1" stopColor="#27272A" />
          </linearGradient>
          <radialGradient id={`${uid}-wshadow`} cx="50%" cy="50%" r="50%">
            <stop stopColor="#09090B" stopOpacity="0.28" />
            <stop offset="1" stopColor="#09090B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="110" cy="162" rx="46" ry="10" fill={`url(#${uid}-wshadow)`} />
        {/* Straps */}
        <rect x="84" y="14" width="52" height="44" rx="12" fill={`url(#${uid}-strap)`} />
        <rect x="84" y="122" width="52" height="44" rx="12" fill={`url(#${uid}-strap)`} />
        {/* Digital Crown */}
        <rect x="150" y="70" width="9" height="19" rx="4" fill="#A1A1AA" />
        <rect x="150" y="96" width="6" height="14" rx="2.5" fill="#71717A" />
        {/* Titanium Case */}
        <rect x="68" y="46" width="84" height="88" rx="23" fill={`url(#${uid}-bezel)`} />
        <rect x="73" y="51" width="74" height="78" rx="19" fill="#09090B" />
        {/* AMOLED Display UI */}
        <circle cx="110" cy="83" r="21" stroke="#27272A" strokeWidth="4.5" />
        <circle cx="110" cy="83" r="21" stroke="#10B981" strokeWidth="4.5" strokeDasharray="102 32" strokeLinecap="round" transform="rotate(-90 110 83)" />
        <circle cx="110" cy="83" r="14.5" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="62 32" strokeLinecap="round" transform="rotate(-90 110 83)" />
        <text x="110" y="87" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
          10:09
        </text>
        {/* Heart-rate pulse wave */}
        <path
          d="M84 114H96L101 107L107 119L112 111L116 114H136"
          stroke="#FB7185"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Footwear / Running Shoes
  return (
    <svg viewBox="0 0 220 180" className={className} fill="none">
      <defs>
        <linearGradient id={`${uid}-upper`} x1="35" y1="60" x2="185" y2="125" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3F3F46" />
          <stop offset="0.6" stopColor="#18181B" />
          <stop offset="1" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id={`${uid}-sole`} x1="25" y1="115" x2="195" y2="145" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D4D4D8" />
        </linearGradient>
        <radialGradient id={`${uid}-sshadow`} cx="50%" cy="50%" r="50%">
          <stop stopColor="#09090B" stopOpacity="0.26" />
          <stop offset="1" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="112" cy="147" rx="84" ry="11" fill={`url(#${uid}-sshadow)`} />
      {/* Knit Upper */}
      <path
        d="M34 118C34 94 40 71 54 60C62 54 73 59 83 71C94 83 108 87 124 89C152 93 176 102 189 116C191 119 189 124 184 125H38C35 125 34 122 34 118Z"
        fill={`url(#${uid}-upper)`}
      />
      {/* Dynamic Side Accent */}
      <path
        d="M54 113C76 112 104 103 128 96C116 108 92 117 56 121"
        stroke="#10B981"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Laces */}
      <path d="M90 77L102 72M99 84L112 79M109 89L121 85" stroke="#F4F4F5" strokeWidth="2.5" strokeLinecap="round" />
      {/* Nitrogen Foam Midsole */}
      <path
        d="M28 121C32 119 156 118 188 117C196 117 198 126 190 131C166 141 72 142 36 138C28 137 24 127 28 121Z"
        fill={`url(#${uid}-sole)`}
      />
      {/* Carbon Plate Line */}
      <path d="M36 130C78 133 142 132 186 124" stroke="#0EA5E9" strokeWidth="2.2" strokeLinecap="round" />
      {/* Outsole Grip */}
      <path d="M38 139H162" stroke="#27272A" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

// Tries real JPG from /images/*.jpg first; gracefully shows studio SVG illustration if missing
function ProductMedia({
  product,
  imgClassName = "w-full h-full object-cover",
  iconClassName = "w-32 h-32",
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [product?.image]);

  if (product?.image && !imgFailed) {
    return (
      <img
        src={product.image}
        alt={product.name}
        onError={() => setImgFailed(true)}
        className={imgClassName}
      />
    );
  }

  return (
    <ProductIllustration
      type={product?.icon}
      className={iconClassName}
    />
  );
}

function getActionBadgeStyle(action) {
  if (action === "exit" || action === "remove_from_cart") {
    return "bg-rose-500/15 text-rose-300 border-rose-500/40";
  }
  if (action === "view_shipping" || action === "check_return_policy") {
    return "bg-amber-500/15 text-amber-300 border-amber-500/40";
  }
  if (
    action === "apply_coupon" ||
    action === "start_checkout" ||
    action === "complete_purchase"
  ) {
    return "bg-emerald-500/15 text-emerald-300 border-emerald-500/40";
  }
  if (action === "add_to_cart" || action === "view_cart") {
    return "bg-sky-500/15 text-sky-300 border-sky-500/40";
  }
  return "bg-zinc-800 text-zinc-300 border-zinc-700";
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [view, setView] = useState("home"); // home | product | cart | checkout | success | exited
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState("ALL"); // ALL | UNDER_5K | ABOVE_5K
  const [detailTab, setDetailTab] = useState("gallery"); // gallery | reviews | specs
  const [showShippingBox, setShowShippingBox] = useState(false);
  const [showReturnBox, setShowReturnBox] = useState(false);

  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");

  // Clickstream Event Sequence & ML Telemetry State
  const [events, setEvents] = useState(["session_start", "browse_home"]);
  const [prediction, setPrediction] = useState({
    session_ended: false,
    last_action: "browse_home",
    dropoff_risk: 0,
    risk_level: "LOW",
    threshold: 35,
    top_predictions: [],
    predicted_path: [],
    trigger_discount: false,
    discount_code: "SAVE15",
    latency_ms: 0,
  });

  // Auto Retention Popup State
  const [showPopup, setShowPopup] = useState(false);
  const [popupTriggerRisk, setPopupTriggerRisk] = useState(0);
  const [interventionStatus, setInterventionStatus] = useState("MONITORING"); // MONITORING | TRIGGERED | RECOVERED | DISMISSED
  const lastDismissedLenRef = useRef(-1);

  useEffect(() => {
    fetch(`${API_BASE}/api/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []))
      .catch((err) => console.error("Backend not connected:", err));
  }, []);

  // Run Live LSTM Next-Action & Drop-Off Prediction whenever clickstream changes
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE}/api/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        events,
        cart_count: cart.length,
        coupon_applied: couponApplied,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setPrediction(data);
        if (
          data.trigger_discount &&
          lastDismissedLenRef.current !== events.length &&
          !couponApplied
        ) {
          setPopupTriggerRisk(data.dropoff_risk);
          setShowPopup(true);
          setInterventionStatus("TRIGGERED");
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, [events, cart.length, couponApplied]);

  const trackEvent = (actionName) => {
    setEvents((prev) => [...prev, actionName]);
  };

  const resetSession = () => {
    setEvents(["session_start", "browse_home"]);
    setView("home");
    setSelectedProduct(null);
    setSearchQuery("");
    setPriceFilter("ALL");
    setCart([]);
    setWishlist([]);
    setCouponApplied(false);
    setCouponInput("");
    setCouponError("");
    setShowShippingBox(false);
    setShowReturnBox(false);
    setShowPopup(false);
    setInterventionStatus("MONITORING");
    lastDismissedLenRef.current = -1;
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setDetailTab("gallery");
    setShowShippingBox(false);
    setShowReturnBox(false);
    setView("product");
    trackEvent("view_product");
  };

  const addToCart = (product) => {
    setCart((prev) => {
      if (prev.some((i) => i.id === product.id)) return prev;
      return [...prev, product];
    });
    trackEvent("add_to_cart");
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    trackEvent("remove_from_cart");
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
    trackEvent("add_to_wishlist");
  };

  const applyCoupon = (code) => {
    const clean = code.trim().toUpperCase();
    if (clean === "SAVE15") {
      setCouponApplied(true);
      setCouponInput("SAVE15");
      setCouponError("");
      setShowPopup(false);
      setInterventionStatus("RECOVERED");
      trackEvent("apply_coupon");
      return true;
    }
    setCouponError("Try code SAVE15 for 15% off.");
    return false;
  };

  const handleDismissPopup = () => {
    setShowPopup(false);
    lastDismissedLenRef.current = events.length;
    setInterventionStatus("DISMISSED");
  };

  const handleClaimPopupOffer = () => {
    applyCoupon("SAVE15");
    setView("cart");
  };

  const simulateDropOffScenario = () => {
    if (products.length === 0) return;
    const item = products[0];
    setSelectedProduct(item);
    setCart([item]);
    setCouponApplied(false);
    setCouponInput("");
    setShowShippingBox(true);
    setShowReturnBox(false);
    setView("cart");
    lastDismissedLenRef.current = -1;
    setEvents([
      "session_start",
      "browse_home",
      "view_product",
      "check_reviews",
      "add_to_cart",
      "view_cart",
      "view_shipping",
    ]);
  };

  const simulateHappyBuyerScenario = () => {
    if (products.length === 0) return;
    const item = products[1];
    setSelectedProduct(item);
    setCart([item]);
    setCouponApplied(true);
    setCouponInput("SAVE15");
    setShowPopup(false);
    setInterventionStatus("RECOVERED");
    setView("checkout");
    setEvents([
      "session_start",
      "search_product",
      "view_product",
      "check_reviews",
      "add_to_cart",
      "view_cart",
      "apply_coupon",
      "start_checkout",
    ]);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (priceFilter === "UNDER_5K") return p.price < 5000;
    if (priceFilter === "ABOVE_5K") return p.price >= 5000;
    return true;
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.15) : 0;
  const shipping = couponApplied || cart.length === 0 ? 0 : 199;
  const grandTotal = subtotal - discount + shipping;

  const isCritical = prediction.risk_level === "CRITICAL";
  const isWarning = prediction.risk_level === "WARNING";

  return (
    <div className="flex flex-col h-screen bg-zinc-950 overflow-hidden font-sans">
      {/* TOP BAR */}
      <header className="h-14 bg-zinc-950 border-b border-zinc-800/90 px-5 flex items-center justify-between shrink-0 text-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-black text-zinc-950 text-xs tracking-tight shadow-sm">
            CS
          </div>
          <div>
            <h1 className="text-sm font-bold leading-tight flex items-center gap-2">
              ClickStream AI
              <span className="text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded-md">
                LSTM Drop-Off Engine
              </span>
            </h1>
            <p className="text-[11px] text-zinc-400">
              Split-Screen E-Commerce Store &amp; Real-Time Next-Action Telemetry
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={simulateDropOffScenario}
            className="flex items-center gap-1.5 text-xs font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 px-3 py-1.5 rounded-lg transition"
          >
            <Zap className="w-3.5 h-3.5" /> Demo: Drop-Off Spike
          </button>
          <button
            onClick={simulateHappyBuyerScenario}
            className="flex items-center gap-1.5 text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-lg transition hidden sm:flex"
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> Demo: Checkout Path
          </button>
          <button
            onClick={resetSession}
            className="flex items-center gap-1.5 text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 px-3 py-1.5 rounded-lg transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </header>

      {/* SPLIT-SCREEN MAIN CONTENT */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* LEFT PANE: MINIMALIST E-COMMERCE STORE (NOVAKART) */}
        <section className="lg:col-span-7 relative flex flex-col bg-[#F7F7F5] text-zinc-900 overflow-hidden border-r border-zinc-800">
          {/* Store Sub-Header */}
          <div className="h-14 bg-white border-b border-stone-200/90 px-5 flex items-center justify-between gap-3 shrink-0">
            <button
              onClick={() => {
                setView("home");
                trackEvent("browse_home");
              }}
              className="flex items-center gap-2 font-extrabold text-base text-zinc-900 tracking-tight"
            >
              <span className="w-7 h-7 rounded-lg bg-zinc-900 text-white flex items-center justify-center">
                <ShoppingBag className="w-3.5 h-3.5" />
              </span>
              NovaKart
            </button>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setView("home");
                trackEvent("search_product");
              }}
              className="flex-1 max-w-xs relative"
            >
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search headphones, watch..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-stone-100 border border-stone-200 rounded-full focus:outline-none focus:bg-white focus:border-zinc-900 transition"
              />
            </form>

            <div className="flex items-center gap-2">
              <div className="relative p-2 text-zinc-600">
                <Heart className="w-4 h-4" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </div>
              <button
                onClick={() => {
                  setView("cart");
                  trackEvent("view_cart");
                }}
                className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Cart ({cart.length})</span>
              </button>
              <button
                onClick={() => {
                  setView("exited");
                  trackEvent("exit");
                }}
                title="Simulate Leaving Store"
                className="p-1.5 rounded-full text-zinc-400 hover:text-rose-600 hover:bg-rose-50 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Store Body */}
          <div className="flex-1 overflow-y-auto p-5">
            {/* HOME VIEW */}
            {view === "home" && (
              <div className="space-y-5">
                {/* Refined Obsidian Hero Banner with Featured Product Visual */}
                <div className="relative overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 rounded-2xl p-6 text-white flex items-center justify-between gap-4 shadow-sm border border-zinc-800">
                  <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
                  <div className="relative z-10 space-y-2 max-w-sm">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 px-2.5 py-1 rounded-full">
                      <Sparkles className="w-3 h-3" /> Live Demo Storefront
                    </span>
                    <h2 className="text-2xl font-extrabold tracking-tight leading-tight">
                      Tech Essentials Drop
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Every click streams into the PyTorch LSTM panel on the right to predict your next action in real time.
                    </p>
                    {products[0] && (
                      <button
                        onClick={() => openProduct(products[0])}
                        className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold bg-white text-zinc-900 hover:bg-emerald-400 px-3.5 py-2 rounded-full transition"
                      >
                        Explore Flagship <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="hidden sm:flex relative z-10 shrink-0 w-36 h-28 items-center justify-center">
                    <ProductIllustration type="headphones" className="w-36 h-32 drop-shadow-2xl" />
                  </div>
                </div>

                {/* Price Filter Pills */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Filter Price</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[
                      { id: "ALL", label: "All Items" },
                      { id: "UNDER_5K", label: "Under ₹5,000" },
                      { id: "ABOVE_5K", label: "₹5,000+" },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => {
                          setPriceFilter(f.id);
                          trackEvent("filter_price");
                        }}
                        className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition ${
                          priceFilter === f.id
                            ? "bg-zinc-900 text-white border-zinc-900"
                            : "bg-white text-zinc-600 border-stone-200 hover:border-zinc-400"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredProducts.map((p) => {
                    const theme = getTheme(p.theme);
                    const discountPct = Math.round(((p.mrp - p.price) / p.mrp) * 100);
                    return (
                      <div
                        key={p.id}
                        className="group bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-sm hover:shadow-md hover:border-stone-300 transition flex flex-col"
                      >
                        <div
                          onClick={() => openProduct(p)}
                          className={`h-40 ${theme.surface} flex items-center justify-center cursor-pointer relative overflow-hidden`}
                        >
                          <ProductMedia
                            product={p}
                            imgClassName="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            iconClassName="w-36 h-32 group-hover:scale-105 transition duration-300"
                          />
                          <span
                            className={`absolute top-2.5 left-2.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur ${theme.pill}`}
                          >
                            {p.category}
                          </span>
                          <span className="absolute bottom-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/90 text-emerald-700 border border-emerald-200/70">
                            {discountPct}% OFF
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(p.id);
                            }}
                            title="Add to Wishlist"
                            className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/85 hover:bg-white text-zinc-600 shadow-sm transition"
                          >
                            <Heart
                              className={`w-3.5 h-3.5 ${
                                wishlist.includes(p.id)
                                  ? "fill-rose-500 text-rose-500"
                                  : "text-zinc-600"
                              }`}
                            />
                          </button>
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="flex items-center gap-1 text-amber-500 font-semibold">
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                {p.rating}
                                <span className="text-zinc-400 font-normal">
                                  ({p.reviews_count})
                                </span>
                              </span>
                              {p.badge && (
                                <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wide">
                                  {p.badge}
                                </span>
                              )}
                            </div>
                            <h3
                              onClick={() => openProduct(p)}
                              className="font-bold text-sm text-zinc-900 mt-1.5 cursor-pointer hover:text-emerald-700 transition"
                            >
                              {p.name}
                            </h3>
                            <div className="flex items-baseline gap-2 mt-1">
                              <span className="text-base font-extrabold text-zinc-900">
                                ₹{p.price.toLocaleString("en-IN")}
                              </span>
                              <span className="text-xs text-zinc-400 line-through">
                                ₹{p.mrp.toLocaleString("en-IN")}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 mt-4">
                            <button
                              onClick={() => openProduct(p)}
                              className="text-xs font-semibold py-2 rounded-xl border border-stone-200 text-zinc-700 hover:bg-stone-100 flex items-center justify-center gap-1 transition"
                            >
                              <Eye className="w-3.5 h-3.5" /> View
                            </button>
                            <button
                              onClick={() => addToCart(p)}
                              className="text-xs font-semibold py-2 rounded-xl bg-zinc-900 hover:bg-emerald-600 text-white flex items-center justify-center gap-1 transition"
                            >
                              <ShoppingCart className="w-3.5 h-3.5" /> Add
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* PRODUCT DETAIL VIEW */}
            {view === "product" && selectedProduct && (() => {
              const theme = getTheme(selectedProduct.theme);
              return (
                <div className="space-y-4">
                  <button
                    onClick={() => {
                      setView("home");
                      trackEvent("browse_home");
                    }}
                    className="text-xs font-semibold text-zinc-600 hover:text-zinc-900 hover:underline"
                  >
                    ← Back to Store
                  </button>

                  <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
                    <div
                      className={`h-56 ${theme.surface} flex items-center justify-center relative overflow-hidden`}
                    >
                      <ProductMedia
                        product={selectedProduct}
                        imgClassName="w-full h-full object-cover"
                        iconClassName="w-48 h-44"
                      />
                      <button
                        onClick={() => toggleWishlist(selectedProduct.id)}
                        className="absolute top-3 right-3 p-2.5 rounded-full bg-white/90 hover:bg-white shadow-sm transition"
                        title="Add to Wishlist"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            wishlist.includes(selectedProduct.id)
                              ? "fill-rose-500 text-rose-500"
                              : "text-zinc-700"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="p-5 space-y-4">
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
                            {selectedProduct.category}
                          </p>
                          <h2 className="text-xl font-extrabold text-zinc-900">
                            {selectedProduct.name}
                          </h2>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-extrabold text-zinc-900">
                            ₹{selectedProduct.price.toLocaleString("en-IN")}
                          </p>
                          <p className="text-xs text-zinc-400 line-through">
                            ₹{selectedProduct.mrp.toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>

                      {/* Interactive Exploration Tabs */}
                      <div className="flex gap-2 border-b border-stone-200 pb-2">
                        {[
                          { id: "gallery", label: "Overview", event: "view_gallery" },
                          { id: "reviews", label: `Reviews (${selectedProduct.reviews_count})`, event: "check_reviews" },
                          { id: "specs", label: "Compare Specs", event: "compare_specs" },
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => {
                              setDetailTab(tab.id);
                              trackEvent(tab.event);
                            }}
                            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${
                              detailTab === tab.id
                                ? "bg-zinc-900 text-white"
                                : "text-zinc-500 hover:bg-stone-100"
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      {detailTab === "gallery" && (
                        <p className="text-xs text-zinc-600 leading-relaxed">
                          Engineered for everyday durability and flagship performance. Comes with a 1-year official manufacturer warranty across India.
                        </p>
                      )}

                      {detailTab === "reviews" && (
                        <div className="space-y-2">
                          {selectedProduct.reviews.map((rev, i) => (
                            <div
                              key={i}
                              className="bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs"
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-bold text-zinc-800">{rev.user}</span>
                                <span className="text-amber-500 font-semibold">
                                  {"★".repeat(rev.rating)}
                                </span>
                              </div>
                              <p className="text-zinc-600">{rev.comment}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {detailTab === "specs" && (
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {Object.entries(selectedProduct.specs).map(([k, v]) => (
                            <div
                              key={k}
                              className="bg-stone-50 border border-stone-200 rounded-lg p-2.5"
                            >
                              <p className="text-zinc-400 text-[10px] uppercase font-bold">{k}</p>
                              <p className="font-semibold text-zinc-800 mt-0.5">{v}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Risk-Signal Buttons */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          onClick={() => {
                            setShowShippingBox((prev) => !prev);
                            trackEvent("view_shipping");
                          }}
                          className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1.5 transition"
                        >
                          <Truck className="w-3.5 h-3.5" /> Check Shipping Fee
                        </button>
                        <button
                          onClick={() => {
                            setShowReturnBox((prev) => !prev);
                            trackEvent("check_return_policy");
                          }}
                          className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200/70 text-zinc-700 border border-stone-200 flex items-center gap-1.5 transition"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" /> Return Policy
                        </button>
                      </div>

                      {showShippingBox && (
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
                          Delivery Fee: <strong>₹{selectedProduct.shipping_fee}</strong> • {selectedProduct.delivery_eta}
                        </div>
                      )}
                      {showReturnBox && (
                        <div className="bg-stone-100 border border-stone-200 rounded-xl p-3 text-xs text-zinc-700">
                          {selectedProduct.return_policy}
                        </div>
                      )}

                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={() => addToCart(selectedProduct)}
                          className="flex-1 py-2.5 rounded-xl bg-zinc-900 hover:bg-emerald-600 text-white text-sm font-bold flex items-center justify-center gap-2 transition"
                        >
                          <ShoppingCart className="w-4 h-4" /> Add to Cart
                        </button>
                        <button
                          onClick={() => {
                            addToCart(selectedProduct);
                            setView("cart");
                            trackEvent("view_cart");
                          }}
                          className="px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-sm font-bold text-zinc-800 transition"
                        >
                          Go to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* CART VIEW */}
            {view === "cart" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-zinc-900">
                    Your Shopping Cart ({cart.length})
                  </h2>
                  <button
                    onClick={() => {
                      setView("home");
                      trackEvent("browse_home");
                    }}
                    className="text-xs font-semibold text-zinc-600 hover:text-zinc-900 hover:underline"
                  >
                    + Continue Shopping
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-dashed border-stone-300 p-10 text-center space-y-3">
                    <ShoppingCart className="w-10 h-10 text-zinc-300 mx-auto" />
                    <p className="text-sm font-semibold text-zinc-600">Your cart is empty.</p>
                    <button
                      onClick={() => {
                        setView("home");
                        trackEvent("browse_home");
                      }}
                      className="text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 rounded-xl"
                    >
                      Browse Products
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-white rounded-2xl border border-stone-200 divide-y divide-stone-100">
                      {cart.map((item) => {
                        const theme = getTheme(item.theme);
                        return (
                          <div
                            key={item.id}
                            className="p-4 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-14 h-14 rounded-xl ${theme.surface} flex items-center justify-center shrink-0 overflow-hidden border border-stone-200/70`}
                              >
                                <ProductMedia
                                  product={item}
                                  imgClassName="w-full h-full object-cover"
                                  iconClassName="w-12 h-11"
                                />
                              </div>
                              <div>
                                <p className="font-bold text-sm text-zinc-900">{item.name}</p>
                                <p className="text-xs font-semibold text-emerald-700">
                                  ₹{item.price.toLocaleString("en-IN")}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="p-2 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                              title="Remove item (triggers risk signal)"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Friction Triggers (Shipping / Returns) */}
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => {
                          setShowShippingBox(true);
                          trackEvent("view_shipping");
                        }}
                        className="text-xs font-semibold px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1.5 transition"
                      >
                        <Truck className="w-3.5 h-3.5" /> Estimate Shipping Fee (₹199)
                      </button>
                      <button
                        onClick={() => {
                          setShowReturnBox(true);
                          trackEvent("check_return_policy");
                        }}
                        className="text-xs font-semibold px-3 py-2 rounded-xl bg-white hover:bg-stone-100 text-zinc-700 border border-stone-200 flex items-center gap-1.5 transition"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" /> Check Return Policy
                      </button>
                    </div>

                    {showShippingBox && (
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
                        Standard Delivery Fee: <strong>₹{couponApplied ? "0 (Waived)" : "199"}</strong> • Estimated arrival: 3–5 business days.
                      </div>
                    )}
                    {showReturnBox && (
                      <div className="bg-stone-100 border border-stone-200 rounded-xl p-3 text-xs text-zinc-700">
                        7–14 day replacement/exchange window applies per product seal &amp; tag policy.
                      </div>
                    )}

                    {/* Order Summary & Promo Code */}
                    <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-3">
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5" />
                          <input
                            type="text"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            placeholder="Promo code (e.g. SAVE15)"
                            className="w-full pl-8 pr-3 py-2 text-xs border border-stone-200 rounded-lg uppercase font-mono focus:outline-none focus:border-zinc-900"
                          />
                        </div>
                        <button
                          onClick={() => applyCoupon(couponInput)}
                          className="px-4 py-2 text-xs font-bold bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg transition"
                        >
                          Apply
                        </button>
                      </div>
                      {couponError && (
                        <p className="text-[11px] text-rose-600">{couponError}</p>
                      )}
                      {couponApplied && (
                        <p className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> SAVE15 applied — 15% OFF + Free Shipping!
                        </p>
                      )}

                      <div className="border-t border-stone-100 pt-3 space-y-1.5 text-xs">
                        <div className="flex justify-between text-zinc-600">
                          <span>Subtotal</span>
                          <span>₹{subtotal.toLocaleString("en-IN")}</span>
                        </div>
                        {discount > 0 && (
                          <div className="flex justify-between text-emerald-600 font-semibold">
                            <span>AI Retention Discount (15%)</span>
                            <span>-₹{discount.toLocaleString("en-IN")}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-zinc-600">
                          <span>Shipping</span>
                          <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                        </div>
                        <div className="flex justify-between text-sm font-extrabold text-zinc-900 pt-2 border-t border-stone-100">
                          <span>Total Payable</span>
                          <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setView("checkout");
                          trackEvent("start_checkout");
                        }}
                        className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-emerald-600 text-white text-sm font-bold flex items-center justify-center gap-2 transition"
                      >
                        Proceed to Checkout <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* CHECKOUT VIEW */}
            {view === "checkout" && (
              <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-zinc-900">Secure Checkout</h2>
                  <span className="text-xs font-mono bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Final Step
                  </span>
                </div>

                <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-3 text-xs">
                  <div>
                    <p className="font-bold text-zinc-800">Shipping Address</p>
                    <p className="text-zinc-600 mt-0.5">Arsalan Shaikh • Bandra West, Mumbai 400050</p>
                  </div>
                  <div className="space-y-2 pt-2 border-t border-stone-200">
                    {cart.map((item) => {
                      const theme = getTheme(item.theme);
                      return (
                        <div key={item.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-8 h-8 rounded-lg ${theme.surface} flex items-center justify-center overflow-hidden`}
                            >
                              <ProductMedia
                                product={item}
                                imgClassName="w-full h-full object-cover"
                                iconClassName="w-7 h-7"
                              />
                            </div>
                            <span className="font-medium text-zinc-700">{item.name}</span>
                          </div>
                          <span className="font-semibold text-zinc-900">
                            ₹{item.price.toLocaleString("en-IN")}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between pt-2 border-t border-stone-200 font-bold text-sm text-zinc-900">
                    <span>Amount Due ({cart.length} item)</span>
                    <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl border border-stone-200 bg-stone-50 text-xs text-zinc-700">
                  <CreditCard className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>UPI / Card (Simulated Instant Checkout)</span>
                </div>

                <button
                  onClick={() => {
                    setView("success");
                    trackEvent("complete_purchase");
                  }}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold flex items-center justify-center gap-2 transition"
                >
                  <CheckCircle2 className="w-4 h-4" /> Complete Purchase (₹{grandTotal.toLocaleString("en-IN")})
                </button>
              </div>
            )}

            {/* ORDER SUCCESS VIEW */}
            {view === "success" && (
              <div className="bg-white rounded-2xl border border-emerald-200 p-8 text-center space-y-4 shadow-sm">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-extrabold text-zinc-900">Order Confirmed!</h2>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Revenue saved! Checkout completed with order total{" "}
                  <strong>₹{grandTotal.toLocaleString("en-IN")}</strong>.
                </p>
                <button
                  onClick={resetSession}
                  className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold transition"
                >
                  Start New Demo Session
                </button>
              </div>
            )}

            {/* EXITED VIEW */}
            {view === "exited" && (
              <div className="bg-white rounded-2xl border border-rose-200 p-8 text-center space-y-4 shadow-sm">
                <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                  <LogOut className="w-7 h-7" />
                </div>
                <h2 className="text-xl font-extrabold text-zinc-900">User Left Store</h2>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Session ended via <code className="font-mono text-rose-600">exit</code> event. Reset to try the AI retention intervention.
                </p>
                <button
                  onClick={resetSession}
                  className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold transition"
                >
                  Restart Session
                </button>
              </div>
            )}
          </div>

          {/* AUTO-TRIGGERED AI RETENTION DISCOUNT POPUP */}
          {showPopup && (
            <div className="absolute inset-0 bg-zinc-950/65 backdrop-blur-sm flex items-center justify-center p-5 z-30">
              <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-stone-200 relative text-center space-y-4">
                <button
                  onClick={handleDismissPopup}
                  className="absolute top-3 right-3 p-1.5 rounded-lg text-zinc-400 hover:bg-stone-100"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200 px-3 py-1 rounded-full">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Auto-Triggered at {popupTriggerRisk}% Exit Risk
                </div>

                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <Gift className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-zinc-900">
                    Wait! Take 15% OFF Now
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Our LSTM model detected hesitation before checkout. Unlock instant{" "}
                    <strong>15% OFF + Free Express Shipping</strong> with code:
                  </p>
                </div>

                <div className="bg-stone-100 border border-dashed border-emerald-500 rounded-xl py-2 font-mono font-extrabold text-lg tracking-widest text-emerald-700">
                  SAVE15
                </div>

                <div className="space-y-2">
                  <button
                    onClick={handleClaimPopupOffer}
                    className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-emerald-600 text-white text-sm font-bold shadow-sm transition"
                  >
                    Apply SAVE15 &amp; Watch Risk Drop
                  </button>
                  <button
                    onClick={handleDismissPopup}
                    className="w-full py-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-600"
                  >
                    No thanks, continue browsing
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* RIGHT PANE: LIVE ML TELEMETRY DASHBOARD */}
        <aside className="lg:col-span-5 bg-zinc-950 text-zinc-100 p-5 flex flex-col justify-between overflow-y-auto space-y-5">
          <div className="space-y-5">
            {/* Telemetry Header */}
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center gap-2.5">
                <Cpu className="w-5 h-5 text-emerald-400" />
                <div>
                  <h2 className="text-sm font-bold text-white">Live ML Telemetry</h2>
                  <p className="text-[11px] text-zinc-400">2-Layer PyTorch LSTM Inference</p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-lg flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" /> {prediction.latency_ms} ms
              </span>
            </div>

            {/* Drop-Off Risk Gauge */}
            <div
              className={`rounded-2xl p-4 border transition ${
                isCritical
                  ? "bg-rose-950/35 border-rose-500/50"
                  : isWarning
                  ? "bg-amber-950/25 border-amber-500/40"
                  : "bg-zinc-900/90 border-zinc-800"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Real-Time Drop-Off Risk P(exit)
                </span>
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                    isCritical
                      ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                      : isWarning
                      ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                      : "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                  }`}
                >
                  {prediction.risk_level}
                </span>
              </div>

              <div className="flex items-end justify-between mb-2">
                <span
                  className={`text-4xl font-mono font-extrabold ${
                    isCritical
                      ? "text-rose-400"
                      : isWarning
                      ? "text-amber-400"
                      : "text-emerald-400"
                  }`}
                >
                  {prediction.dropoff_risk}%
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  Popup Trigger: &ge; {prediction.threshold || 35}%
                </span>
              </div>

              <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden relative">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isCritical
                      ? "bg-rose-500"
                      : isWarning
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                  }`}
                  style={{ width: `${Math.min(100, prediction.dropoff_risk)}%` }}
                />
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-white/80"
                  style={{ left: "35%" }}
                  title="35% Auto-Intervention Threshold"
                />
              </div>

              {/* Intervention Status Pill */}
              <div className="mt-3 pt-2.5 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                <span className="text-zinc-400">Retention Intervention:</span>
                {interventionStatus === "TRIGGERED" && (
                  <span className="text-rose-300 font-bold">SAVE15 Popup Active</span>
                )}
                {interventionStatus === "RECOVERED" && (
                  <span className="text-emerald-300 font-bold">Session Recovered (SAVE15)</span>
                )}
                {interventionStatus === "DISMISSED" && (
                  <span className="text-amber-300 font-semibold">Offer Dismissed</span>
                )}
                {interventionStatus === "MONITORING" && (
                  <span className="text-zinc-300 font-mono">Monitoring clicks...</span>
                )}
              </div>
            </div>

            {/* Active Clickstream Sequence */}
            <div className="bg-zinc-900/90 rounded-2xl border border-zinc-800 p-4">
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-400" /> Live Action Sequence ({events.length})
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 max-h-24 overflow-y-auto">
                {events.map((act, idx) => (
                  <React.Fragment key={idx}>
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded border ${getActionBadgeStyle(
                        act
                      )}`}
                    >
                      {act}
                    </span>
                    {idx < events.length - 1 && (
                      <ArrowRight className="w-3 h-3 text-zinc-600 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Top-5 Next-Action Softmax Probabilities */}
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2.5">
                Top-5 Next-Click Probabilities
              </h3>
              {prediction.top_predictions.length > 0 ? (
                <div className="space-y-2.5">
                  {prediction.top_predictions.map((item, idx) => {
                    const isExit = item.action === "exit";
                    return (
                      <div
                        key={idx}
                        className="bg-zinc-900/90 p-2.5 rounded-xl border border-zinc-800"
                      >
                        <div className="flex justify-between text-xs font-mono mb-1">
                          <span
                            className={`font-semibold ${
                              isExit ? "text-rose-400" : "text-emerald-300"
                            }`}
                          >
                            {item.action}
                          </span>
                          <span className="text-zinc-300">{item.probability}%</span>
                        </div>
                        <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-200 ${
                              isExit ? "bg-rose-500" : "bg-emerald-500"
                            }`}
                            style={{ width: `${Math.min(100, item.probability)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-zinc-900/90 border border-dashed border-zinc-800 rounded-xl p-4 text-xs text-zinc-400 text-center">
                  Session terminated ({prediction.last_action}). Click{" "}
                  <strong className="text-zinc-200">Reset</strong> to start a new journey.
                </div>
              )}
            </div>

            {/* 3-Step Greedy Lookahead Path */}
            {prediction.predicted_path?.length > 0 && (
              <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                  Predicted Next 3-Step Path
                </p>
                <div className="flex items-center gap-1.5 flex-wrap font-mono text-[11px]">
                  {prediction.predicted_path.map((step, i) => (
                    <React.Fragment key={i}>
                      <span
                        className={
                          step === "exit"
                            ? "text-rose-400 font-bold"
                            : step === "complete_purchase"
                            ? "text-emerald-400 font-bold"
                            : "text-sky-300"
                        }
                      >
                        {step}
                      </span>
                      {i < prediction.predicted_path.length - 1 && (
                        <span className="text-zinc-600">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-3 text-xs text-zinc-400 leading-relaxed">
            <span className="text-zinc-200 font-semibold block mb-0.5">
              Architecture:
            </span>
            Next-Action Sequence LSTM treating e-commerce clicks as tokens, triggering a retention coupon when{" "}
            <code className="font-mono text-rose-300">P(exit) &ge; 35%</code> with active cart items.
          </div>
        </aside>
      </div>
    </div>
  );
}