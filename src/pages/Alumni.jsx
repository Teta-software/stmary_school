import { useState } from "react";
import { X, Play, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/common/Reveal";
import TiltCard from "../components/ui/TiltCard";
import alumniEvents from "../data/alumniEvents";
import alumniTestimonials from "../data/alumniTestimonials";

const batches = ["All", "2020s", "2010s", "2000s", "Before 2000"];

// Bento pattern: a "wide" row (2 tiles, uneven split) followed by a "trio"
// row (3 equal tiles), repeating. Cycles through whatever items match the
// active filter (repeating them if there aren't enough) so the grid always
// fills 4 rows, the same guard used on the main Gallery page.
const ROW_PATTERN = ["wide", "trio", "wide", "trio"];

function buildBentoRows(items) {
  if (items.length === 0) return [];
  let cursor = 0;
  return ROW_PATTERN.map((type, rowIndex) => {
    const count = type === "wide" ? 2 : 3;
    const slice = [];
    for (let i = 0; i < count; i++) {
      slice.push(items[cursor % items.length]);
      cursor++;
    }
    return { type, rowIndex, items: slice };
  });
}

export default function Alumni() {
  const [activeBatch, setActiveBatch] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const [playingVideo, setPlayingVideo] = useState(null);

  const filtered =
    activeBatch === "All"
      ? alumniEvents
      : alumniEvents.filter((e) => e.category === activeBatch);

  const rows = buildBentoRows(filtered);

  const openItem = (item) => {
    if (item.type === "video") {
      setPlayingVideo({ src: item.video, alt: item.alt });
    } else {
      setLightbox(item);
    }
  };

  return (
    <>
      <PageHero
        title="Alumni"
        subtitle="Where our students go, and the ties that bring them back."
      />

      {/* Reunion & event highlights — bento grid */}
      <section className="py-16 md:py-20 px-6 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Reunions"
          title="Alumni Get-Togethers"
          description="Snapshots and clips from reunions, decade meetups and homecoming events across the years."
        />

        <div className="flex items-center justify-center gap-2 flex-wrap mb-10 mt-8">
          {batches.map((b) => (
            <button
              key={b}
              onClick={() => setActiveBatch(b)}
              className={`px-5 py-2.5 rounded-full text-sm font-heading font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
                activeBatch === b
                  ? "bg-maroon text-white"
                  : "bg-cream text-gray-600 hover:bg-gold/20"
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 md:gap-4">
          {rows.map((row) => (
            <div
              key={row.rowIndex}
              className={`flex items-stretch gap-3 md:gap-4 overflow-x-auto pb-1 ${
                row.type === "wide"
                  ? "h-64 sm:h-72 md:h-96 lg:h-[28rem]"
                  : "h-44 sm:h-52 md:h-64 lg:h-72"
              }`}
            >
              {row.items.map((item, i) => (
                <Reveal
                  key={`${item.id}-r${row.rowIndex}i${i}`}
                  delay={i * 0.05}
                  className={`h-full shrink-0 ${
                    row.type === "wide"
                      ? i === 0
                        ? "flex-[2] min-w-[240px]"
                        : "flex-[3] min-w-[300px]"
                      : "flex-1 min-w-[180px]"
                  }`}
                >
                  <TiltCard
                    as="button"
                    onClick={() => openItem(item)}
                    lift={false}
                    spotlightColor="rgba(255,255,255,0.4)"
                    className="block h-full w-full rounded-2xl cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/tilt:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-white/95 flex items-center justify-center shadow-soft group-hover/tilt:scale-110 transition-transform">
                          <Play
                            size={20}
                            className="text-maroon ml-1"
                            fill="currentColor"
                          />
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-4 text-left">
                      <p className="font-heading font-semibold text-white text-sm md:text-base">
                        {item.title}
                      </p>
                      <p className="text-white/70 text-xs">{item.subtitle}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials — auto-sliding cards */}
      <section className="bg-cream py-16 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Alumni Voices"
            title="What They Remember"
            description="A few words from the people who walked these corridors before you."
          />
        </div>

        <div className="mt-12 group/slider overflow-hidden">
          <div className="flex gap-6 w-max animate-alumni-marquee group-hover/slider:[animation-play-state:paused] px-6">
            {[...alumniTestimonials, ...alumniTestimonials].map((t, i) => (
              <div
                key={`${t.id}-${i}`}
                className="glass-card w-[85vw] max-w-[420px] md:w-[560px] md:max-w-none shrink-0 rounded-3xl overflow-hidden flex items-stretch shadow-soft"
              >
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-center min-w-0">
                  <span className="text-[11px] font-heading font-semibold uppercase tracking-wide text-gold-dark mb-2">
                    {t.batch}
                  </span>
                  <Quote size={20} className="text-maroon/30 mb-2" />
                  <p className="text-maroon-dark text-sm md:text-base leading-relaxed line-clamp-4">
                    {t.quote}
                  </p>
                  <p className="mt-4 text-xs md:text-sm text-gray-500">
                    <span className="font-heading font-semibold text-maroon-dark">
                      {t.name}
                    </span>{" "}
                    &middot; {t.profession}
                  </p>
                </div>

                <button
                  onClick={() =>
                    t.video
                      ? setPlayingVideo({ src: t.video, alt: t.name })
                      : setLightbox({ image: t.photo, alt: t.name })
                  }
                  className="relative w-32 sm:w-44 md:w-56 shrink-0 group/photo"
                  aria-label={
                    t.video
                      ? `Play video from ${t.name}`
                      : `View photo of ${t.name}`
                  }
                >
                  <img
                    src={t.photo}
                    alt={t.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/photo:scale-110"
                  />
                  {t.video && (
                    <div className="absolute inset-0 bg-maroon-dark/20 flex items-center justify-center">
                      <span className="h-11 w-11 rounded-full bg-white/95 flex items-center justify-center shadow-soft group-hover/photo:scale-110 transition-transform">
                        <Play
                          size={16}
                          className="text-maroon ml-0.5"
                          fill="currentColor"
                        />
                      </span>
                    </div>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video modal */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setPlayingVideo(null)}
          >
            <button
              className="absolute top-5 right-5 text-white glass-card-dark rounded-full p-2"
              onClick={() => setPlayingVideo(null)}
              aria-label="Close video"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={playingVideo.src}
                controls
                autoPlay
                className="w-full aspect-video bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Photo lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-5 right-5 text-white glass-card-dark rounded-full p-2"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={lightbox.image}
              alt={lightbox.alt}
              className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes alumni-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-alumni-marquee {
          animation: alumni-marquee 45s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-alumni-marquee {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
