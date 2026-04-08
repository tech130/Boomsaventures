import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Expertise", href: "/expertise" },
  { label: "Case Studies", href: "/case-studies" },
  // { label: "Blogs", href: "/blog" },
];

const pageLines: Record<string, string[]> = {
  "/": [
    "grow with us",
    "bold meets smart",
    "built to convert",
    "reach them now",
    "clicks to clients",
  ],
  "/services": [
    "scale with us",
    "built for results",
    "all in-house",
    "tailored for you",
    "goals come first",
  ],
  "/expertise": [
    "ads that pay",
    "data meets creativity",
    "every channel covered",
    "funnels fully fixed",
    "growth is us",
  ],
  "/case-studies": [
    "proof in numbers",
    "real brands. real results",
    "strategy meets execution",
    "work speaks louder",
    "seen it all",
  ],
};

function getPageName(pathname: string): string {
  const item = navItems.find((n) => n.href === pathname);
  return item ? item.label : "BOOMSA";
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center flex-shrink-0 w-[30px] h-[30px] ${className}`}>
      <div className="absolute inset-0 rounded-full bg-[#E7E7E7]/40" />
      <svg className="relative z-10" width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M13.4747 8.9341L7.54387 14.8649L6.56933 13.8904L12.5002 7.95957H7.27278V6.58136H14.8529V14.1615H13.4747V8.9341Z"
          fill="#4C4C4C"
        />
      </svg>
    </div>
  );
}

function ScrollDownIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M9 3.5V14.5M9 14.5L4.5 10M9 14.5L13.5 10"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function scrollToForm(e: React.MouseEvent) {
  e.preventDefault();
  const el = document.getElementById("form");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [showPageName, setShowPageName] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const pathname = location.pathname;
  const lines = pageLines[pathname] ?? pageLines["/"];
  const pageName = getPageName(pathname);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (overlayRef.current && !overlayRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  useEffect(() => {
    setLineIndex(0);
    setShowPageName(false);
  }, [pathname]);

  useEffect(() => {
    if (!scrolled) return;
    let timeout: ReturnType<typeof setTimeout>;

    const cycle = () => {
      timeout = setTimeout(() => {
        setShowPageName(true);
        timeout = setTimeout(() => {
          setShowPageName(false);
          setLineIndex((prev) => (prev + 1) % lines.length);
          cycle();
        }, 800);
      }, 4000);
    };

    cycle();
    return () => clearTimeout(timeout);
  }, [scrolled, lineIndex, lines.length]);

  const handleScrollDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
  };

  const displayText = showPageName ? pageName : lines[lineIndex];

  return (
    <>
      {/* ── NORMAL NAVBAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[85px] bg-black/40 backdrop-blur-[5px] transition-all duration-500 ${
          scrolled ? "opacity-0 pointer-events-none -translate-y-full" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="relative h-full max-w-[1440px] mx-auto px-6 md:px-[60px] flex items-center justify-between">
          <Link to="/" className="flex-shrink-0">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/b36f664cfa1d5aa144a3e1dc8bcae0747e6fb294?width=242"
              alt="BOOMSA"
              className="h-[25px] w-auto"
            />
          </Link>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-10 lg:gap-[60px]">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-white text-[16px] font-medium leading-[20.558px] font-sans hover:text-white/80 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <button
              onClick={scrollToForm}
              className="flex items-center gap-2 pl-[25px] pr-[6px] py-[6px] bg-white rounded-[24.808px] border border-[#C5C5C5] overflow-hidden hover:bg-white/90 transition-colors"
            >
              <span className="text-[#454444] text-[16px] font-semibold font-urbanist leading-[21.5px]">
                Contact Us
              </span>
              <ArrowIcon />
            </button>
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-[#131313]/95 backdrop-blur-md px-6 py-4 space-y-4 border-t border-white/10">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="block text-white text-[16px] font-medium py-2 hover:text-white/80 transition-colors"
                aria-label="Close menu"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <button
                onClick={(e) => { setIsOpen(false); scrollToForm(e); }}
                className="flex items-center gap-2 pl-[25px] pr-[6px] py-[6px] bg-white rounded-[24.808px] border border-[#C5C5C5] hover:bg-white/90 transition-colors"
              >
                <span className="text-[#454444] text-[16px] font-semibold font-urbanist leading-[21.5px]">
                  Contact Us
                </span>
                <ArrowIcon />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ── STICKY PILL ── */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        ref={overlayRef}
      >
        {/* Gradient border */}
        <div
          className="p-[1.5px] rounded-full cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #db574e 0%, #a32b2b 40%, #c7c7c7 100%)",
          }}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {/* Fixed-size inner pill */}
          <div
            className="flex items-center gap-3 px-2 py-2 rounded-full"
            style={{
              width: "300px",
              background: "rgba(15, 15, 15, 0.55)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {/* Scroll-down button */}
            <button
              onClick={handleScrollDown}
              aria-label="Scroll down"
              className="flex-shrink-0 flex items-center justify-center w-[38px] h-[38px] rounded-full transition-opacity hover:opacity-80"
              style={{
                background:
                  "linear-gradient(135deg, #e25f4d 0%, #bb1d1d 60%, #833535 100%)",
              }}
            >
              <ScrollDownIcon />
            </button>

            {/* Text */}
            <div
              className="flex-1 overflow-hidden flex items-center justify-center"
              style={{ height: "24px" }}
            >
              <span
                key={displayText}
                className="text-white text-[14px] tracking-wide select-none whitespace-nowrap"
                style={{
                  fontWeight: showPageName ? 600 : 400,
                  animation: "fadeSlide 0.35s ease",
                  display: "block",
                }}
              >
                {displayText}
              </span>
            </div>

            {/* Hamburger / close */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen((prev) => !prev);
              }}
              aria-label="Toggle menu"
              className="flex-shrink-0 flex items-center justify-center w-[38px] h-[38px] rounded-full border transition-colors hover:bg-white/10"
              style={{ borderColor: "rgba(255,255,255,0.25)" }}
            >
              {isOpen ? (
                <X size={18} className="text-white" />
              ) : (
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                  <rect y="0" width="18" height="2" rx="1" fill="white" />
                  <rect y="6" width="18" height="2" rx="1" fill="white" />
                  <rect y="12" width="18" height="2" rx="1" fill="white" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Flyout menu */}
        {isOpen && (
          <div
            className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-[260px] rounded-2xl overflow-hidden"
            style={{
              background: "rgba(20, 20, 20, 0.65)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(245, 64, 8, 0.3)",
              boxShadow: "0 0 30px rgba(199, 31, 31, 0.15)",
            }}
          >
            <div className="px-5 py-4 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="block text-white/80 hover:text-white text-[15px] font-medium py-2.5 border-b border-white/5 last:border-0 transition-colors"
                  aria-label="Close menu"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-3">
                <button
                  onClick={(e) => { setIsOpen(false); scrollToForm(e); }}
                  className="w-full flex items-center justify-between gap-2 pl-[18px] pr-[6px] py-[6px] bg-white rounded-[24px] border border-[#C5C5C5] hover:bg-white/90 transition-colors"
                >
                  <span className="text-[#454444] text-[15px] font-semibold">
                    Contact Us
                  </span>
                  <ArrowIcon />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(5px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}