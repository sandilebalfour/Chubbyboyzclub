"use client";

import { Pacifico } from "next/font/google";
import { useState, useMemo, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const cursive = Pacifico({ weight: "400", subsets: ["latin"] });

// ===== BURGER LOGO =====
function BurgerLogo({ size = 52 }: { size?: number }) {
  return (
    <span className="rounded-full bg-[#D92D20] flex items-center justify-center shrink-0 overflow-hidden" style={{ width: size, height: size }}>
      <svg viewBox="0 0 64 64" width={size * 0.72} height={size * 0.72} fill="none" aria-label="Burger cart">
        <path d="M10 26 C10 16 20 10 32 10 C44 10 54 16 54 26 L10 26 Z" fill="#FFC93C" />
        <circle cx="22" cy="18" r="1.8" fill="#fff" />
        <circle cx="32" cy="15" r="1.8" fill="#fff" />
        <circle cx="42" cy="18" r="1.8" fill="#fff" />
        <circle cx="27" cy="21" r="1.5" fill="#fff" />
        <circle cx="37" cy="21" r="1.5" fill="#fff" />
        <path d="M8 30 Q32 36 56 30 Q56 34 54 34 L10 34 Q8 34 8 30 Z" fill="#7AC142" />
        <path d="M8 37 Q32 43 56 37 L56 40 Q56 43 52 43 L12 43 Q8 43 8 40 Z" fill="#D92D20" />
        <rect x="9" y="46" width="46" height="5" rx="2.5" fill="#8B4513" />
        <path d="M10 54 Q32 60 54 54 L54 56 Q54 59 50 59 L14 59 Q10 59 10 56 Z" fill="#FFC93C" />
      </svg>
    </span>
  );
}

const MENU_FRAMES = [
  {
    title: "Smash Burgers",
    tag: "01 / BURGERS",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Single Smash", desc: "Single smashed patty, cheese, pickles, house sauce", price: 90 },
      { name: "Double Smash", desc: "Double smashed patty, double cheese, crispy onions", price: 130 },
      { name: "Chubby Boyz Special", desc: "Double smash, bacon, cheese sauce, jalapeño", price: 155 },
    ],
  },
  {
    title: "Combos",
    tag: "02 / COMBOS",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Burger + Chips Combo", desc: "Single smash + crispy chips + cold drink", price: 130 },
      { name: "Double + Chips Combo", desc: "Double smash + saucy chips + cold drink", price: 170 },
      { name: "Chubby Feast for 2", desc: "2 double smash + 2 loaded fries + 2 drinks", price: 290 },
    ],
  },
  {
    title: "Kotas",
    tag: "03 / KOTAS",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Classic Kota", desc: "Polony, chips, cheese, salad, house sauce, quarter loaf", price: 65 },
      { name: "Chicken Kota", desc: "Grilled chicken strips, chips, cheese, salad, peri sauce", price: 85 },
      { name: "Beef Kota", desc: "Beef strips, chips, cheese, onions, peppers, steak sauce", price: 95 },
      { name: "Chubby Loaded Kota", desc: "Double meat, double cheese, loaded chips, extra sauce", price: 115 },
    ],
  },
  {
    title: "Meat",
    tag: "04 / MEAT",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "BBQ Wings (4pc)", desc: "Smoky BBQ glazed wings, house sauce, chips on side", price: 70 },
      { name: "BBQ Wings (6pc)", desc: "Smoky BBQ glazed wings, house sauce, chips on side", price: 95 },
      { name: "Peri-Peri Wings (4pc)", desc: "Flame-grilled peri-peri wings, extra heat, lemon wedge", price: 80 },
      { name: "Peri-Peri Wings (6pc)", desc: "Flame-grilled peri-peri wings, extra heat, lemon wedge", price: 105 },
      { name: "Honey Mustard Wings (4pc)", desc: "Crispy wings tossed in honey mustard, sesame", price: 80 },
      { name: "Honey Mustard Wings (6pc)", desc: "Crispy wings tossed in honey mustard, sesame", price: 105 },
    ],
  },
  {
    title: "Loaded Fries",
    tag: "05 / LOADED FRIES",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Crispy Chips", desc: "Golden crispy chips, salt & vinegar", price: 35 },
      { name: "Saucy Chips", desc: "Chips drowned in cheese + house sauce", price: 55 },
      { name: "Loaded Cheese Fries", desc: "Chips, cheese sauce, mince, jalapeño, extra sauce", price: 75 },
    ],
  },
  {
    title: "Gatsby",
    tag: "06 / GATSBY",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Classic Gatsby", desc: "Polony, chips, cheese, salad, house sauce, footlong roll", price: 85 },
      { name: "Chicken Gatsby", desc: "Grilled chicken strips, chips, cheese, salad, peri sauce", price: 110 },
      { name: "Steak Gatsby", desc: "Beef strips, chips, cheese, onions, peppers, steak sauce", price: 130 },
    ],
  },
];

