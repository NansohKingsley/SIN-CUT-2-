import { ArrowRight, MessageCircle } from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../data/hairstyles';
import { StyleImage } from './StyleImage';

interface CraftSectionProps {
  onOpenBooking: () => void;
}

const BARBER_PHOTO = '/assets/barber-selbol.jpg';

export function CraftSection({ onOpenBooking }: CraftSectionProps) {
  return (
    <section
      id="craft"
      className="scroll-mt-16 border-t border-[#C98E1F]/20 bg-[#0E0C09] py-20 text-[#F6F2EA] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid items-stretch gap-12 sm:gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <dt className="text-[12px] text-[#F6F2EA]/55">Working Days</dt>
                  <dd className="mt-1 text-[15px] font-medium text-[#F6F2EA]">
                    Monday to Saturday · 08:30 to 19:30
                  </dd>
                  <dd className="mt-0.5 text-[13px] text-[#F6F2EA]/62">
                    Closed every Sunday
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#F6F2EA]/55">Direct WhatsApp</dt>
                  <dd className="mt-1">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[15px] font-medium text-[#DFA330] tabular-nums hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{WHATSAPP_DISPLAY}</span>
                    </a>
                  </dd>
                  <dd className="mt-0.5 text-[13px] text-[#F6F2EA]/62">
                    Home visits only — no walk-ins
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5 sm:mt-12 sm:gap-6">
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
                className="inline-flex items-center gap-2 border-b border-[#F6F2EA]/35 pb-0.5 text-[13px] font-medium text-[#F6F2EA] hover:border-[#DFA330] hover:text-[#DFA330]"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] max-h-[420px] overflow-hidden rounded-[16px] border border-[#C98E1F]/30 bg-[#19150E] sm:min-h-[380px] sm:max-h-[520px]">
              <StyleImage
                src={BARBER_PHOTO}
                alt="Selbol Nanbol — Sin Cut barber in Langtang North"
                fallbackTitle="Selbol Nanbol"
                fallbackBg="#19150E"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-6 pb-5 pt-16">
                <p className="text-[12px] font-medium text-[#E4B452]">Your Barber · Home Service Only</p>
                <p className="font-editorial text-[28px] font-medium leading-tight text-white">
                  Selbol Nanbol
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#DFA330] tabular-nums hover:underline"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
