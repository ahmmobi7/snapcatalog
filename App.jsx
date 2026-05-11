/**
 * SnapCatalog — 3D Scroll-Triggered Landing Page
 * Single-file React component · Requires: framer-motion + Tailwind CSS
 *
 * Setup:
 *   npm create vite@latest snapcatalog -- --template react
 *   cd snapcatalog
 *   npm install framer-motion
 *   # Configure Tailwind CSS per tailwindcss.com/docs/guides/vite
 *   # Replace src/App.jsx with this file
 */

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
  useMotionValueEvent,
} from "framer-motion";

const LOGO_SRC = import.meta.env.VITE_LOGO_URL || "/logo/logo.png";

// ─────────────────────────────────────────────────────────────────────────────
// SHARED COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
function Logo({ size = 32, className = "" }) {
  return (
    <div className={`relative overflow-hidden flex items-center justify-center shrink-0 ${className}`} 
         style={{ 
           width: size, 
           height: size, 
           borderRadius: size * 0.3,
           background: "linear-gradient(135deg,#A3E635,#4D7C0F)" 
         }}>
      <img 
        src={LOGO_SRC} 
        alt="SnapCatalog Logo" 
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.style.display = 'none';
          e.target.parentElement.innerText = '📲';
          e.target.parentElement.style.fontSize = `${size * 0.6}px`;
        }}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'Inter', -apple-system, sans-serif;
      -webkit-font-smoothing: antialiased;
      background: #FFFFFF;
      color: #202124;
      overflow-x: hidden;
    }
    h1, h2, h3, h4, .font-display { font-family: 'Outfit', sans-serif; }


    @keyframes floatPhone {
      0%,100% { transform: translateY(0px) rotate(0.5deg); }
      50%      { transform: translateY(-14px) rotate(-0.5deg); }
    }
    .float-anim { animation: floatPhone 5s ease-in-out infinite; }

    @keyframes flyOut {
      0%   { opacity:1; transform: scale(1) translate(0,0) rotate(0deg); }
      60%  { opacity:.7; transform: scale(.55) translate(70px,-80px) rotate(12deg); }
      100% { opacity:0; transform: scale(.1) translate(130px,-150px) rotate(22deg); }
    }
    .fly-img-1 { animation: flyOut 2.4s cubic-bezier(.4,0,.2,1) .0s infinite; }
    .fly-img-2 { animation: flyOut 2.4s cubic-bezier(.4,0,.2,1) .6s infinite; }
    .fly-img-3 { animation: flyOut 2.4s cubic-bezier(.4,0,.2,1) 1.2s infinite; }

    @keyframes progressFill {
      0%   { width:0% }
      30%  { width:38% }
      65%  { width:72% }
      100% { width:100% }
    }
    .progress-bar { animation: progressFill 2.8s ease-in-out infinite; }

    @keyframes cursorMove {
      0%   { transform: translate(0,0); }
      40%  { transform: translate(30px, 40px); }
      55%  { transform: translate(30px, 40px) scale(0.85); }
      70%  { transform: translate(30px, 40px) scale(1); }
      100% { transform: translate(0,0); }
    }
    .cursor-anim { animation: cursorMove 3.2s ease-in-out infinite; }

    @keyframes notifSlide {
      0%,15%  { transform: translateY(-100%); opacity:0; }
      25%,75% { transform: translateY(0); opacity:1; }
      90%,100%{ transform: translateY(-100%); opacity:0; }
    }
    .notif-anim { animation: notifSlide 4s ease-in-out infinite; }

    @keyframes statusPulse {
      0%,100% { box-shadow: 0 0 0 0 rgba(163,230,53,.4); }
      50%     { box-shadow: 0 0 0 8px rgba(163,230,53,0); }
    }
    .status-pulse { animation: statusPulse 2s ease infinite; }

    @keyframes meshShift {
      0%,100% { background-position: 0% 50%; }
      50%     { background-position: 100% 50%; }
    }
    .mesh-animate {
      background-size: 300% 300%;
      animation: meshShift 10s ease infinite;
    }

    @keyframes glowPulse {
      0%,100% { box-shadow: 0 0 24px rgba(163,230,53,.35), 0 4px 24px rgba(163,230,53,.18); }
      50%     { box-shadow: 0 0 48px rgba(163,230,53,.65), 0 4px 48px rgba(163,230,53,.32), 0 0 80px rgba(163,230,53,.15); }
    }
    .cta-glow { animation: glowPulse 2.2s ease-in-out infinite; }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: #F5F5F7; }
    ::-webkit-scrollbar-thumb { background: #C7C7CC; border-radius: 3px; }

    .glass {
      background: rgba(255,255,255,.9);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid rgba(0,0,0,.05);
    }
    .glass-dark {
      background: #F8F9FA;
      border: 1px solid #DADCE0;
    }
    .text-gradient {
      background: linear-gradient(135deg, #4D7C0F 0%, #A3E635 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .phone-shadow {
      filter: drop-shadow(0 40px 60px rgba(0,0,0,.22)) drop-shadow(0 0 1px rgba(0,0,0,.08));
    }
  `}</style>
);

// ─────────────────────────────────────────────────────────────────────────────
// STAGE DATA
// ─────────────────────────────────────────────────────────────────────────────
const STAGES = [
  {
    number: "01",
    label: "Import",
    title: "Capture and Curate.",
    subtitle: "Instantly pull product photos and details from your WhatsApp chats and gallery.",
    features: ["Auto-background removal", "Smart price tagging", "Group chat sync"],
    accent: "#A3E635",
    accentBg: "#F7FEE7",
  },
  {
    number: "02",
    label: "Sync",
    title: "The Heart of Cataloging.",
    subtitle: "Your local inventory becomes a global storefront in a single synchronized heartbeat.",
    features: ["Real-time inventory", "Cloud backup", "Multi-device sync"],
    accent: "#84CC16",
    accentBg: "#F7FEE7",
  },
  {
    number: "03",
    label: "Shop",
    title: "Frictionless Shopping.",
    subtitle: "Your customers browse and buy without ever leaving their comfort zone.",
    features: ["3D product view", "Instant checkout", "No app needed"],
    accent: "#65A30D",
    accentBg: "#F7FEE7",
  },
  {
    number: "04",
    label: "Manage",
    title: "Close the Loop.",
    subtitle: "Manage every order, track payments, and update stock back in the palm of your hand.",
    features: ["Live order feed", "Shipment tracking", "Revenue analytics"],
    accent: "#4D7C0F",
    accentBg: "#F7FEE7",
  },
];

const FEATURES = [
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#65A30D" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>, title: "WhatsApp Import", desc: "Pull product photos from any WhatsApp group chat with a single tap.", color: "#65A30D", bg: "#F7FEE7" },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#65A30D" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>, title: "Instant Publish", desc: "One button pushes your entire inventory to a live storefront URL.", color: "#65A30D", bg: "#F7FEE7" },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#65A30D" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>, title: "3D Storefront", desc: "Customers explore products in an immersive scroll-based 3D experience.", color: "#65A30D", bg: "#F7FEE7" },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#65A30D" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>, title: "Order Dashboard", desc: "Every order lands in your phone. Accept, ship, and track in seconds.", color: "#65A30D", bg: "#F7FEE7" },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#65A30D" strokeWidth="2.5"><rect x="1" y="3" width="15" height="13" /><polyline points="16 8 20 8 23 11 23 16 16 16" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>, title: "Live Tracking", desc: "Add courier and tracking IDs directly from the app and notify buyers.", color: "#65A30D", bg: "#F7FEE7" },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#65A30D" strokeWidth="2.5"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>, title: "Revenue Insights", desc: "Real-time stats on orders, top products, and daily income trends.", color: "#65A30D", bg: "#F7FEE7" },
];

// ─────────────────────────────────────────────────────────────────────────────
// 3D GLASS CARD (hover-tilt)
// ─────────────────────────────────────────────────────────────────────────────
function GlassCard({ children, className = "", style = {} }) {
  const rotX = useSpring(0, { stiffness: 280, damping: 28 });
  const rotY = useSpring(0, { stiffness: 280, damping: 28 });
  const scale = useSpring(1, { stiffness: 280, damping: 28 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    rotX.set(((e.clientY - r.top - r.height / 2) / r.height) * -14);
    rotY.set(((e.clientX - r.left - r.width / 2) / r.width) * 14);
    scale.set(1.02);
  };
  const onLeave = () => { rotX.set(0); rotY.set(0); scale.set(1); };

  return (
    <motion.div
      className={`glass rounded-2xl p-6 ${className}`}
      style={{ rotateX: rotX, rotateY: rotY, scale, transformStyle: "preserve-3d", ...style }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PHONE SCREEN CONTENT — STAGE 1 (WhatsApp Import)
// ─────────────────────────────────────────────────────────────────────────────
function WhatsAppScreen() {
  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* WA header */}
      <div className="flex items-center gap-2.5 px-3 py-2.5" style={{ background: "#075E54" }}>
        {/* Profile pic */}
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-black text-[10px] font-bold"
          style={{ background: "linear-gradient(135deg,#A3E635,#D9F99D)" }}>SC</div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center">
            <p className="text-[11px] font-bold text-white truncate">Saree Suppliers Group</p>
            <span className="text-[8px] text-[#A8D5A2]">12:45 PM</span>
          </div>
          <p className="text-[10px] text-[#A8D5A2] truncate">New collection available...</p>
        </div>
        <span className="text-lg text-white">⋮</span>
      </div>

      {/* Chat area */}
      <div className="flex-1 p-2 space-y-2 overflow-hidden relative" style={{ background: "#ECE5DD" }}>
        {/* Text bubble */}
        <div className="flex justify-start">
          <div className="bg-white rounded-xl rounded-tl-sm px-3 py-2 max-w-[75%] shadow-sm">
            <p className="text-[10px] font-semibold" style={{ color: "#075E54" }}>Rajesh Kumar</p>
            <p className="text-[11px] text-gray-700 mt-0.5">New saree collection — 3 designs ✨</p>
            <p className="text-[9px] text-gray-400 mt-0.5 text-right">10:24 AM</p>
          </div>
        </div>

        {/* Image bubbles with fly animation */}
        <div className="flex justify-start">
          <div className="bg-white rounded-xl rounded-tl-sm p-1.5 shadow-sm">
            <div className="flex gap-1 relative overflow-visible">
              {[
                { bg: "linear-gradient(135deg,#D4A5A5,#9E6B6B)" },
                { bg: "linear-gradient(135deg,#A5C4D4,#4A7A8A)" },
                { bg: "linear-gradient(135deg,#B4D4A5,#5A8A4A)" },
              ].map((img, i) => (
                <div
                  key={i}
                  className={`fly-img-${i + 1} relative`}
                  style={{
                    width: 54, height: 54, borderRadius: 8,
                    background: img.bg, flexShrink: 0,
                    display: "flex", alignItems: "flex-end", padding: "3px",
                  }}
                >
                  <div className="absolute inset-0 rounded-lg"
                    style={{ border: "2.5px solid #A3E635", borderRadius: 8 }} />
                  <div className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px]"
                    style={{ background: "#A3E635" }}>✓</div>
                </div>
              ))}
            </div>
            <p className="text-[9px] text-gray-400 text-right mt-1 px-1">10:25 AM</p>
          </div>
        </div>

        {/* Floating photos */}
        <motion.div className="absolute top-24 left-4 fly-img-1" style={{ width: 44, height: 44, borderRadius: 8, background: "#F7FEE7", border: "2px solid #fff" }} />
        <motion.div className="absolute top-36 left-12 fly-img-2" style={{ width: 48, height: 48, borderRadius: 8, background: "#F0FDF4", border: "2px solid #fff" }} />
        <motion.div className="absolute top-20 left-20 fly-img-3" style={{ width: 40, height: 40, borderRadius: 8, background: "#ECFCCB", border: "2px solid #fff" }} />
      </div>

      {/* Input bar */}
      <div className="flex items-center gap-2 px-3 py-2" style={{ background: "#F0F0F0" }}>
        <div className="flex-1 bg-white rounded-full px-3 py-1">
          <p className="text-[10px] text-gray-400">Message…</p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PHONE SCREEN CONTENT — STAGE 2 (Sync)
// ─────────────────────────────────────────────────────────────────────────────
function SyncScreen() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-5 px-5" style={{ background: "#FAFAFA" }}>
      {/* Logo */}
      <motion.div
        className="w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{ background: "linear-gradient(135deg,#A3E635,#84CC16)" }}
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      </motion.div>

      <div className="text-center">
        <p className="font-semibold text-xs" style={{ fontFamily: "Syne,sans-serif" }}>Syncing to Catalog</p>
        <p className="text-[10px] text-gray-400 mt-1">3 photos · Uploading…</p>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-100 rounded-full overflow-hidden" style={{ height: 6 }}>
        <div className="progress-bar h-full rounded-full"
          style={{ background: "linear-gradient(90deg,#A3E635,#4D7C0F)" }} />
      </div>

      {/* Item thumbnails appearing */}
      <div className="flex gap-2">
        {[
          { bg: "linear-gradient(135deg,#D4A5A5,#9E6B6B)", delay: "0s" },
          { bg: "linear-gradient(135deg,#A5C4D4,#4A7A8A)", delay: ".6s" },
          { bg: "linear-gradient(135deg,#B4D4A5,#5A8A4A)", delay: "1.2s" },
        ].map((item, i) => (
          <motion.div key={i} className="rounded-xl overflow-hidden"
            style={{ width: 46, height: 46, background: item.bg }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.1, 1], opacity: 1 }}
            transition={{ delay: i * 0.5, duration: .5, repeat: Infinity, repeatDelay: 1.5 }}>
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">{i + 1}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Status */}
      <motion.div
        className="flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-semibold"
        style={{ background: "rgba(163,230,53,.12)", color: "#4D7C0F" }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, times: [0, .3, .8, 1] }}
      >
        <span>✓</span> Catalog updated!
      </motion.div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// BROWSER/SCREEN CONTENT — STAGE 3 (Customer View)
// ─────────────────────────────────────────────────────────────────────────────
function BrowserScreen() {
  const products = [
    { name: "Premium Silk", price: "$49.99", bg: "linear-gradient(135deg,#D4A5A5,#9E6B6B)", badge: "New" },
    { name: "Floral Brocade", price: "$64.99", bg: "linear-gradient(135deg,#A5C4D4,#4A7A8A)", badge: "Hot" },
    { name: "Linen Fabric", price: "$8.99/yd", bg: "linear-gradient(135deg,#B4D4A5,#5A8A4A)", badge: "" },
    { name: "Summer Collection", price: "$19.99", bg: "linear-gradient(135deg,#D4C4A5,#8A6A4A)", badge: "Sale" },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: "#F8F8F8" }}>
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-100" style={{ background: "#EFEFEF" }}>
        <div className="flex gap-1">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FFBD2E" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28C840" }} />
        </div>
        <div className="flex-1 bg-white rounded-md px-2 py-0.5 flex items-center gap-1">
          <span className="text-[8px]">🔒</span>
          <p className="text-[9px] text-gray-400" style={{ fontFamily: "DM Mono, monospace" }}>
            yourstore.snapcatalog.app
          </p>
        </div>
      </div>

      {/* Store header */}
      <div className="flex items-center justify-between px-3 py-2" style={{ background: "#fff" }}>
        <p className="text-[10px] font-bold" style={{ fontFamily: "Syne,sans-serif" }}>MEENA COLLECTIONS</p>
        <div className="relative">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#202124" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full text-[8px] flex items-center justify-center text-black"
            style={{ background: "#A3E635" }}>1</span>
        </div>
      </div>

      {/* Product grid */}
      <div className="flex-1 grid grid-cols-2 gap-1.5 p-2 overflow-hidden">
        {products.map((p, i) => (
          <motion.div key={i} className="rounded-xl overflow-hidden relative"
            style={{ background: "#fff", border: "1px solid #eee" }}
            animate={i === 1 ? { boxShadow: ["0 0 0 0 rgba(163,230,53,0)", "0 0 0 3px rgba(163,230,53,.4)", "0 0 0 0 rgba(163,230,53,0)"] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}>
            <div className="aspect-square" style={{ background: p.bg }} />
            {p.badge && (
              <span className="absolute top-1.5 left-1.5 text-[7px] font-bold px-1.5 py-0.5 rounded-full"
                style={{ background: "#A3E635", color: "#000" }}>
                {p.badge}
              </span>
            )}
            <div className="px-1.5 py-1">
              <p className="text-[8px] font-semibold text-gray-800 leading-tight">{p.name}</p>
              <div className="flex items-center justify-between mt-0.5">
                <p className="text-[9px] font-bold" style={{ color: "#4D7C0F" }}>{p.price}</p>
                <motion.button className="text-[7px] px-1.5 py-0.5 rounded-md font-bold text-black"
                  style={{ background: "#A3E635" }}
                  animate={i === 1 ? { scale: [1, .88, 1] } : {}}
                  transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}>
                  +
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Order button */}
      <motion.div className="mx-2 mb-2 py-2 rounded-xl text-center text-[10px] font-bold text-black"
        style={{ background: "linear-gradient(90deg,#A3E635,#84CC16)" }}
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity }}>
        Order Now
      </motion.div>

      {/* Animated cursor */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 18, height: 18 }}
        initial={{ left: "45%", top: "55%" }}
        animate={{ left: ["45%", "62%", "62%", "45%"], top: ["55%", "75%", "75%", "55%"], scale: [1, 1, .75, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, times: [0, .4, .55, 1] }}
      >
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 2L20 12L12 14L8 22L4 2Z" fill="#1D1D1F" stroke="#fff" strokeWidth="1.5" />
        </svg>
      </motion.div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PHONE SCREEN CONTENT — STAGE 4 (Order Dashboard)
// ─────────────────────────────────────────────────────────────────────────────
function OrderDashboard() {
  const orders = [
    { name: "Priya Sharma", id: "#ORD-8821", total: "$49.99", status: "New", statusColor: "#65A30D" },
    { name: "Amit Patel", id: "#ORD-8819", total: "$32.50", status: "Shipped", statusColor: "#4D7C0F" },
    { name: "Sneha Reddy", id: "#ORD-8815", total: "$54.20", status: "Paid", statusColor: "#A3E635" },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: "#F2F2F7" }}>
      {/* Notification pop-up */}
      <div className="notif-anim" style={{ position: "relative", zIndex: 10 }}>
        <div className="mx-2 mt-2 rounded-2xl p-3 flex items-center gap-2.5"
          style={{ background: "rgba(255,255,255,.96)", backdropFilter: "blur(20px)", boxShadow: "0 8px 24px rgba(0,0,0,.12)" }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
            style={{ background: "linear-gradient(135deg,#A3E635,#84CC16)" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-[10px] font-bold">SnapCatalog</p>
            <p className="text-[10px] text-gray-600">New Order: $49.99 from Priya S.</p>
          </div>
          <p className="text-[9px] text-gray-400">now</p>
        </div>
      </div>

      {/* App header */}
      <div className="px-3 py-2.5 flex items-center justify-between" style={{ background: "#fff" }}>
        <div>
          <p className="text-[10px] font-bold" style={{ fontFamily: "Outfit,sans-serif" }}>Orders</p>
          <p className="text-[9px] text-gray-400">3 today · $136.69</p>
        </div>
        <div className="text-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5F6368" strokeWidth="2.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
        </div>
      </div>

      {/* Order list */}
      <div className="flex-1 px-2 py-1.5 space-y-1.5 overflow-hidden">
        {orders.map((o, i) => (
          <motion.div key={i}
            className="bg-white rounded-xl px-3 py-2.5 flex items-center gap-2"
            style={{ border: `1px solid ${o.statusColor}22` }}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.3, duration: .5, repeat: Infinity, repeatDelay: 3 }}>
            <div className="flex-1">
              <p className="text-[10px] font-semibold text-gray-800">{o.name}</p>
              <p className="text-[9px] text-gray-400">{o.id}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold" style={{ color: "#4D7C0F" }}>{o.total}</p>
              <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full"
                style={{ background: `${o.statusColor}18`, color: o.statusColor }}>
                {o.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats bar */}
      <div className="flex items-center justify-around px-3 py-2.5 border-t border-gray-100 mt-auto" style={{ background: "#fff" }}>
        {[
          { label: "Orders", value: "3", color: "#65A30D", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg> },
          { label: "Revenue", value: "$136.69", color: "#4D7C0F", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg> },
          { label: "Shipped", value: "1", color: "#A3E635", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="1" y="3" width="15" height="13" /><polyline points="16 8 20 8 23 11 23 16 16 16" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg> },
        ].map((s, i) => (
          <div key={i} className="text-center flex flex-col items-center">
            <div style={{ color: s.color }}>{s.icon}</div>
            <p className="text-[10px] font-bold mt-1 leading-none">{s.value}</p>
            <p className="text-[8px] text-gray-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CENTRAL 3D PHONE / BROWSER MOCKUP
// ─────────────────────────────────────────────────────────────────────────────
function PhoneMockup({ scrollYProgress, activeStage }) {
  // Stage 2: phone does a 360° rotateY flip
  const rawRotateY = useTransform(scrollYProgress, [0.25, 0.52], [0, 360]);
  const rotateY = useSpring(rawRotateY, { stiffness: 60, damping: 20 });

  // Stage 3: morph phone → browser shape
  const phoneW = useTransform(scrollYProgress, [0.48, 0.58], [260, 380]);
  const phoneH = useTransform(scrollYProgress, [0.48, 0.58], [520, 300]);
  const phoneR = useTransform(scrollYProgress, [0.48, 0.58], [40, 10]);
  const frameW = useTransform(scrollYProgress, [0.48, 0.58], [4, 2]);

  // Subtle ambient tilt (always on)
  const ambientX = useTransform(scrollYProgress, [0, 1], [8, -8]);

  const screenContent = {
    1: <WhatsAppScreen />,
    2: <SyncScreen />,
    3: <BrowserScreen />,
    4: <OrderDashboard />,
  }[activeStage] ?? <WhatsAppScreen />;

  return (
    <div style={{ perspective: 1200 }} className="flex items-center justify-center">
      <div className="float-anim phone-shadow">
        <motion.div
          style={{
            width: phoneW,
            height: phoneH,
            borderRadius: phoneR,
            borderWidth: frameW,
            rotateY,
            rotateX: ambientX,
            transformStyle: "preserve-3d",
            borderStyle: "solid",
            borderColor: activeStage === 3 ? "#D1D1D6" : "#A3E63522",
            backgroundColor: "#000",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Phone notch (visible only on phone shape) */}
          {activeStage !== 3 && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10"
              style={{ width: 80, height: 24, background: "#000", borderRadius: "0 0 18px 18px" }} />
          )}

          {/* Browser top bar for Stage 3 */}
          {activeStage === 3 && (
            <div className="absolute top-0 left-0 right-0 h-6 z-10 flex items-center"
              style={{ background: "#EFEFEF", borderBottom: "1px solid #ddd" }}>
              <div className="flex gap-1 pl-2">
                {["#FF5F57", "#FFBD2E", "#28C840"].map(c => (
                  <div key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />
                ))}
              </div>
            </div>
          )}

          {/* Screen */}
          <div className="absolute inset-0" style={{ top: activeStage === 3 ? 24 : 0, borderRadius: "inherit" }}>
            <AnimatePresence>
              <motion.div key={activeStage} className="w-full h-full overflow-hidden"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}>
                {screenContent}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Home indicator */}
          {activeStage !== 3 && (
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2"
              style={{ width: 100, height: 4, background: "rgba(255,255,255,.28)", borderRadius: 2 }} />
          )}

          {/* Gloss overlay */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(135deg, rgba(255,255,255,.06) 0%, transparent 60%)" }} />
        </motion.div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STAGE CAPTION (left side text in scroll narrative)
// ─────────────────────────────────────────────────────────────────────────────
function StageCaption({ stage, opacity, y }) {
  return (
    <motion.div style={{ opacity, y, position: "absolute", inset: 0 }}
      className="flex flex-col justify-center px-6 md:px-16 pointer-events-none">
      {/* Stage label */}
      <div className="flex items-center gap-3 mb-5 border-b border-gray-100 pb-5">
        <span className="text-sm font-bold tracking-widest" style={{ fontFamily: "DM Mono, monospace", color: stage.accent }}>
          {stage.number}
        </span>
        <div className="h-px flex-1 max-w-8" style={{ background: stage.accent, opacity: .5 }} />
        <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: stage.accent }}>
          {stage.label}
        </span>
      </div>

      {/* Headline */}
      <h2 className="font-display mb-4"
        style={{ fontFamily: "Outfit, sans-serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.02em", color: "#1D1D1F" }}>
        {stage.title}
      </h2>

      {/* Subtitle */}
      <p className="mb-8" style={{ fontSize: "clamp(15px,1.6vw,18px)", color: "#6E6E73", lineHeight: 1.65, maxWidth: 400, fontWeight: 300 }}>
        {stage.subtitle}
      </p>

      {/* Feature pills */}
      <div className="flex flex-wrap gap-2">
        {stage.features.map((f) => (
          <span key={f} className="text-xs font-semibold px-3 py-1.5 rounded-full"
            style={{ background: stage.accentBg, color: stage.accent, border: `1px solid ${stage.accent}28` }}>
            {f}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SCROLL NARRATIVE (500vh sticky section)
// ─────────────────────────────────────────────────────────────────────────────
function ScrollNarrative() {
  const containerRef = useRef(null);
  const [activeStage, setActiveStage] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v < 0.25) setActiveStage(1);
    else if (v < 0.5) setActiveStage(2);
    else if (v < 0.75) setActiveStage(3);
    else setActiveStage(4);
  });

  // Caption opacities + Y offsets (Continuous, no gaps)
  const s1Opa = useTransform(scrollYProgress, [0, 0.20, 0.25], [1, 1, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.20, 0.25], [0, 0, -30]);

  const s2Opa = useTransform(scrollYProgress, [0.25, 0.30, 0.45, 0.50], [0, 1, 1, 0]);
  const s2Y = useTransform(scrollYProgress, [0.25, 0.30, 0.45, 0.50], [30, 0, 0, -30]);

  const s3Opa = useTransform(scrollYProgress, [0.50, 0.55, 0.70, 0.75], [0, 1, 1, 0]);
  const s3Y = useTransform(scrollYProgress, [0.50, 0.55, 0.70, 0.75], [30, 0, 0, -30]);

  const s4Opa = useTransform(scrollYProgress, [0.75, 0.80, 0.95, 1.00], [0, 1, 1, 0]);
  const s4Y = useTransform(scrollYProgress, [0.75, 0.80, 0.95, 1.00], [30, 0, 0, -30]);

  const captions = [
    { stage: STAGES[0], opacity: s1Opa, y: s1Y },
    { stage: STAGES[1], opacity: s2Opa, y: s2Y },
    { stage: STAGES[2], opacity: s3Opa, y: s3Y },
    { stage: STAGES[3], opacity: s4Opa, y: s4Y },
  ];

  return (
    <div ref={containerRef} style={{ height: "500vh", position: "relative" }}>
      {/* Sticky container */}
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}
        className="flex items-stretch">

        {/* Ambient background */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 60% 60% at 80% 50%, ${STAGES[activeStage - 1].accentBg} 0%, transparent 70%)`,
            transition: "background 1s ease",
          }} />

        {/* Left panel — captions */}
        <div className="flex-1 relative flex flex-col justify-center min-w-0">
          {captions.map(({ stage, opacity, y }, i) => (
            <StageCaption key={i} stage={stage} opacity={opacity} y={y} />
          ))}
        </div>

        {/* Divider line */}
        <div className="hidden md:block w-px self-stretch my-16" style={{ background: "linear-gradient(to bottom, transparent, #D1D1D6 20%, #D1D1D6 80%, transparent)" }} />

        {/* Right panel — phone mockup */}
        <div className="flex-1 flex items-center justify-center relative" style={{ minWidth: 0 }}>
          <PhoneMockup scrollYProgress={scrollYProgress} activeStage={activeStage} />
        </div>

        {/* Stage dots (right edge) */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-10">
          {STAGES.map((s, i) => (
            <motion.div key={i}
              className="rounded-full transition-all duration-500"
              style={{
                width: activeStage === i + 1 ? 8 : 6,
                height: activeStage === i + 1 ? 28 : 6,
                background: activeStage === i + 1 ? s.accent : "#C7C7CC",
                transition: "all .4s cubic-bezier(.4,0,.2,1)",
              }}
            />
          ))}
        </div>

        {/* Scroll indicator (fades out after stage 1) */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ opacity: useTransform(scrollYProgress, [0, 0.15], [1, 0]) }}>
          <p className="text-xs tracking-widest uppercase" style={{ color: "#6E6E73" }}>Scroll</p>
          <motion.div className="w-px h-8" style={{ background: "linear-gradient(to bottom, #6E6E73, transparent)" }}
            animate={{ scaleY: [0, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
        </motion.div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-xl shadow-sm py-2" : "bg-transparent py-4"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <Logo size={32} />
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: "-.01em" }}>
            Snap<span className="text-gradient">Catalog</span>
          </span>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Features", href: "#features" },
            { label: "How it works", href: "#how-it-works" },
            { label: "Demo", href: "#demo" }
          ].map(l => (
            <a key={l.label} href={l.href} className="text-sm font-medium transition-colors"
              style={{ color: "#6E6E73" }}
              onMouseEnter={e => e.target.style.color = "#1D1D1F"}
              onMouseLeave={e => e.target.style.color = "#6E6E73"}>
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a href="mailto:snapcatalog@outlook.com"
          className="px-6 py-2.5 bg-[#A3E635] rounded-full text-sm font-bold text-black transition-all hover:shadow-lg">
          Get Started
        </a>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center px-6 overflow-hidden"
      style={{ minHeight: "100vh", paddingTop: 80, paddingBottom: 60 }}>

      {/* Mesh gradient background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(163,230,53,.15) 0%, transparent 70%)",
        }} />

      {/* Eyebrow */}
      <motion.div className="flex items-center gap-2 px-4 py-2 rounded-full mb-7"
        style={{ background: "#F8F9FA", border: "1px solid #DADCE0" }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
        <div className="w-2 h-2 rounded-full bg-[#A3E635] status-pulse" />
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F6368]">
          WhatsApp → Catalog Instantly
        </span>
      </motion.div>

      {/* Main headline */}
      <motion.h1
        className="text-gradient mb-7"
        style={{ fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1.1, fontSize: "clamp(48px, 9vw, 104px)" }}
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .1 }}>
        Your Catalog.<br />
        <span style={{ color: "#202124" }}>Anywhere.</span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p style={{ fontSize: "clamp(18px, 2.4vw, 24px)", color: "#5F6368", maxWidth: 600, lineHeight: 1.5, fontWeight: 400, marginBottom: 48 }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .2 }}>
        Turn WhatsApp photos into a professional web catalog in one tap.
        Zero code. Pure speed.
      </motion.p>

      {/* CTAs */}
      <motion.div className="flex flex-col sm:flex-row gap-4 items-center"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .3 }}>
        <a href="mailto:snapcatalog@outlook.com"
          className="px-10 py-5 rounded-full font-bold text-black transition-all bg-[#A3E635] hover:shadow-2xl hover:scale-[1.02]">
          Start Free Trial
        </a>
        <a href="#demo" className="px-10 py-5 rounded-full font-bold transition-all border border-[#DADCE0] text-[#202124] hover:bg-[#F8F9FA]">
          Watch Demo
        </a>
      </motion.div>

      {/* Trust signal */}
      <motion.p className="mt-12 text-[10px] font-bold tracking-widest text-[#9AA0A6] uppercase"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>
        TRUSTED BY 2,000+ SELLERS WORLDWIDE
      </motion.p>

      {/* Scroll cue */}
      <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <div className="w-6 h-9 rounded-full border-2 flex justify-center pt-1.5"
          style={{ borderColor: "#C7C7CC" }}>
          <motion.div className="w-1 h-2 rounded-full" style={{ background: "#C7C7CC" }}
            animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} />
        </div>
      </motion.div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// WORKFLOW LABEL (between hero and narrative)
