import { useState, useEffect, useRef } from "react";

const products = [
  {
    id: 1, name: "Laptop", category: "Electronics", price: 60000,
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",
    desc: "Ultra-thin powerhouse for creators",
    tag: "Best Seller", color: "#3b82f6",
  },
  {
    id: 2, name: "Headphones", category: "Electronics", price: 2000,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    desc: "Immersive noise-cancelling audio",
    tag: "Popular", color: "#8b5cf6",
  },
  {
    id: 3, name: "T-shirt", category: "Clothing", price: 800,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
    desc: "Premium 100% organic cotton",
    tag: "New", color: "#10b981",
  },
  {
    id: 4, name: "Shoes", category: "Clothing", price: 2500,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    desc: "Street-ready comfort all day",
    tag: "Trending", color: "#f59e0b",
  },
  {
    id: 5, name: "Coffee Mug", category: "Home", price: 300,
    img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80",
    desc: "Double-walled ceramic warmth",
    tag: "Cozy Pick", color: "#ef4444",
  },
];

const categories = ["All", "Electronics", "Clothing", "Home"];
const categoryIcons = { All: "◈", Electronics: "⚡", Clothing: "✿", Home: "⌂" };

function Particles() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const dots = Array.from({ length: 55 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.4 + 0.1,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0) d.x = canvas.width;
        if (d.x > canvas.width) d.x = 0;
        if (d.y < 0) d.y = canvas.height;
        if (d.y > canvas.height) d.y = 0;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148,163,184,${d.alpha})`;
        ctx.fill();
      });
      dots.forEach((a, i) => {
        dots.slice(i + 1).forEach(b => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(148,163,184,${0.07 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }} />;
}

function ProductCard({ product, index }) {
  const [visible, setVisible] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), index * 120 + 300);
    return () => clearTimeout(t);
  }, [index]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setTilt({ x: dy * -8, y: dx * 8 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? -8 : 0}px)`
          : "translateY(40px) scale(0.95)",
        transition: hovered
          ? "opacity 0.5s, box-shadow 0.3s, transform 0.08s ease-out"
          : "opacity 0.6s ease, transform 0.7s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s",
        background: "rgba(12,17,30,0.85)",
        border: `1px solid ${hovered ? product.color + "55" : "rgba(255,255,255,0.06)"}`,
        borderRadius: "24px", overflow: "hidden", cursor: "pointer",
        boxShadow: hovered ? `0 32px 80px ${product.color}20, 0 0 0 1px ${product.color}15` : "0 4px 30px rgba(0,0,0,0.4)",
        backdropFilter: "blur(20px)",
        position: "relative",
      }}
    >
      {/* Tag badge */}
      <div style={{
        position: "absolute", top: "14px", left: "14px", zIndex: 3,
        background: product.color + "22", border: `1px solid ${product.color}44`,
        color: product.color, fontSize: "10px", fontWeight: "800",
        letterSpacing: "2px", padding: "4px 12px", borderRadius: "100px",
        textTransform: "uppercase", backdropFilter: "blur(10px)",
      }}>{product.tag}</div>

      {/* Image area */}
      <div style={{ height: "210px", overflow: "hidden", position: "relative" }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 2,
          background: "linear-gradient(to bottom, transparent 40%, rgba(12,17,30,0.95) 100%)",
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: product.color + "12", mixBlendMode: "overlay",
        }} />
        <img
          src={product.img} alt={product.name}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transform: hovered ? "scale(1.1)" : "scale(1)",
            transition: "transform 0.7s cubic-bezier(0.4,0,0.2,1)",
            filter: "brightness(0.8) saturate(1.3)",
          }}
        />
      </div>

      {/* Content */}
      <div style={{ padding: "18px 22px 22px" }}>
        <div style={{
          fontSize: "10px", fontWeight: "800", letterSpacing: "3px",
          color: product.color, textTransform: "uppercase", marginBottom: "6px",
        }}>
          {categoryIcons[product.category]} {product.category}
        </div>
        <div style={{
          fontSize: "21px", fontWeight: "900", color: "#f1f5f9",
          marginBottom: "5px", letterSpacing: "-0.5px",
          fontFamily: "'Syne', sans-serif",
        }}>{product.name}</div>
        <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", marginBottom: "18px", lineHeight: 1.6 }}>
          {product.desc}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.18)", letterSpacing: "2px", marginBottom: "3px" }}>PRICE</div>
            <div style={{ fontSize: "23px", fontWeight: "900", color: "#f1f5f9", fontFamily: "'Syne', sans-serif", letterSpacing: "-1px" }}>
              ₹{product.price.toLocaleString()}
            </div>
          </div>
          <button style={{
            background: `linear-gradient(135deg, ${product.color}dd, ${product.color}88)`,
            border: "none", borderRadius: "14px", color: "white",
            fontSize: "11px", fontWeight: "800", padding: "12px 18px",
            cursor: "pointer", letterSpacing: "1px", textTransform: "uppercase",
            boxShadow: `0 8px 24px ${product.color}35`,
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.2s ease",
            fontFamily: "'DM Sans', sans-serif",
          }}>Add to Cart →</button>
        </div>
      </div>

      {/* Glow line bottom */}
      <div style={{
        position: "absolute", bottom: 0, left: "15%", right: "15%", height: "1px",
        background: `linear-gradient(to right, transparent, ${product.color}50, transparent)`,
        opacity: hovered ? 1 : 0, transition: "opacity 0.3s",
      }} />
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [focused, setFocused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => { setTimeout(() => setReady(true), 80); }, []);

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === "All" || p.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#080c18", fontFamily: "'DM Sans', sans-serif", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:ital,wght@0,300;0,400;0,700;0,800;1,300&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: rgba(59,130,246,0.3); }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #080c18; }
        ::-webkit-scrollbar-thumb { background: rgba(59,130,246,0.3); border-radius: 10px; }
        input::placeholder { color: rgba(255,255,255,0.18); }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes pulse-ring { 0%{transform:scale(0.85);opacity:0.8} 100%{transform:scale(2.2);opacity:0} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      <Particles />

      {/* Ambient blobs */}
      <div style={{ position:"fixed", top:"-300px", left:"-300px", width:"700px", height:"700px", background:"radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 65%)", borderRadius:"50%", pointerEvents:"none", zIndex:0, animation:"float 9s ease-in-out infinite" }} />
      <div style={{ position:"fixed", bottom:"-250px", right:"-250px", width:"650px", height:"650px", background:"radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 65%)", borderRadius:"50%", pointerEvents:"none", zIndex:0, animation:"float 11s ease-in-out infinite reverse" }} />
      <div style={{ position:"fixed", top:"40%", right:"-200px", width:"400px", height:"400px", background:"radial-gradient(circle, rgba(16,185,129,0.04) 0%, transparent 65%)", borderRadius:"50%", pointerEvents:"none", zIndex:0 }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "64px 24px 80px", position: "relative", zIndex: 1 }}>

        {/* Hero Header */}
        <div style={{
          textAlign: "center", marginBottom: "64px",
          opacity: ready ? 1 : 0, transform: ready ? "translateY(0)" : "translateY(-24px)",
          transition: "all 0.9s cubic-bezier(0.4,0,0.2,1)",
        }}>
          {/* Animated icon */}
          <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "28px" }}>
            <div style={{
              width: "68px", height: "68px", borderRadius: "50%",
              background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "30px", position: "relative", zIndex: 2,
            }}>🛍️</div>
            <div style={{ position:"absolute", inset:0, borderRadius:"50%", border:"1px dashed rgba(59,130,246,0.18)", animation:"spin-slow 14s linear infinite" }} />
            {[0, 0.9].map((delay, i) => (
              <div key={i} style={{ position:"absolute", inset:0, borderRadius:"50%", border:"1px solid rgba(59,130,246,0.25)", animation:`pulse-ring 2.8s ease-out infinite`, animationDelay:`${delay}s` }} />
            ))}
          </div>

          <p style={{ fontSize:"10px", fontWeight:"800", letterSpacing:"5px", color:"rgba(255,255,255,0.25)", textTransform:"uppercase", marginBottom:"16px" }}>
            ✦ &nbsp; Premium Store 2025 &nbsp; ✦
          </p>

          <h1 style={{ fontFamily:"'Syne', sans-serif", fontWeight:"900", lineHeight:"0.92", letterSpacing:"-3px", marginBottom:"22px" }}>
            <span style={{ display:"block", fontSize:"clamp(46px,8vw,86px)", color:"#f1f5f9" }}>Discover</span>
            <span style={{
              display:"block", fontSize:"clamp(46px,8vw,86px)",
              background:"linear-gradient(135deg,#3b82f6 0%,#8b5cf6 45%,#3b82f6 90%)",
              backgroundSize:"200% auto", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
              animation:"shimmer 4s linear infinite",
            }}>Amazing</span>
            <span style={{ display:"block", fontSize:"clamp(46px,8vw,86px)", color:"#f1f5f9" }}>Products</span>
          </h1>

          <p style={{ color:"rgba(255,255,255,0.28)", fontSize:"15px", fontWeight:"300", letterSpacing:"0.5px", fontStyle:"italic" }}>
            Search · Filter · Explore — all in one place
          </p>
        </div>

        {/* Search Bar */}
        <div style={{
          maxWidth: "580px", margin: "0 auto 28px",
          opacity: ready ? 1 : 0, transition: "opacity 0.8s ease 0.25s",
        }}>
          <div style={{ position: "relative" }}>
            <span style={{ position:"absolute", left:"20px", top:"50%", transform:"translateY(-50%)", fontSize:"16px", opacity:0.35, pointerEvents:"none" }}>🔍</span>
            <input
              type="text"
              placeholder="Search for anything..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              style={{
                width: "100%", padding: "18px 48px 18px 52px",
                background: focused ? "rgba(59,130,246,0.07)" : "rgba(255,255,255,0.03)",
                border: focused ? "1px solid rgba(59,130,246,0.4)" : "1px solid rgba(255,255,255,0.07)",
                borderRadius: "18px", color: "#f1f5f9", fontSize: "15px",
                fontFamily: "'DM Sans', sans-serif", outline: "none",
                transition: "all 0.3s ease", backdropFilter: "blur(20px)",
                boxShadow: focused ? "0 0 0 4px rgba(59,130,246,0.08), 0 20px 60px rgba(59,130,246,0.12)" : "0 4px 28px rgba(0,0,0,0.25)",
              }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{
                position:"absolute", right:"14px", top:"50%", transform:"translateY(-50%)",
                background:"rgba(255,255,255,0.08)", border:"none", borderRadius:"50%",
                width:"30px", height:"30px", color:"rgba(255,255,255,0.45)", cursor:"pointer",
                fontSize:"13px", display:"flex", alignItems:"center", justifyContent:"center",
                transition:"background 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.15)"}
              onMouseLeave={e => e.currentTarget.style.background="rgba(255,255,255,0.08)"}
              >✕</button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div style={{
          display:"flex", gap:"10px", justifyContent:"center", flexWrap:"wrap", marginBottom:"48px",
          opacity: ready ? 1 : 0, transition: "opacity 0.8s ease 0.4s",
        }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} style={{
              padding:"10px 24px", borderRadius:"100px",
              border: selectedCategory === cat ? "1px solid rgba(59,130,246,0.5)" : "1px solid rgba(255,255,255,0.07)",
              background: selectedCategory === cat ? "linear-gradient(135deg,rgba(59,130,246,0.22),rgba(139,92,246,0.14))" : "rgba(255,255,255,0.03)",
              color: selectedCategory === cat ? "#93c5fd" : "rgba(255,255,255,0.32)",
              fontSize:"13px", fontWeight:"700", cursor:"pointer",
              transition:"all 0.25s cubic-bezier(0.4,0,0.2,1)",
              fontFamily:"'DM Sans', sans-serif", letterSpacing:"0.5px",
              boxShadow: selectedCategory === cat ? "0 0 28px rgba(59,130,246,0.14)" : "none",
              backdropFilter:"blur(10px)",
            }}
            onMouseEnter={e => { if(selectedCategory!==cat){e.currentTarget.style.borderColor="rgba(255,255,255,0.15)";e.currentTarget.style.color="rgba(255,255,255,0.6)";} }}
            onMouseLeave={e => { if(selectedCategory!==cat){e.currentTarget.style.borderColor="rgba(255,255,255,0.07)";e.currentTarget.style.color="rgba(255,255,255,0.32)";} }}
            >
              {categoryIcons[cat]} {cat}
            </button>
          ))}
        </div>

        {/* Count */}
        <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"22px" }}>
          <div style={{ width:"4px", height:"16px", borderRadius:"2px", background:"linear-gradient(to bottom,#3b82f6,#8b5cf6)" }} />
          <span style={{ fontSize:"11px", fontWeight:"800", letterSpacing:"3px", color:"rgba(255,255,255,0.18)", textTransform:"uppercase" }}>
            {filtered.length} {filtered.length === 1 ? "Product" : "Products"} Found
          </span>
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:"20px" }}>
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        ) : (
          <div style={{
            textAlign:"center", padding:"100px 20px",
            border:"1px dashed rgba(255,255,255,0.06)", borderRadius:"32px",
            background:"rgba(255,255,255,0.01)",
          }}>
            <div style={{ fontSize:"52px", marginBottom:"20px", display:"inline-block", animation:"float 3s ease-in-out infinite" }}>🔭</div>
            <div style={{ fontSize:"22px", fontWeight:"900", color:"rgba(255,255,255,0.18)", fontFamily:"'Syne',sans-serif", marginBottom:"10px", letterSpacing:"-1px" }}>
              Nothing found
            </div>
            <div style={{ fontSize:"13px", color:"rgba(255,255,255,0.1)", marginBottom:"28px" }}>
              Try a different search or category
            </div>
            <button onClick={() => { setSearch(""); setSelectedCategory("All"); }} style={{
              background:"rgba(59,130,246,0.14)", border:"1px solid rgba(59,130,246,0.3)",
              color:"#93c5fd", padding:"10px 26px", borderRadius:"100px",
              cursor:"pointer", fontSize:"13px", fontWeight:"700",
              fontFamily:"'DM Sans',sans-serif", letterSpacing:"1px",
            }}>Reset Filters</button>
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop:"80px", paddingTop:"28px",
          borderTop:"1px solid rgba(255,255,255,0.04)",
          textAlign:"center", display:"flex", alignItems:"center", justifyContent:"center", gap:"16px",
        }}>
          <div style={{ width:"28px", height:"1px", background:"rgba(255,255,255,0.08)" }} />
          <span style={{ fontSize:"10px", color:"rgba(255,255,255,0.1)", letterSpacing:"3px", textTransform:"uppercase" }}>
            2nd Year Assignment · React · 2025
          </span>
          <div style={{ width:"28px", height:"1px", background:"rgba(255,255,255,0.08)" }} />
        </div>
      </div>
    </div>
  );
}