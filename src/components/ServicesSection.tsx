import { ArrowRight, MessageCircle } from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../data/hairstyles';

interface ServicesSectionProps {
  onOpenBooking: () => void;
}

export function ServicesSection({ onOpenBooking }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-16 border-t border-[#C98E1F]/20 bg-[#15120D] py-20 text-[#F6F2EA] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="max-w-2xl">
          <p className="text-[12px] font-medium tracking-[0.2em] text-[#DFA330]">
            LOCATION-BASED PAYMENT
          </p>
          <h2 className="mt-4 font-editorial text-[clamp(1.85rem,3.4vw,3rem)] font-bold italic leading-[1.08] tracking-[-0.02em] text-[#F6F2EA]">
            Payment based on your location.
          </h2>
          <p className="mt-5 text-[15px] leading-[1.75] text-[#F6F2EA]/75">
            Monday to Saturday · Home visits strictly within <strong className="font-medium text-[#F6F2EA]">Langtang North, Plateau State</strong>. Closed on Sundays. Confirm your final fare when booking or message directly on WhatsApp.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5 sm:gap-6">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#C98E1F] px-6 py-3.5 text-[13px] font-semibold text-[#120F09] whitespace-nowrap transition-colors duration-150 hover:bg-[#DFA330] sm:w-auto sm:rounded-[6px] sm:py-3"
            >
              <span>Book Your Time Slot</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-[#F6F2EA]/35 pb-0.5 text-[13px] font-medium text-[#F6F2EA] tabular-nums hover:border-[#DFA330] hover:text-[#DFA330]"
            >
              <MessageCircle className="h-4 w-4 text-[#C98E1F]" aria-hidden="true" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
