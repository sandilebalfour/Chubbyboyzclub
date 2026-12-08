"use client";

import { Pacifico } from "next/font/google";
import { useEffect, useState, useRef } from "react";

const cursive = Pacifico({ weight: "400", subsets: ["latin"] });

// ===== BURGER LOGO - DRAWING, NOT A REAL PHOTO =====
function BurgerLogo({ size = 44 }: { size?: number }) {
  return (
    <span className="rounded-full bg-[#D92D20] flex items-center justify-center shrink-0 overflow-hidden" style={{ width: size, height: size }}>
      <svg viewBox="0 0 64 64" width={size * 0.72} height={size * 0.72} fill="none" aria-label="Burger logo">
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
      { name: "Single Smash", desc: "Single smashed patty, cheese, pickles, house sauce", price: "R90" },
      { name: "Double Smash", desc: "Double smashed patty, double cheese, crispy onions", price: "R130" },
      { name: "Chubby Boyz Special", desc: "Double smash, bacon, cheese sauce, jalapeño", price: "R155" },
    ],
  },
  {
    title: "Combos",
    tag: "02 / COMBOS",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Burger + Chips Combo", desc: "Single smash + crispy chips + cold drink", price: "R130" },
      { name: "Double + Chips Combo", desc: "Double smash + saucy chips + cold drink", price: "R170" },
      { name: "Chubby Feast for 2", desc: "2 double smash + 2 loaded fries + 2 drinks", price: "R290" },
    ],
  },
  {
    title: "Meat",
    tag: "03 / MEAT",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "BBQ Wings", desc: "Smoky BBQ glazed wings, house sauce, chips on side", price: "4pc R70 / 6pc R95" },
      { name: "Peri-Peri Wings", desc: "Flame-grilled peri-peri wings, extra heat, lemon wedge", price: "4pc R80 / 6pc R105" },
      { name: "Honey Mustard Wings", desc: "Crispy wings tossed in honey mustard, sesame sprinkle", price: "4pc R80 / 6pc R105" },
    ],
  },
  {
    title: "Loaded Fries",
    tag: "04 / LOADED FRIES",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Crispy Chips", desc: "Golden crispy chips, salt & vinegar", price: "R35" },
      { name: "Saucy Chips", desc: "Chips drowned in cheese + house sauce", price: "R55" },
      { name: "Loaded Cheese Fries", desc: "Chips, cheese sauce, mince, jalapeño, extra sauce", price: "R75" },
    ],
  },
  {
    title: "Gatsby",
    tag: "05 / GATSBY",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=1000&auto=format&fit=crop",
    items: [
      { name: "Classic Gatsby", desc: "Polony, chips, cheese, salad, house sauce, footlong roll", price: "R85" },
      { name: "Chicken Gatsby", desc: "Grilled chicken strips, chips, cheese, salad, peri sauce", price: "R110" },
      { name: "Steak Gatsby", desc: "Beef strips, chips, cheese, onions, peppers, steak sauce", price: "R130" },
    ],
  },
];

const EVENTS = [
  {
    title: "Challenges",
    tag: "EAT. COMPETE. REPEAT.",
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?q=80&w=1000&auto=format&fit=crop",
    desc: "Speed-eat challenges, spice challenges, and big-portion battles. Beat the clock, beat your mates, get your name on the wall.",
    cta: "Take the Challenge",
  },
  {
    title: "Gamer",
    tag: "PULL UP + PLAY",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop",
    desc: "Gaming nights at the club. Bring your crew, run your game, eat good while you play. Controllers in, burgers out.",
    cta: "Join Game Night",
  },
  {
    title: "Hangover Tuesdays",
    tag: "EVERY TUESDAY",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop",
    desc: "The cure is here. Greasy, saucy, loaded comfort food every Tuesday. Come through hungover, leave healed.",
    cta: "Cure It Tuesday",
  },
  {
    title: "Experiences",
    tag: "MORE THAN FOOD",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop",
    desc: "Dine-in vibes, takeaway + collection, catering + pop-ups. Pick how you want to experience the club.",
    cta: "Explore Experiences",
  },
];