type CartItem = { name: string; price: number; category: string; image: string; qty: number };

function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
      {children}
    </div>
  );
}

function MenuPageInner() {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [maxPrice, setMaxPrice] = useState(300);
  const [sort, setSort] = useState("featured");

  // ===== READ ?cat= FROM HOME PAGE =====
  const searchParams = useSearchParams();
  const catFromUrl = searchParams.get("cat");

  useEffect(() => {
    if (catFromUrl && MENU_FRAMES.some((f) => f.title === catFromUrl)) {
      setFilterCat(catFromUrl);
      setTimeout(() => {
        document.getElementById("menu-frames")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [catFromUrl]);

  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 10) setShowNav(true);
      else if (currentY > lastScrollY) setShowNav(false);
      else setShowNav(true);
      setLastScrollY(currentY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [pickupTime, setPickupTime] = useState("ASAP - 20 mins");

  const addToCart = (name: string, price: number, category: string, image: string) => {
    setCart((prev) => {
      const found = prev.find((i) => i.name === name);
      if (found) return prev.map((i) => i.name === name ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { name, price, category, image, qty: 1 }];
    });
  };
  const removeFromCart = (name: string) => setCart((prev) => prev.filter((i) => i.name !== name));
  const changeQty = (name: string, delta: number) => setCart((prev) => prev.map((i) => i.name === name ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter((i) => i.qty > 0));

  const total = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);
  const count = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);

  const visibleFrames = MENU_FRAMES.map((f) => {
    let items = f.items.filter((it) => {
      if (it.price > maxPrice) return false;
      if (search && !`${it.name} ${it.desc} ${f.title}`.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
    if (sort === "low") items = [...items].sort((a, b) => a.price - b.price);
    if (sort === "high") items = [...items].sort((a, b) => b.price - a.price);
    return { ...f, items };
  }).filter((f) => {
    if (filterCat !== "All" && f.title !== filterCat) return false;
    return f.items.length > 0;
  });

  const checkoutWhatsApp = () => {
    const lines = cart.map((i) => `• ${i.qty}x ${i.name} - R${i.price * i.qty}`).join("\n");
    const msg = `Hi Chubby Boyz! New COLLECTION order:\n\n${lines}\n\nTOTAL: R${total}\nName: ${customerName || " - "}\nPickup: ${pickupTime}\nLocation: 289 Fox St, Jeppestown, Johannesburg, 2043`;
    window.open(`https://wa.me/27683893233?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#FFFEF9] text-[#1A1A1A]">
      {/* ===== NAVBAR ===== */}
      <header className={`fixed left-0 right-0 top-0 z-50 bg-[#FFFEF9] transition-transform duration-300 ${showNav ? "translate-y-0" : "-translate-y-full"}`}>
        <div className="flex items-center justify-between border-b-[3px] border-[#D92D20] px-6 py-4 md:px-12 gap-3">
          <Link href="/" className={`${cursive.className} text-[26px] text-[#D92D20] md:text-[32px] shrink-0`}>Chubby Boyz Club</Link>
          <nav className="hidden items-center gap-8 text-[15px] tracking-widest md:flex">
            <Link href="/" className="hover:text-[#D92D20] hover:underline">Home</Link>
            <Link href="/menu" className="text-[#D92D20] underline font-bold">Menu</Link>
            <Link href="/#events" className="hover:text-[#D92D20] hover:underline">Events</Link>
            <Link href="/#contacts" className="hover:text-[#D92D20] hover:underline">Contacts</Link>
            <Link href="/#story" className="hover:text-[#D92D20] hover:underline">Our Story</Link>
            <Link href="/#contacts" className="hover:text-[#D92D20] hover:underline">Location</Link>
          </nav>
          <button onClick={() => setShowCart(true)} className="relative shrink-0" aria-label="Open cart">
            <BurgerLogo size={52} />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white text-[11px] font-black w-[24px] h-[24px] rounded-full flex items-center justify-center border-2 border-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </header>
      <div className="h-[72px] md:h-[78px]" />

      {/* HEADER */}
      <section className="px-6 md:px-12 pt-6 text-center">
        <p className="text-[12px] font-bold tracking-[0.3em] text-[#D92D20]">ORDER FOR COLLECTION • 289 FOX ST</p>
        <h1 className="text-[48px] md:text-[72px] font-black leading-none mt-1">THE MENU</h1>
        <p className="text-black/60 text-sm mt-2">Scroll down. Tap a price to add it. Collect.</p>
        {filterCat !== "All" && (
          <p className="mt-3 inline-block bg-[#D92D20] text-white text-[12px] font-bold tracking-widest px-4 py-2 rounded-full">
            SHOWING: {filterCat.toUpperCase()} • <button onClick={() => setFilterCat("All")} className="underline">SHOW ALL →</button>
          </p>
        )}
      </section>

      {/* FILTERS - NOT STICKY */}
      <div className="bg-[#FFFEF9] border-b border-black/10 px-6 md:px-12 py-3 max-w-[1400px] mx-auto">
        <div className="flex gap-2">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search... Smash, Gatsby, Kota" className="flex-1 border border-black/20 rounded-full px-4 py-3 outline-none focus:border-[#D92D20] text-sm bg-white" />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="border border-black/20 rounded-full px-3 py-3 font-bold text-sm bg-white">
            <option value="featured">Featured</option>
            <option value="low">Low → High</option>
            <option value="high">High → Low</option>
          </select>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 mt-3" style={{ scrollbarWidth: "none" }}>
          {["All", ...MENU_FRAMES.map((f) => f.title)].map((c) => (
            <button key={c} onClick={() => setFilterCat(c)} className={`shrink-0 px-4 py-2 rounded-full text-[12px] font-bold tracking-widest border ${filterCat === c ? "bg-[#D92D20] text-white border-[#D92D20]" : "bg-white border-black/20 text-[#D92D20]"}`}>{c.toUpperCase()}</button>
          ))}
        </div>
        <div className="flex items-center gap-3 mt-2">
          <span className="text-sm font-bold whitespace-nowrap">Max: R{maxPrice}</span>
          <input type="range" min={35} max={300} step={5} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="flex-1 accent-[#D92D20]" />
          <button onClick={() => { setFilterCat("All"); setMaxPrice(300); setSearch(""); }} className="text-sm font-bold underline shrink-0">Clear</button>
        </div>
      </div>

      {/* ===== FRAMES - ONE AFTER THE OTHER, APPEAR ON SCROLL ===== */}
      <section id="menu-frames" className="px-6 md:px-12 py-8 pb-20 max-w-[900px] mx-auto flex flex-col gap-8">
        {visibleFrames.map((frame) => (
          <Reveal key={frame.title}>
            <div className="overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
              <div className="relative aspect-[16/6] w-full overflow-hidden">
                <img src={frame.image} alt={frame.title} className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 bg-[#D92D20] px-3 py-1 text-[10px] font-bold tracking-widest text-white">{frame.tag}</span>
              </div>
              <div className="p-6 md:px-8 md:py-6">
                <h2 className="text-[28px] md:text-[36px] font-black leading-none text-[#D92D20]">{frame.title}</h2>
                <div className="mt-5 flex flex-col gap-5">
                  {frame.items.map((item) => {
                    const inCart = cart.find((c) => c.name === item.name)?.qty || 0;
                    return (
                      <div key={item.name} className="flex items-start justify-between gap-4 border-b border-dashed border-black/10 pb-4 last:border-0 last:pb-0">
                        <div className="flex-1">
                          <p className="text-[16px] font-bold leading-tight">{item.name}</p>
                          <p className="mt-1 text-[13px] leading-relaxed text-black/60">{item.desc}</p>
                          {inCart > 0 && (
                            <div className="mt-2 flex items-center gap-2">
                              <button onClick={() => changeQty(item.name, -1)} className="w-[28px] h-[28px] border border-black/20 rounded-full font-black">-</button>
                              <span className="text-[13px] font-black">{inCart} in cart</span>
                              <button onClick={() => changeQty(item.name, 1)} className="w-[28px] h-[28px] border border-black/20 rounded-full font-black">+</button>
                            </div>
                          )}
                        </div>
                        <button onClick={() => addToCart(item.name, item.price, frame.title, frame.image)} className="shrink-0 bg-[#D92D20] px-4 py-2.5 text-[14px] font-black text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:shadow-lg">
                          R{item.price} +
                        </button>
                      </div>
                    );
                  })}
                </div>
                <button onClick={() => setShowCart(true)} className="mt-6 block w-full bg-[#D92D20] py-3 text-center text-[12px] font-bold tracking-widest text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:shadow-lg">
                  VIEW CART • {count} ITEMS • R{total}
                </button>
              </div>
            </div>
          </Reveal>
        ))}

        {/* ===== ADD MORE - ONLY SHOWS WHEN FILTERED ===== */}
        {filterCat !== "All" && visibleFrames.length > 0 && (
          <div className="rounded-[24px] border-2 border-dashed border-[#D92D20]/40 bg-white p-6 text-center">
            <p className="text-[18px] font-black">Want something else too?</p>
            <p className="mt-1 text-[13px] text-black/60">
              You're only seeing {filterCat}. Add more from Kotas, Combos, Gatsby + more.
            </p>
            <button
              onClick={() => {
                setFilterCat("All");
                setTimeout(() => {
                  document.getElementById("menu-frames")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="mt-4 w-full bg-[#D92D20] py-4 text-[13px] font-black tracking-widest text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:shadow-lg"
            >
              + ADD MORE — SHOW ALL MENU
            </button>
            <button
              onClick={() => setShowCart(true)}
              className="mt-3 w-full border border-black/20 py-3 text-[12px] font-bold tracking-widest"
            >
              VIEW CART • {count} ITEMS • R{total} →
            </button>
          </div>
        )}

        {visibleFrames.length === 0 && (
          <div className="bg-white border border-dashed border-black rounded-[20px] p-8 text-center">
            <p className="font-black">No items match 😭</p>
          </div>
        )}
      </section>

      {/* ===== FOOTER - REAL DETAILS + MAP ===== */}
      <footer id="contacts" className="bg-[#D92D20] text-white">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-6 py-12 md:grid-cols-3 md:px-12">
          <div>
            <p className={`${cursive.className} text-[28px] leading-none`}>Chubby Boyz Club</p>
            <p className="mt-3 text-[12px] font-bold tracking-[0.25em] text-white/80">FOLLOW THE CLUB</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="border border-white/40 px-4 py-2 text-[12px] font-bold tracking-widest">Instagram</a>
              <a href="https://www.tiktok.com/@chubbyboyz_za?_r=1&_t=ZS-96fymcY4277" target="_blank" rel="noreferrer" className="border border-white/40 px-4 py-2 text-[12px] font-bold tracking-widest">TikTok</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="border border-white/40 px-4 py-2 text-[12px] font-bold tracking-widest">Facebook</a>
              <a href="https://wa.me/27683893233" target="_blank" rel="noreferrer" className="border border-white/40 px-4 py-2 text-[12px] font-bold tracking-widest">WhatsApp</a>
            </div>
            <p className="mt-4 text-[13px] text-white/80">@chubbyboyz_za • #ChubbyBoyzClub</p>
          </div>
          <div>
            <p className="text-[12px] font-bold tracking-[0.25em] text-white/80">FIND US</p>
            <a href="https://www.google.com/maps/search/?api=1&query=289+Fox+St+Jeppestown+Johannesburg+2043" target="_blank" rel="noreferrer" className="mt-4 block text-[15px] font-bold leading-relaxed underline decoration-white/40 underline-offset-4 hover:decoration-white">
              289 Fox St, Jeppestown,<br />Johannesburg, 2043 →
            </a>
            <a href="https://www.google.com/maps/search/?api=1&query=289+Fox+St+Jeppestown+Johannesburg+2043" target="_blank" rel="noreferrer" className="mt-4 block overflow-hidden rounded-[16px] border border-white/30">
              <iframe title="Chubby Boyz Club location - 289 Fox St, Jeppestown" src="https://www.google.com/maps?q=289+Fox+St+Jeppestown+Johannesburg+2043&output=embed" className="h-[140px] w-full border-0" loading="lazy" />
            </a>
            <p className="mt-2 text-[11px] tracking-widest text-white/70">TAP MAP FOR DIRECTIONS →</p>
            <p className="mt-3 text-[13px] leading-relaxed text-white/80">
              9:00 AM – 6:00 AM<br />Monday, Friday–Sunday<br /><br />
              9:00 AM – 11:00 PM<br />Tuesday–Thursday
            </p>
          </div>
          <div>
            <p className="text-[12px] font-bold tracking-[0.25em] text-white/80">ORDER FOR COLLECTION</p>
            <a href="tel:+27683893233" className="mt-4 block text-[15px] font-bold">+27 68 389 3233</a>
            <a href="mailto:info@chubbyboyz.co.za" className="mt-1 block text-[13px] text-white/80">info@chubbyboyz.co.za</a>
            <button onClick={() => setShowCart(true)} className="mt-5 inline-block bg-white px-6 py-3 text-[12px] font-bold tracking-widest text-[#D92D20]">
              VIEW CART →
            </button>
          </div>
        </div>
        <div className="border-t border-white/25">
          <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-6 py-4 text-[12px] tracking-widest text-white/80 md:flex-row md:px-12">
            <p>© 2026 CHUBBY BOYZ CLUB • 289 FOX ST</p>
            <p>LOADED KOTAS • SMASH BURGERS • GATSBY</p>
          </div>
        </div>
      </footer>

      {/* FLOATING CART BAR */}
      {count > 0 && (
        <button onClick={() => setShowCart(true)} className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-[340px] z-40 bg-black text-white rounded-full pl-2 pr-5 py-2 flex items-center justify-between shadow-xl">
          <span className="flex items-center gap-3">
            <BurgerLogo size={44} />
            <span className="font-bold text-sm text-left leading-tight">{count} items<br /><span className="text-white/70 font-normal">R{total}</span></span>
          </span>
          <span className="bg-[#D92D20] px-4 py-2 rounded-full text-[12px] font-bold tracking-widest">VIEW CART →</span>
        </button>
      )}

      {/* CART DRAWER */}
      {showCart && (
        <div className="fixed inset-0 z-[60] bg-black/60 flex justify-end" onClick={() => setShowCart(false)}>
          <div className="bg-white w-full max-w-[420px] h-full flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center px-5 py-4 border-b-[3px] border-[#D92D20]">
              <div><h2 className="text-2xl font-black">Your Order</h2><p className="text-xs text-black/60">Collection • 289 Fox St</p></div>
              <button onClick={() => setShowCart(false)} className="w-[40px] h-[40px] bg-black text-white">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="text-center py-12"><BurgerLogo size={72} /><p className="font-black mt-3">Cart is empty</p><p className="text-sm text-black/60">Add some smash burgers!</p></div>
              ) : cart.map((i) => (
                <div key={i.name} className="flex gap-3 py-3 border-b border-dashed border-black/10">
                  <img src={i.image} className="w-[70px] h-[70px] rounded-[12px] object-cover shrink-0" alt={i.name} />
                  <div className="flex-1">
                    <p className="font-black leading-tight text-[15px]">{i.name}</p>
                    <p className="text-xs text-black/60">{i.category} • R{i.price} each</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button onClick={() => changeQty(i.name, -1)} className="w-[30px] h-[30px] border border-black/20 rounded-full font-black">-</button>
                        <span className="font-black text-sm">{i.qty}</span>
                        <button onClick={() => changeQty(i.name, 1)} className="w-[30px] h-[30px] border border-black/20 rounded-full font-black">+</button>
                      </div>
                      <span className="font-black text-[#D92D20]">R{i.price * i.qty}</span>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(i.name)} className="text-black/40 text-lg h-fit">×</button>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="px-5 py-4 border-t border-black/10 space-y-3">
                <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Your name for collection *" className="w-full border border-black/20 rounded-full px-4 py-3 outline-none focus:border-[#D92D20] text-sm" />
                <select value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className="w-full border border-black/20 rounded-full px-4 py-3 text-sm font-bold bg-white">
                  <option>ASAP - 20 mins</option>
                  <option>30 mins</option>
                  <option>1 hour</option>
                  <option>Today - 18:00</option>
                </select>
                <div className="flex justify-between font-black"><span>Total</span><span className="text-[#D92D20]">R{total}</span></div>
                <p className="text-xs text-black/60 text-center">Collection only • No delivery fee • Pay on collection or WhatsApp</p>
                <button onClick={checkoutWhatsApp} className="w-full bg-[#25D366] text-white py-4 rounded-full font-bold tracking-widest text-sm">SEND ORDER ON WHATSAPP →</button>
                <button onClick={() => setCart([])} className="w-full text-sm underline text-black/60">Clear cart</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense>
      <MenuPageInner />
    </Suspense>
  );
}