import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Magnetic from './Magnetic';

const NAV_ITEMS = [
  { to: '/', label: 'HOME' },
  { to: '/about', label: 'ABOUT' },
  { to: '/approach', label: 'APPROACH' },
  { to: '/sectors', label: 'SECTORS' },
  { to: '/services', label: 'SERVICES' },
  { to: '/engagement-models', label: 'MODELS' },
  { to: '/work', label: 'OUR WORK' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 100 && currentY > lastScrollY.current && !mobileOpen) {
        setHidden(true);
      } else if (currentY < lastScrollY.current || currentY <= 100) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setHidden(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-4 left-0 right-0 z-50 px-4 transition-all duration-300 ease-out will-change-transform sm:px-6 lg:px-10 ${
        hidden ? '-translate-y-28 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        {/* Left Island: Menu Trigger (Mobile) + Logo */}
        <div className="flex items-center gap-2 rounded-full border border-[#DDE4E5]/90 bg-white/95 px-3 py-2 shadow-[0_8px_30px_rgba(6,59,58,0.10)] backdrop-blur-xl sm:px-4">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F6F6] text-[#0F1E22] transition-colors hover:bg-[#DDE4E5]/60 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <Link
            to="/"
            className="flex items-center px-1 focus:outline-none"
            aria-label="Milestones Development Solutions Home"
          >
            <img
              src="/Milestones_Logo_PNG.png"
              alt="Milestones Development Solutions"
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>
        </div>

        {/* Center Island: Floating Pill Navigation */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-[#DDE4E5]/90 bg-white/95 p-1.5 shadow-[0_8px_30px_rgba(6,59,58,0.10)] backdrop-blur-xl lg:flex"
          aria-label="Main Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-wider transition-all duration-200 ${
                  active
                    ? 'bg-[#DDF5EC] text-[#063B3A]'
                    : 'text-[#4A5D63] hover:bg-[#F3F6F6] hover:text-[#063B3A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Island: CTA Pill */}
        <div className="rounded-full border border-[#DDE4E5]/90 bg-white/95 p-1.5 shadow-[0_8px_30px_rgba(6,59,58,0.10)] backdrop-blur-xl">
          <Magnetic strength={0.18}>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#063B3A] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-all duration-200 hover:bg-[#094E4D] sm:px-5 sm:py-2.5"
            >
              <span>DISCUSS PROJECT</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </Magnetic>
        </div>
      </div>

      {/* Mobile Floating Drawer */}
      <div
        className={`mx-auto mt-3 max-w-7xl overflow-hidden rounded-2xl border border-[#DDE4E5] bg-white/95 shadow-2xl backdrop-blur-xl transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 border-transparent'
        }`}
      >
        <div className="flex flex-col space-y-1 p-4">
          {[...NAV_ITEMS, { to: '/contact', label: 'CONTACT US' }].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wider transition-colors ${
                isActive(item.to)
                  ? 'bg-[#DDF5EC] text-[#063B3A]'
                  : 'text-[#4A5D63] hover:bg-[#F3F6F6] hover:text-[#063B3A]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
