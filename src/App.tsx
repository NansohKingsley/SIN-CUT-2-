import { MessageCircle } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BeardSection } from './components/BeardSection';
import { CraftSection } from './components/CraftSection';
import { Header } from './components/Header';
import { Head3DDemo } from './components/Head3DDemo';
import { resolveHeadPreset } from './components/headPresets';
import { MusicPlayer } from './components/MusicPlayer';
import { RealWorkSection } from './components/RealWorkSection';
import { ServicesSection } from './components/ServicesSection';
import { StyleShowcaseHero } from './components/StyleShowcaseHero';
import {
  HAIRSTYLES,
  type Hairstyle,
  REAL_CLIENT_PHOTOS,
  type RealClientPhoto,
  SERVICES,
  type SavedBooking,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from './data/hairstyles';

const BookingDrawer = lazy(() =>
  import('./components/BookingDrawer').then((m) => ({ default: m.BookingDrawer }))
);

const STORAGE_KEY = 'sin_cut_bookings_v3';

function loadBookings(): SavedBooking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeCutId, setActiveCutId] = useState<string>(HAIRSTYLES[0].id);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [initialNote, setInitialNote] = useState<string>('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'book' | 'saved'>('book');
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(loadBookings);
  const [selected3DItem, setSelected3DItem] = useState({
    id: REAL_CLIENT_PHOTOS[0].id,
    title: REAL_CLIENT_PHOTOS[0].title,
    hairstyleId: REAL_CLIENT_PHOTOS[0].hairstyleId,
    serviceId: REAL_CLIENT_PHOTOS[0].serviceId,
    image: REAL_CLIENT_PHOTOS[0].image,
    note: REAL_CLIENT_PHOTOS[0].note,
  });
  const [trigger3D, setTrigger3D] = useState(0);
  const [dropCard, setDropCard] = useState<{ image: string; title: string; key: number } | null>(
    null
  );
  const dropTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (dropTimerRef.current !== null) {
        window.clearTimeout(dropTimerRef.current);
      }
    };
  }, []);

  const activeCut = HAIRSTYLES.find((h) => h.id === activeCutId) || HAIRSTYLES[0];
  const active3DPreset = resolveHeadPreset(
    selected3DItem.hairstyleId,
    selected3DItem.title,
    selected3DItem.id
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedBookings]);

  const handleBookCut = (cut: Hairstyle) => {
    setActiveCutId(cut.id);
    setInitialNote('');
    if (cut.id === 'drop-fade-beard') {
      setSelectedServiceId('cut-beard-sculpt');
    } else if (cut.id === 'precision-buzz-lineup') {
      setSelectedServiceId('buzz-lineup');
    } else if (cut.id === 'burst-fade-twists') {
      setSelectedServiceId('twist-fade');
    } else {
      setSelectedServiceId('signature-fade');
    }
    setDrawerTab('book');
    setDrawerOpen(true);
  };

  const handleBookRealCut = (photo: RealClientPhoto) => {
    setActiveCutId(photo.hairstyleId);
    setSelectedServiceId(photo.serviceId);
    setInitialNote(`Reference real cut: ${photo.title} (${photo.styleLabel})`);
    setDrawerTab('book');
    setDrawerOpen(true);
  };

  const handleBookBeard = (serviceId: string, note: string) => {
    setActiveCutId('drop-fade-beard');
    setSelectedServiceId(serviceId);
    setInitialNote(note);
    setDrawerTab('book');
    setDrawerOpen(true);
  };

  const handlePreview3D = (item: {
    id: string;
    title: string;
    hairstyleId: string;
    serviceId: string;
    image: string;
    note: string;
  }) => {
    setSelected3DItem(item);
    setActiveCutId(item.hairstyleId);
    setSelectedServiceId(item.serviceId);
    setTrigger3D((n) => n + 1);

    const dropKey = Date.now();
    if (dropTimerRef.current !== null) {
      window.clearTimeout(dropTimerRef.current);
    }
    setDropCard({ image: item.image, title: item.title, key: dropKey });
    dropTimerRef.current = window.setTimeout(() => {
      setDropCard((cur) => (cur && cur.key === dropKey ? null : cur));
      dropTimerRef.current = null;
    }, 950);

    const el = document.getElementById('studio-3d');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePreviewHairstyle3D = (cut: Hairstyle) => {
    handlePreview3D({
      id: `style-${cut.id}`,
      title: cut.name,
      hairstyleId: cut.id,
      serviceId:
        cut.id === 'drop-fade-beard'
          ? 'cut-beard-sculpt'
          : cut.id === 'precision-buzz-lineup'
          ? 'buzz-lineup'
          : cut.id === 'burst-fade-twists'
          ? 'twist-fade'
          : 'signature-fade',
      image: cut.image,
      note: cut.description,
    });
  };

  const handleCreateBooking = (booking: SavedBooking) => {
    setSavedBookings((prev) => [booking, ...prev]);
  };

  const handleCancelBooking = (id: string) => {
    setSavedBookings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0E0C09] text-[#F6F2EA]">
      <Header
        bookingCount={savedBookings.length}
        onOpenBooking={() => {
          setInitialNote('');
          setDrawerTab('book');
          setDrawerOpen(true);
        }}
        onOpenBookingsTab={() => {
          setDrawerTab('saved');
          setDrawerOpen(true);
        }}
      />

      <MusicPlayer />

      {/* Descending flying card overlay (inspired by the user's reference video) */}
      {dropCard && (
        <div
          key={dropCard.key}
          aria-hidden="true"
          className="drop-portal-card pointer-events-none fixed left-1/2 top-1/2 z-50 w-[170px] overflow-hidden rounded-[14px] border-2 border-[#DFA330] bg-[#14100B] p-1.5 shadow-[0_32px_70px_-10px_rgba(201,142,31,0.6)] sm:w-[210px]"
        >
          <img
            src={dropCard.image}
            alt=""
            className="aspect-[3/4] w-full rounded-[9px] object-cover object-center"
          />
          <p className="truncate px-1 py-1 text-center font-editorial text-[14px] italic text-[#F6F2EA]">
            {dropCard.title}
          </p>
        </div>
      )}

      <main>
        <StyleShowcaseHero
          hairstyles={HAIRSTYLES}
          activeCut={activeCut}
          onSelectCut={setActiveCutId}
          onBookCut={handleBookCut}
          onPreview3D={handlePreviewHairstyle3D}
        />

        <RealWorkSection
          photos={REAL_CLIENT_PHOTOS}
          hairstyles={HAIRSTYLES}
          onBookRealCut={handleBookRealCut}
          onPreview3D={handlePreview3D}
        />

        <Head3DDemo
          preset={active3DPreset}
          selectionTrigger={trigger3D}
          onBookActiveStyle={() => {
            setActiveCutId(selected3DItem.hairstyleId);
            setSelectedServiceId(selected3DItem.serviceId);
            setInitialNote(`360° real-head previewed style: ${selected3DItem.title}`);
            setDrawerTab('book');
            setDrawerOpen(true);
          }}
        />

        <BeardSection onBookBeard={handleBookBeard} />

        <ServicesSection
          onOpenBooking={() => {
            setInitialNote('');
            setDrawerTab('book');
            setDrawerOpen(true);
          }}
        />

        <CraftSection
          onOpenBooking={() => {
            setInitialNote('');
            setDrawerTab('book');
            setDrawerOpen(true);
          }}
        />
      </main>

      <footer className="border-t border-[#C98E1F]/20 bg-[#0E0C09] pb-28 pt-12 text-[#F6F2EA]/70 md:py-14">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 text-[13px] sm:flex-row sm:items-center sm:px-10 lg:px-16">
          <div className="flex items-center gap-3">
            <img
              src="/assets/sin-cut-logo-dark.png"
              alt="Sin Cut logo"
              className="h-10 w-auto object-contain"
            />
            <span className="text-[#F6F2EA]/75">
              Langtang North, Plateau State · Mon–Sat
            </span>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-[#DFA330] tabular-nums hover:underline"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{WHATSAPP_DISPLAY}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setInitialNote('');
              setDrawerTab('book');
              setDrawerOpen(true);
            }}
            className="cursor-pointer font-medium text-[#F6F2EA] underline underline-offset-4 transition-opacity hover:text-[#DFA330]"
          >
            Book Your Time Slot
          </button>
        </div>
      </footer>

      {/* Modern Sticky Mobile Action Bar (thumb-friendly on phones) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#C98E1F]/25 bg-[#0E0C09]/92 px-4 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-[#C98E1F]/45 bg-[#1B1711] text-[13px] font-semibold text-[#F6F2EA] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 text-[#DFA330]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setInitialNote('');
              setDrawerTab('book');
              setDrawerOpen(true);
            }}
            className="inline-flex h-11 cursor-pointer items-center justify-center rounded-[10px] bg-[#C98E1F] text-[13px] font-semibold text-[#120F09] active:scale-[0.98]"
          >
            Book Slot
          </button>
        </div>
      </div>

      {drawerOpen && (
        <Suspense fallback={null}>
          <BookingDrawer
            open={drawerOpen}
            initialTab={drawerTab}
            initialNote={initialNote}
            hairstyles={HAIRSTYLES}
            services={SERVICES}
            selectedCutId={activeCutId}
            selectedServiceId={selectedServiceId}
            savedBookings={savedBookings}
            onClose={() => setDrawerOpen(false)}
            onCreateBooking={handleCreateBooking}
            onCancelBooking={handleCancelBooking}
          />
        </Suspense>
      )}
    </div>
  );
}