// ─────────────────────────────────────────────────────────────────────────────
function WorkflowLabel() {
  return (
    <div id="how-it-works" className="flex flex-col items-center py-16 px-6">
      <span className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "#6E6E73" }}>
        The Circular Workflow
      </span>
      <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "clamp(24px,4vw,36px)", letterSpacing: "-.02em", textAlign: "center", color: "#1D1D1F" }}>
        Scroll through the <span className="text-gradient">journey</span>
      </h2>
      <div className="flex items-center gap-3 mt-6">
        {STAGES.map((s, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: s.accent }} />
              <span className="text-xs font-medium" style={{ color: s.accent }}>{s.label}</span>
            </div>
            {i < 3 && <div className="w-6 h-px" style={{ background: "#D1D1D6" }} />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FEATURES GRID
// ─────────────────────────────────────────────────────────────────────────────
function FeaturesGrid() {
  return (
    <motion.section
      id="features"
      className="py-32 bg-white relative overflow-hidden border-t border-gray-100"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-semibold tracking-widest uppercase mb-4 block" style={{ color: "#6E6E73" }}>
            Everything you need
          </span>
          <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: "clamp(28px,4.5vw,48px)", letterSpacing: "-.03em", color: "#1D1D1F" }}>
            Built for Shops and Small Enterprises.<br />
            <span className="text-gradient">Designed for growth.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((f, i) => (
            <GlassCard key={i} className="hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: f.bg }}>
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "Outfit, sans-serif" }}>{f.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{f.desc}</p>
              <div className="flex items-center text-sm font-bold" style={{ color: f.color }}>
                Learn more <svg className="ml-1" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STATS SECTION (Social Proof)
// ─────────────────────────────────────────────────────────────────────────────
function StatsSection() {
  const stats = [
    { label: "Active Stores", value: "24,000+", icon: "🏪", color: "#65A30D" },
    { label: "Orders Monthly", value: "1.2M", icon: "📈", color: "#65A30D" },
    { label: "WhatsApp Syncs", value: "85M+", icon: "📱", color: "#65A30D" },
    { label: "Business Revenue", value: "$50M+", icon: "💰", color: "#65A30D" },
  ];

  return (
    <section className="py-24 bg-[#F8F9FA] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl mb-4 grayscale opacity-80">{s.icon}</div>
              <p className="text-3xl font-bold font-display text-gray-900" style={{ color: s.color }}>{s.value}</p>
              <p className="text-sm font-medium text-gray-500 mt-1 uppercase tracking-wider">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DEMO SECTION
// ─────────────────────────────────────────────────────────────────────────────
function DemoSection() {
  const demoUrl = import.meta.env.VITE_YOUTUBE_EMBED_URL || "https://www.youtube.com/embed/dQw4w9WgXcQ";
  return (
    <section id="demo" className="py-32 bg-[#F8F9FA] border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-semibold tracking-widest uppercase mb-4 block" style={{ color: "#6E6E73" }}>Product Tour</span>
          <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: "clamp(28px,4.5vw,48px)", letterSpacing: "-.03em", color: "#1D1D1F" }}>
            See SnapCatalog in <span className="text-gradient">Action</span>
          </h2>
          <p className="text-gray-600 mt-4">Witness how effortlessly you can transform your WhatsApp photos into a professional store.</p>
        </motion.div>
        
        <motion.div 
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
          <div className="relative w-full max-w-[320px] aspect-[9/16] rounded-[40px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] ring-[12px] ring-gray-900 bg-black">
            <iframe 
              className="absolute inset-0 w-full h-full"
              src={demoUrl} 
              title="SnapCatalog Demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CTA SECTION
// ─────────────────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="py-24 px-6 flex justify-center">
      <div className="relative max-w-2xl w-full rounded-3xl overflow-hidden text-center px-10 py-16"
        style={{ background: "linear-gradient(135deg, #A3E635 0%, #4D7C0F 100%)" }}>
        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-[.04]"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundSize: "256px" }} />
        <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "rgba(255,255,255,.65)" }}>
          Get started today
        </p>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(28px,5vw,44px)", color: "#fff", letterSpacing: "-.03em", marginBottom: 16 }}>
          Ready to transform<br />your catalog?
        </h2>
        <p className="mb-8" style={{ color: "rgba(0,0,0,.75)", fontSize: 17, fontWeight: 500, lineHeight: 1.65 }}>
          Join hundreds of sellers who turned their WhatsApp groups into professional storefronts.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="mailto:snapcatalog@outlook.com"
            className="px-7 py-3.5 rounded-full font-bold text-sm transition-all"
            style={{ background: "#000", color: "#fff", boxShadow: "0 4px 20px rgba(0,0,0,.12)" }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
            Contact Sales →
          </a>
          <a href="mailto:snapcatalog@outlook.com"
            className="px-7 py-3.5 rounded-full font-bold text-sm text-black transition-all"
            style={{ background: "rgba(255,255,255,.25)", border: "1px solid rgba(0,0,0,.15)" }}>
            snapcatalog@outlook.com
          </a>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t px-6 md:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-4"
      style={{ borderColor: "rgba(0,0,0,.06)", color: "#6E6E73" }}>
      <div className="flex items-center gap-2">
        <Logo size={28} />
        <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14 }}>
          Snap<span className="text-gradient">Catalog</span>
        </span>
      </div>
      <p className="text-xs" style={{ letterSpacing: ".02em" }}>
        © 2025 SnapCatalog · Made with ♥ for Modern Enterprises
      </p>
      <a href="mailto:snapcatalog@outlook.com" className="text-xs transition-colors font-bold"
        style={{ color: "#4D7C0F" }}>
        snapcatalog@outlook.com
      </a>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STICKY CONTACT CTA (glows at Stage 4)
// ─────────────────────────────────────────────────────────────────────────────
function StickyCTA() {
  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight;
      const y = window.scrollY;
      setVisible(y > vh * 0.8);
      // Compute stage from scroll (Hero=100vh, Narrative=500vh)
      const narrativeStart = vh + 200; // Account for WorkflowLabel
      const narrativeEnd = vh + 200 + (vh * 5);
      const pct = Math.max(0, Math.min(1, (y - narrativeStart) / (narrativeEnd - narrativeStart)));
      if (pct < 0.25) setStage(1);
      else if (pct < 0.5) setStage(2);
      else if (pct < 0.75) setStage(3);
      else setStage(4);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isGlowing = stage === 4;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-8 right-6 z-50"
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}>
          <a href="mailto:snapcatalog@outlook.com"
            className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-black transition-all duration-700 ${isGlowing ? "cta-glow" : ""}`}
            style={{
              background: isGlowing
                ? "#A3E635"
                : "#000",
              color: isGlowing ? "#000" : "#fff",
              boxShadow: isGlowing ? "0 8px 24px rgba(163,230,53,.4)" : "none",
            }}>
            <span className="text-base">
              {isGlowing ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2L11 13" /><polyline points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
              )}
            </span>
            <span>{isGlowing ? "Contact Sales" : "Get in Touch"}</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <GlobalStyles />
      <Navbar />
      <Hero />
      <WorkflowLabel />
      <ScrollNarrative />
      <DemoSection />
      <FeaturesGrid />
      <StatsSection />
      <CTASection />
      <Footer />
      <StickyCTA />
      <ScrollToTop />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SCROLL TO TOP COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 800);
    window.addEventListener("scroll", toggle);
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-6 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center z-[110] border border-gray-100"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#65A30D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 15l-6-6-6 6" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
