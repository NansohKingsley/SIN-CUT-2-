import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeaderProps {
  bookingCount: number;
  onOpenBooking: () => void;
  onOpenBookingsTab: () => void;
}

const NAV_LINKS = [
  { label: 'Styles', href: '#styles' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Beards', href: '#beards' },
  { label: 'Pricing', href: '#services' },
];

export function Header({
  bookingCount,
  onOpenBooking,
  onOpenBookingsTab,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#C98E1F]/20 bg-[#0E0C09]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#0E0C09]/65 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Real white & gold Sin Cut logo */}
        <a
          href="#styles"
          aria-label="Sin Cut home"
          className="flex shrink-0 items-center transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98E1F]"
        >
          <img
            src="/assets/sin-cut-logo-dark.png"
            alt="Sin Cut logo"
            className="h-11 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#F4EFE5]/78"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#FFFFFF] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#C98E1F] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98E1F]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenBookingsTab}
            className="relative whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors hover:text-[#FFFFFF] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#C98E1F] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98E1F]"
          >
            {bookingCount > 0 ? `Bookings (${bookingCount})` : 'Bookings'}
          </button>
        </nav>

        {/* Zone 3: Single primary action matching screenshot gold button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="cursor-pointer rounded-[6px] bg-[#C98E1F] px-5 py-2.5 text-[13px] font-semibold text-[#120F09] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFA330] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C98E1F]"
          >
            Book Slot
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE5]/20 text-[#F4EFE5] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="border-t border-[#C98E1F]/25 bg-[#12100C]/98 px-5 py-4 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-1 text-[16px] font-medium text-[#F4EFE5]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#F4EFE5]/10 py-3.5 transition-colors active:text-[#DFA330]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBookingsTab();
              }}
              className="cursor-pointer py-3.5 text-left transition-colors active:text-[#DFA330]"
            >
              {bookingCount > 0 ? `Bookings (${bookingCount})` : 'Bookings'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