export default function Home() {
  const [open, setOpen] = useState(false);
  const [menuIndex, setMenuIndex] = useState(0);
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // ===== SWIPE FOR MOBILE =====
  const touchStartX = useRef<number | null>(null);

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

  const prevFrame = () => setMenuIndex((prev) => (prev === 0 ? MENU_FRAMES.length - 1 : prev - 1));
  const nextFrame = () => setMenuIndex((prev) => (prev === MENU_FRAMES.length - 1 ? 0 : prev + 1));

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { if (diff > 0) nextFrame(); else prevFrame(); }
    touchStartX.current = null;
  };

  const frame = MENU_FRAMES[menuIndex];
  const prev = MENU_FRAMES[(menuIndex - 1 + MENU_FRAMES.length) % MENU_FRAMES.length];
  const next = MENU_FRAMES[(menuIndex + 1) % MENU_FRAMES.length];

  return (
    <div className="min-h-screen bg-[#FFFEF9] text-[#1A1A1A]">
      {/* ===== NAV BAR - MOVES ON SCROLL ===== */}
      <header className={`fixed left-0 right-0 top-0 z-50 bg-[#FFFEF9] transition-transform duration-300 ${showNav ? "translate-y-0" : "-translate-y-full"}`}>
        <div className="flex items-center justify-between border-b-[3px] border-[#D92D20] px-6 py-4 md:px-12 gap-3">
          <a href="#" className={`${cursive.className} text-[26px] text-[#D92D20] md:text-[32px] shrink-0`}>
            Chubby Boyz Club
          </a>

          <nav className="hidden items-center gap-8 text-[15px] tracking-widest md:flex">
            <a href="#" className="hover:text-[#D92D20] hover:underline">Home</a>
            <a href="#menu" className="hover:text-[#D92D20] hover:underline">Menu</a>
            <a href="#events" className="hover:text-[#D92D20] hover:underline">Events</a>
            <a href="#contacts" className="hover:text-[#D92D20] hover:underline">Contacts</a>
            <a href="#story" className="hover:text-[#D92D20] hover:underline">Our Story</a>
            <a href="#contacts" className="hover:text-[#D92D20] hover:underline">Location</a>
          </nav>

          <div className="flex items-center gap-3">
            <a href="/menu" aria-label="Go to menu">
              <BurgerLogo size={44} />
            </a>
            <button onClick={() => setOpen(!open)} className="text-2xl md:hidden">
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {open && (
          <nav className="flex flex-col gap-3 border-b-[3px] border-[#D92D20] bg-[#FFFEF9] px-6 py-4 text-[15px] tracking-widest md:hidden">
            <a href="#" onClick={() => setOpen(false)}>Home</a>
            <a href="#menu" onClick={() => setOpen(false)}>Menu</a>
            <a href="#events" onClick={() => setOpen(false)}>Events</a>
            <a href="#contacts" onClick={() => setOpen(false)}>Contacts</a>
            <a href="#story" onClick={() => setOpen(false)}>Our Story</a>
            <a href="#contacts" onClick={() => setOpen(false)}>Location</a>
          </nav>
        )}
      </header>

      <div className="h-[72px] md:h-[78px]" />

      {/* ===== MAIN HERO ===== */}
      <section className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-6 py-6 md:grid-cols-2 md:px-12 md:py-10">
        <div className="order-2 md:order-1">
          <h1 className="mt-3 text-[58px] font-black leading-[0.9] text-[#D92D20] md:text-[88px]">
            Loaded<br />Kotas<br />Juicy Smash<br />Burgers
          </h1>
          <p className="mt-6 max-w-[420px] text-[15px] leading-relaxed text-[#D92D20]/80">
            Chubby Boyz is bringing bold street-food energy to Maboneng Lifestyle Centre with loaded kotas, juicy smash burgers, crispy chips, saucy bites, and portions made for serious cravings.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#menu" className="inline-block border border-black/20 bg-white px-7 py-3 text-[14px] tracking-widest text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:text-white hover:shadow-lg">
              Explore Menu
            </a>
            <a href="/menu" className="inline-block bg-[#D92D20] px-7 py-3 text-[14px] font-bold tracking-widest text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:shadow-lg">
              Order for Collection
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="mt-4 aspect-square w-full overflow-hidden bg-[#F5F5F5]">
              <img src="https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=1000&auto=format&fit=crop" alt="Saucy loaded chips dripping with cheese sauce" className="h-full w-full object-cover" />
            </div>
            <div className="aspect-square w-full overflow-hidden bg-[#F5F5F5] md:mt-10">
              <img src="https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=800&auto=format&fit=crop" alt="Smash Burger 2" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="mt-4 aspect-[16/8] w-full overflow-hidden bg-[#F5F5F5]">
            <img src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1000&auto=format&fit=crop" alt="Saucy loaded chips with cheese and sauce" className="h-full w-full object-cover" />
          </div>
          <p className="mt-2 text-center text-[11px] font-bold tracking-widest text-[#D92D20]">
            SAUCY CHIPS • SMASH BURGER • LOADED KOTA
          </p>
        </div>
      </section>

      {/* ===== BIG BOTTOM TEXT + RED LINE ===== */}
      <section className="px-6 pb-10 pt-2 text-center md:px-12">
        <h2 className="text-[54px] font-black leading-none text-[#D92D20] md:text-[130px] md:tracking-tight">
          EXPLORE MABONENG
        </h2>
        <div className="mx-auto mt-6 h-[3px] w-full max-w-[1400px] bg-[#D92D20]" />
      </section>

      {/* ===== MENU CAROUSEL ===== */}
      <section id="menu" className="scroll-mt-24 overflow-hidden pb-20">
        <div className="px-6 text-center md:px-12">
          <p className="text-[12px] font-bold tracking-[0.3em] text-[#D92D20]">CHUBBY BOYZ CLUB • MABONENG</p>
          <h2 className="mt-2 text-[42px] font-black leading-none md:text-[64px]">THE MENU</h2>
          <p className="mt-2 text-[12px] tracking-widest text-black/50 lg:hidden">SWIPE OR TAP THE BLURRED CARD →</p>
        </div>

        {/* ============ MOBILE: 1 FOCUSED + 1 BLURRED PEEKING - NO ARROWS ON PRICES ============ */}
        <div className="mt-8 lg:hidden">
          <div
            className="flex items-stretch gap-3 pl-4 pr-0 overflow-hidden touch-pan-y"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {/* FOCUSED CARD */}
            <div className="w-[82%] shrink-0 overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
              <div className="relative aspect-[16/6] w-full overflow-hidden">
                <img key={frame.image} src={frame.image} alt={frame.title} className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 bg-[#D92D20] px-3 py-1 text-[10px] font-bold tracking-widest text-white">{frame.tag}</span>
              </div>
              <div className="p-5">
                <h3 className="text-[26px] font-black leading-none text-[#D92D20]">{frame.title}</h3>
                <div className="mt-4 flex flex-col gap-4">
                  {frame.items.map((item) => (
                    <div key={item.name} className="flex items-start justify-between gap-3 border-b border-dashed border-black/10 pb-3 last:border-0 last:pb-0">
                      <div><p className="text-[15px] font-bold">{item.name}</p><p className="mt-1 text-[13px] leading-relaxed text-black/60">{item.desc}</p></div>
                      <p className="shrink-0 text-right text-[14px] font-black leading-tight text-[#D92D20]">{item.price}</p>
                    </div>
                  ))}
                </div>
                {/* ORDER GOES TO THAT CATEGORY ON MENU PAGE */}
                <a href={`/menu?cat=${encodeURIComponent(frame.title)}`} className="mt-5 block bg-[#D92D20] py-3 text-center text-[12px] font-bold tracking-widest text-white active:bg-black">
                  ORDER THIS FOR COLLECTION
                </a>
              </div>
            </div>

            {/* NEXT BLURRED CARD - TAP IT TO GO NEXT, ARROW LIVES HERE */}
            <button onClick={nextFrame} className="relative w-[18%] min-w-[64px] shrink-0 overflow-hidden rounded-l-[24px] border-y border-l border-black/10 bg-white text-left opacity-60 blur-[2px]">
              <div className="relative aspect-[16/6] w-full overflow-hidden">
                <img src={next.image} alt={next.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-2">
                <p className="text-[12px] font-black leading-tight text-[#D92D20]">{next.title}</p>
              </div>
              {/* ARROW ON BLURRED CARD, NOT ON PRICES */}
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#D92D20] text-[20px] font-bold text-white shadow-lg">→</span>
            </button>
          </div>

          {/* ARROWS BELOW ON MOBILE - NOT ON TOP OF CARD */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <button onClick={prevFrame} aria-label="Previous menu" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#D92D20] text-[20px] font-bold text-[#D92D20]">←</button>
            <span className="text-[12px] font-bold tracking-widest">{menuIndex + 1} / {MENU_FRAMES.length}</span>
            <button onClick={nextFrame} aria-label="Next menu" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D92D20] text-[20px] font-bold text-white shadow-lg">→</button>
          </div>
        </div>

        {/* ============ LAPTOP / DESKTOP: UNCHANGED - 3 FRAMES ============ */}
        <div className="relative mt-10 hidden items-stretch justify-center gap-4 md:gap-5 lg:flex">
          <button onClick={prevFrame} aria-label="Previous menu" className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#D92D20] text-[20px] font-bold text-white shadow-lg transition-all duration-200 hover:scale-110 hover:bg-black md:left-4 md:h-14 md:w-14 md:text-[24px]">←</button>

          <button onClick={prevFrame} className="hidden min-w-0 flex-1 cursor-pointer overflow-hidden border-y border-r border-black/10 bg-white text-left opacity-60 blur-[3px] transition-all duration-300 hover:opacity-80 lg:block">
            <div className="relative aspect-[16/6] w-full overflow-hidden">
              <img src={prev.image} alt={prev.title} className="h-full w-full object-cover" />
              <span className="absolute left-4 top-4 bg-[#D92D20] px-3 py-1 text-[10px] font-bold tracking-widest text-white">{prev.tag}</span>
            </div>
            <div className="p-6 md:px-8 md:py-5">
              <p className="text-[28px] font-black leading-none text-[#D92D20] md:text-[36px]">{prev.title}</p>
              <div className="mt-4 flex flex-col gap-4">
                {prev.items.map((item) => (
                  <div key={item.name} className="flex items-start justify-between gap-4 border-b border-dashed border-black/10 pb-3 last:border-0 last:pb-0">
                    <div><p className="text-[15px] font-bold">{item.name}</p><p className="mt-1 text-[13px] leading-relaxed text-black/60">{item.desc}</p></div>
                    <p className="shrink-0 text-right text-[14px] font-black leading-tight text-[#D92D20]">{item.price}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center text-[12px] font-bold tracking-widest text-black/50">← TAP TO VIEW</p>
            </div>
          </button>

          <div className="mx-2 w-full max-w-[760px] shrink-0 overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            <div className="relative aspect-[16/6] w-full overflow-hidden">
              <img key={frame.image} src={frame.image} alt={frame.title} className="h-full w-full object-cover" />
              <span className="absolute left-4 top-4 bg-[#D92D20] px-3 py-1 text-[10px] font-bold tracking-widest text-white">{frame.tag}</span>
            </div>
            <div className="p-6 md:px-8 md:py-5">
              <h3 className="text-[28px] font-black leading-none text-[#D92D20] md:text-[36px]">{frame.title}</h3>
              <div className="mt-4 flex flex-col gap-4">
                {frame.items.map((item) => (
                  <div key={item.name} className="flex items-start justify-between gap-4 border-b border-dashed border-black/10 pb-3 last:border-0 last:pb-0">
                    <div><p className="text-[15px] font-bold">{item.name}</p><p className="mt-1 text-[13px] leading-relaxed text-black/60">{item.desc}</p></div>
                    <p className="shrink-0 text-right text-[14px] font-black leading-tight text-[#D92D20]">{item.price}</p>
                  </div>
                ))}
              </div>
              <a href={`/menu?cat=${encodeURIComponent(frame.title)}`} className="mt-5 block bg-[#D92D20] py-3 text-center text-[12px] font-bold tracking-widest text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:shadow-lg">
                ORDER THIS FOR COLLECTION
              </a>
            </div>
          </div>

          <button onClick={nextFrame} className="hidden min-w-0 flex-1 cursor-pointer overflow-hidden border-y border-l border-black/10 bg-white text-left opacity-60 blur-[3px] transition-all duration-300 hover:opacity-80 lg:block">
            <div className="relative aspect-[16/6] w-full overflow-hidden">
              <img src={next.image} alt={next.title} className="h-full w-full object-cover" />
              <span className="absolute left-4 top-4 bg-[#D92D20] px-3 py-1 text-[10px] font-bold tracking-widest text-white">{next.tag}</span>
            </div>
            <div className="p-6 md:px-8 md:py-5">
              <p className="text-[28px] font-black leading-none text-[#D92D20] md:text-[36px]">{next.title}</p>
              <div className="mt-4 flex flex-col gap-4">
                {next.items.map((item) => (
                  <div key={item.name} className="flex items-start justify-between gap-4 border-b border-dashed border-black/10 pb-3 last:border-0 last:pb-0">
                    <div><p className="text-[15px] font-bold">{item.name}</p><p className="mt-1 text-[13px] leading-relaxed text-black/60">{item.desc}</p></div>
                    <p className="shrink-0 text-right text-[14px] font-black leading-tight text-[#D92D20]">{item.price}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center text-[12px] font-bold tracking-widest text-black/50">TAP TO VIEW →</p>
            </div>
          </button>

          <button onClick={nextFrame} aria-label="Next menu" className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#D92D20] text-[20px] font-bold text-white shadow-lg transition-all duration-200 hover:scale-110 hover:bg-black md:right-4 md:h-14 md:w-14 md:text-[24px]">→</button>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 px-6">
          {MENU_FRAMES.map((f, i) => (
            <button key={f.title} onClick={() => setMenuIndex(i)} className={`rounded-full px-4 py-2 text-[11px] font-bold tracking-widest transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${i === menuIndex ? "bg-[#D92D20] text-white shadow-md" : "border border-[#D92D20]/40 bg-white text-[#D92D20] hover:bg-[#D92D20] hover:text-white"}`}>
              {f.title.toUpperCase()}
            </button>
          ))}
        </div>
        <p className="mt-3 hidden text-center text-[12px] tracking-widest text-black/50 lg:block">{menuIndex + 1} / {MENU_FRAMES.length} — {frame.title.toUpperCase()}</p>
      </section>

      {/* ===== EVENTS ===== */}
      <section id="events" className="relative mx-auto max-w-[1400px] scroll-mt-24 px-6 pb-20 md:px-12">
        <div className="relative z-10 text-center">
          <p className="text-[12px] font-bold tracking-[0.3em] text-[#D92D20]">EVENTS • MABONENG</p>
          <h2 className={`${cursive.className} mt-2 text-[48px] leading-none text-[#D92D20] md:text-[72px]`}>Come Out and Play</h2>
          <p className="mx-auto mt-3 max-w-[480px] text-[14px] leading-relaxed text-black/60">Not just food. Pull up, play, compete, and hang with the club.</p>
        </div>
        <div className="relative mt-10">
          <svg className="pointer-events-none absolute left-1/2 top-1/2 z-0 hidden h-[180px] w-screen -translate-x-1/2 -translate-y-1/2 lg:block" viewBox="0 0 1440 180" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 90 C 120 10, 240 170, 360 90 S 600 10, 720 90 S 960 170, 1080 90 S 1320 10, 1440 90" stroke="#D92D20" strokeWidth="8" strokeLinecap="round" />
          </svg>
          <svg className="pointer-events-none absolute left-1/2 top-0 z-0 block h-full w-[80px] -translate-x-1/2 lg:hidden" viewBox="0 0 80 900" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M40 0 C 75 100, 5 200, 40 300 S 75 500, 40 600 S 5 800, 40 900" stroke="#D92D20" strokeWidth="8" strokeLinecap="round" />
          </svg>
          <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EVENTS.map((e) => (
              <div key={e.title} className="group flex flex-col overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img src={e.image} alt={e.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 bg-[#D92D20] px-3 py-1 text-[10px] font-bold tracking-widest text-white">{e.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[24px] font-black leading-tight text-[#1A1A1A]">{e.title}</h3>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-black/60">{e.desc}</p>
                  <a href="#contacts" className="mt-6 inline-block bg-[#D92D20] px-5 py-3 text-center text-[12px] font-bold tracking-widest text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black">{e.cta.toUpperCase()} →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER - REAL DETAILS + MAP ===== */}
      <footer id="contacts" className="scroll-mt-24 bg-[#D92D20] text-white">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-6 py-12 md:grid-cols-3 md:px-12">
          <div>
            <p className={`${cursive.className} text-[28px] leading-none`}>Chubby Boyz Club</p>
            <p className="mt-3 text-[12px] font-bold tracking-[0.25em] text-white/80">FOLLOW THE CLUB</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="border border-white/40 px-4 py-2 text-[12px] font-bold tracking-widest transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#D92D20]">Instagram</a>
              <a href="https://www.tiktok.com/@chubbyboyz_za?_r=1&_t=ZS-96fymcY4277" target="_blank" rel="noreferrer" className="border border-white/40 px-4 py-2 text-[12px] font-bold tracking-widest transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#D92D20]">TikTok</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="border border-white/40 px-4 py-2 text-[12px] font-bold tracking-widest transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#D92D20]">Facebook</a>
              <a href="https://wa.me/27683893233" target="_blank" rel="noreferrer" className="border border-white/40 px-4 py-2 text-[12px] font-bold tracking-widest transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#D92D20]">WhatsApp</a>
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
            <a href="/menu" className="mt-5 inline-block bg-white px-6 py-3 text-[12px] font-bold tracking-widest text-[#D92D20] transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:text-white">
              ORDER FOR COLLECTION →
            </a>
          </div>
        </div>
        <div className="border-t border-white/25">
          <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-6 py-4 text-[12px] tracking-widest text-white/80 md:flex-row md:px-12">
            <p>© 2026 CHUBBY BOYZ CLUB • 289 FOX ST</p>
            <p>LOADED KOTAS • SMASH BURGERS • GATSBY</p>
          </div>
        </div>
      </footer>
    </div>
  );
}