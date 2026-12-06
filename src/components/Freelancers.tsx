import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FREELANCERS, type FreelancerProfile } from '../data/agencyData';

function FreelancerPortrait({ freelancer }: { freelancer: FreelancerProfile }) {
  const [imageError, setImageError] = useState(false);

  if (freelancer.imageUrl && !imageError) {
    return (
      <img
        src={freelancer.imageUrl}
        alt={`${freelancer.name}, ${freelancer.role}`}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="h-full w-full object-cover"
      />
    );
  }

  const isFemaleSilhouette =
    freelancer.portraitVariant === 'shreya' ||
    freelancer.portraitVariant === 'purvi' ||
    freelancer.portraitVariant === 'kashish';

  const hairFill =
    freelancer.portraitVariant === 'kashish'
      ? '#4A3A34'
      : freelancer.portraitVariant === 'mikey'
        ? '#2B2624'
        : '#35312F';

  const topFill =
    freelancer.portraitVariant === 'shreya' || freelancer.portraitVariant === 'jimmy'
      ? '#C98773'
      : freelancer.portraitVariant === 'purvi' || freelancer.portraitVariant === 'mikey'
        ? '#35312F'
        : '#B5735F';

  return (
    <svg
      viewBox="0 0 160 160"
      role="img"
      aria-label={`Portrait illustration for ${freelancer.name}`}
      className="h-full w-full"
    >
      <rect width="160" height="160" fill={freelancer.avatarBg} />
      <circle cx="128" cy="34" r="24" fill="#FFFEFC" fillOpacity="0.45" />
      <circle cx="32" cy="126" r="18" fill={freelancer.accentColor} fillOpacity="0.16" />

      {/* Hair Back Layer */}
      {isFemaleSilhouette ? (
        <path
          d="M48 70C48 44 62 30 80 30C98 30 112 44 112 70V106C112 112 104 114 100 114H60C56 114 48 112 48 106V70Z"
          fill={hairFill}
        />
      ) : (
        <path
          d="M52 62C52 41 64 31 80 31C96 31 108 41 108 62V72H52V62Z"
          fill={hairFill}
        />
      )}

      {/* Shoulders / Attire */}
      <path
        d="M28 160C30 129 52 114 80 114C108 114 130 129 132 160H28Z"
        fill={topFill}
      />
      <path
        d="M68 114L80 128L92 114"
        fill="none"
        stroke="#FFFEFC"
        strokeOpacity="0.7"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Neck & Head */}
      <rect x="70" y="94" width="20" height="24" rx="10" fill="#E8C6B4" />
      <ellipse cx="80" cy="73" rx="22" ry="26" fill="#F1D3C2" />

      {/* Hair Front Details */}
      {freelancer.portraitVariant === 'shreya' && (
        <path
          d="M57 66C60 47 72 40 86 41C98 42 104 51 104 66C97 56 85 52 72 56C65 58 60 62 57 66Z"
          fill={hairFill}
        />
      )}
      {freelancer.portraitVariant === 'purvi' && (
        <path
          d="M56 68C58 46 70 38 80 38C92 38 103 47 104 68C96 54 88 49 80 49C71 49 63 55 56 68Z"
          fill={hairFill}
        />
      )}
      {freelancer.portraitVariant === 'kashish' && (
        <path
          d="M57 65C59 45 71 38 82 38C95 38 103 48 103 65C94 55 83 54 71 57C64 59 60 62 57 65Z"
          fill={hairFill}
        />
      )}
      {freelancer.portraitVariant === 'prashant' && (
        <path
          d="M57 60C57 42 68 35 82 35C95 35 103 44 103 60C95 50 86 48 75 50C67 51 61 55 57 60Z"
          fill={hairFill}
        />
      )}
      {freelancer.portraitVariant === 'jimmy' && (
        <path
          d="M57 61C58 43 69 34 80 34C93 34 103 43 103 61C96 52 87 49 78 50C69 51 62 55 57 61Z"
          fill={hairFill}
        />
      )}
      {freelancer.portraitVariant === 'mikey' && (
        <path
          d="M57 60C58 41 69 33 82 33C94 33 103 42 103 59C94 49 84 48 73 50C66 51 61 55 57 60Z"
          fill={hairFill}
        />
      )}

      {/* Subtle Facial Features */}
      <circle cx="71.5" cy="73" r="2.2" fill="#35312F" />
      <circle cx="88.5" cy="73" r="2.2" fill="#35312F" />

      {/* Glasses for Prashant & Mikey */}
      {(freelancer.portraitVariant === 'prashant' || freelancer.portraitVariant === 'mikey') && (
        <g stroke="#35312F" strokeWidth="1.6" fill="none">
          <rect x="64" y="67.5" width="13" height="10" rx="3" />
          <rect x="83" y="67.5" width="13" height="10" rx="3" />
          <line x1="77" y1="72" x2="83" y2="72" />
        </g>
      )}

      {/* Warm Smile */}
      <path
        d="M74 84C76.5 87 83.5 87 86 84"
        fill="none"
        stroke="#A46653"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Freelancers() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);
  const total = FREELANCERS.length;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToIndex = (index: number) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, total]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    touchStartXRef.current = event.targetTouches[0]?.clientX ?? null;
    touchEndXRef.current = null;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    touchEndXRef.current = event.targetTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current !== null && touchEndXRef.current !== null) {
      const distance = touchStartXRef.current - touchEndXRef.current;
      if (distance > 45) {
        goToNext();
      } else if (distance < -45) {
        goToPrev();
      }
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setIsPaused(true);
      goToNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setIsPaused(true);
      goToPrev();
    }
  };

  const getRelativeOffset = (index: number) => {
    const raw = (index - activeIndex + total) % total;
    return raw > Math.floor(total / 2) ? raw - total : raw;
  };

  const activeFreelancer = FREELANCERS[activeIndex];

  return (
    <section
      id="freelancers"
      className="border-t border-[#EAE1D9] bg-[#F4EEE8]/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#B5735F]">Our Collective</p>
          <h2 className="font-display headline-balance mt-2 text-3xl font-semibold tracking-tight text-[#35312F] sm:text-4xl">
            Meet the Creative Minds Behind Miko.
          </h2>
          <p className="mt-3 text-base text-[#6E6661]">
            A collaborative network of independent digital creatives.
          </p>
        </div>

        {/* Interactive Carousel Container */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Miko Digital Freelancers"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="mt-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-[#C98773]"
        >
          {/* Fixed-height stage prevents layout jumps */}
          <div className="relative mx-auto flex min-h-[370px] w-full max-w-5xl items-center justify-center overflow-hidden sm:min-h-[400px]">
            {FREELANCERS.map((freelancer, index) => {
              const offset = getRelativeOffset(index);
              const isActive = offset === 0;
              const isAdjacent = offset === -1 || offset === 1;

              let transformClass = 'translate-x-[170%] scale-75 opacity-0 pointer-events-none z-0';
              if (offset === 0) {
                transformClass = 'translate-x-0 scale-100 opacity-100 z-20';
              } else if (offset === -1) {
                transformClass =
                  '-translate-x-[110%] opacity-0 pointer-events-none md:-translate-x-[86%] md:scale-[0.86] md:opacity-65 md:pointer-events-auto md:z-10';
              } else if (offset === 1) {
                transformClass =
                  'translate-x-[110%] opacity-0 pointer-events-none md:translate-x-[86%] md:scale-[0.86] md:opacity-65 md:pointer-events-auto md:z-10';
              } else if (offset < -1) {
                transformClass = '-translate-x-[170%] scale-75 opacity-0 pointer-events-none z-0';
              }

              return (
                <article
                  key={freelancer.id}
                  aria-hidden={!isActive && !isAdjacent}
                  onClick={() => {
                    if (isAdjacent) {
                      setIsPaused(true);
                      goToIndex(index);
                    }
                  }}
                  className={`absolute w-[calc(100%-1rem)] max-w-[340px] rounded-2xl border p-6 text-center transition-all duration-300 ease-out sm:max-w-[380px] sm:p-8 ${
                    isActive
                      ? 'border-[#EBC1B2] bg-[#FFFEFC] shadow-[0_22px_48px_-24px_rgba(53,49,47,0.22)]'
                      : 'cursor-pointer border-[#EAE1D9] bg-[#FFFEFC]/90 hover:border-[#EBC1B2] hover:opacity-90'
                  } ${transformClass}`}
                >
                  <div className="mx-auto h-32 w-32 overflow-hidden rounded-full border-4 border-[#F6DDD3] bg-[#F4EEE8] sm:h-36 sm:w-36">
                    <FreelancerPortrait freelancer={freelancer} />
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#B5735F] tabular-nums">
                    0{index + 1} / 0{total}
                  </p>

                  <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#35312F]">
                    {freelancer.name}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-[#35312F]/85">
                    {freelancer.role}
                  </p>

                  <div className="mx-auto mt-4 h-px w-12 bg-[#EBC1B2]" aria-hidden="true" />

                  <p className="mt-4 text-sm text-[#6E6661]">
                    {freelancer.skill}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Screen reader live announcement for active slide */}
          <p className="sr-only" aria-live="polite">
            Showing {activeFreelancer.name}, {activeFreelancer.role} ({activeIndex + 1} of {total})
          </p>

          {/* Controls Row: Previous, Dots, Next */}
          <div className="mt-6 flex items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                goToPrev();
              }}
              aria-label="Previous freelancer profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EAE1D9] bg-[#FFFEFC] text-[#35312F] transition-colors hover:border-[#C98773] hover:bg-[#F6DDD3]/60"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Select freelancer">
              {FREELANCERS.map((freelancer, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={freelancer.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View ${freelancer.name}, ${freelancer.role}`}
                    onClick={() => {
                      setIsPaused(true);
                      goToIndex(index);
                    }}
                    className="flex h-9 w-7 items-center justify-center"
                  >
                    <span
                      className={`block h-2.5 rounded-full transition-all duration-200 ${
                        isSelected
                          ? 'w-6 bg-[#C98773]'
                          : 'w-2.5 bg-[#EBC1B2] hover:bg-[#C98773]/70'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                goToNext();
              }}
              aria-label="Next freelancer profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EAE1D9] bg-[#FFFEFC] text-[#35312F] transition-colors hover:border-[#C98773] hover:bg-[#F6DDD3]/60"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
