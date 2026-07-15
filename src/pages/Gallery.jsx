import { useState } from "react";
import { X, Trophy, MapPin, GraduationCap, ZoomIn, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/common/Reveal";
import TiltCard from "../components/ui/TiltCard";
import gallery from "../data/gallery";
import participants from "../data/participants";

const categories = ["All", "Events", "Sports", "Campus", "Activities"];
const levels = ["All", "Zonal", "District", "State"];

const levelStyles = {
  Zonal: "bg-gold/15 text-gold-dark",
  District: "bg-maroon/10 text-maroon",
  State: "bg-emerald-100 text-emerald-700",
};

const ROWS = 4;
const PHOTOS_PER_ROW = 3;

// Builds exactly ROWS rows, each with PHOTOS_PER_ROW photos + 1 video.
// Cycles through whatever photos/videos are available in the current
// filter (repeating them if there aren't enough) so the structure is
// always a fixed 4-row grid, never fewer, never more.
function buildRows(photoItems, videoItems) {
  if (photoItems.length === 0 && videoItems.length === 0) return [];

  const rows = [];
  for (let r = 0; r < ROWS; r++) {
    const photos = [];
    for (let p = 0; p < PHOTOS_PER_ROW; p++) {
      if (photoItems.length === 0) break;
      const idx = (r * PHOTOS_PER_ROW + p) % photoItems.length;
      photos.push(photoItems[idx]);
    }
    const video =
      videoItems.length > 0 ? videoItems[r % videoItems.length] : null;
    rows.push({ photos, video });
  }
  return rows;
}

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const [activeLevel, setActiveLevel] = useState("All");
  const [selectedParticipant, setSelectedParticipant] = useState(null);
  const [playingVideo, setPlayingVideo] = useState(null);

  const filtered =
    active === "All" ? gallery : gallery.filter((g) => g.category === active);

  const photoItems = filtered.filter((g) => g.type !== "video");
  const videoItems = filtered.filter((g) => g.type === "video");
  const rows = buildRows(photoItems, videoItems);

  const filteredParticipants =
    activeLevel === "All"
      ? participants
      : participants.filter((p) => p.level === activeLevel);

  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="Moments from classrooms, playgrounds, stages and everything in between."
      />

      <section className="py-16 md:py-20 px-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2.5 rounded-full text-sm font-heading font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
                active === c
                  ? "bg-maroon text-white"
                  : "bg-cream text-gray-600 hover:bg-gold/20"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Fixed 4-row layout. Each row = 3 portrait photos + 1 landscape
            video, sized with real aspect ratios (not just span tricks) so
            photos are always visibly taller-than-wide and the video is
            always visibly wider-than-tall. Rows scroll horizontally on
            narrow screens so the 3+1 shape never gets squished — it just
            scrolls instead of distorting. */}
        <div className="flex flex-col gap-3 md:gap-4">
          {rows.map((row, r) => (
            <div
              key={r}
              className="flex items-stretch gap-3 md:gap-4 overflow-x-auto h-40 sm:h-52 md:h-60 lg:h-72 pb-1"
            >
              {row.photos.map((g, p) => (
                <Reveal
                  key={`${g.id}-r${r}p${p}`}
                  delay={(p % 4) * 0.04}
                  className="h-full shrink-0"
                >
                  <TiltCard
                    as="button"
                    onClick={() => setLightbox(g)}
                    lift={false}
                    spotlightColor="rgba(255,255,255,0.4)"
                    className="block h-full aspect-[3/4] rounded-2xl cursor-pointer"
                  >
                    <img
                      src={g.image}
                      alt={g.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/tilt:scale-110"
                    />
                    <div className="absolute inset-0 bg-maroon-dark/0 group-hover/tilt:bg-maroon-dark/30 transition-colors duration-300 flex items-center justify-center">
                      <ZoomIn
                        size={24}
                        className="text-white opacity-0 scale-75 group-hover/tilt:opacity-100 group-hover/tilt:scale-100 transition-all duration-300"
                      />
                    </div>
                  </TiltCard>
                </Reveal>
              ))}

              {row.video && (
                <Reveal
                  key={`${row.video.id}-r${r}v`}
                  delay={0.16}
                  className="h-full shrink-0"
                >
                  <TiltCard
                    as="button"
                    onClick={() =>
                      setPlayingVideo({
                        src: row.video.video,
                        alt: row.video.alt,
                      })
                    }
                    lift={false}
                    spotlightColor="rgba(255,255,255,0.4)"
                    className="block h-full aspect-[16/10] rounded-2xl cursor-pointer"
                  >
                    <img
                      src={row.video.image}
                      alt={row.video.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/tilt:scale-110"
                    />
                    <div className="absolute inset-0 bg-maroon-dark/30 group-hover/tilt:bg-maroon-dark/45 transition-colors duration-300 flex items-center justify-center">
                      <span className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-white/95 flex items-center justify-center shadow-soft group-hover/tilt:scale-110 transition-transform">
                        <Play
                          size={20}
                          className="text-maroon ml-1"
                          fill="currentColor"
                        />
                      </span>
                    </div>
                    <span className="absolute bottom-3 left-3 text-[11px] font-heading font-semibold uppercase tracking-wide text-white bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      Video
                    </span>
                  </TiltCard>
                </Reveal>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Competitions"
            title="Participants & Achievers"
            description="Students who represented St. Mary's at zonal, district and state-level events. Tap a card for details."
          />

          <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => setActiveLevel(l)}
                className={`px-5 py-2.5 rounded-full text-sm font-heading font-medium transition-all duration-200 hover:scale-105 active:scale-95 ${
                  activeLevel === l
                    ? "bg-maroon text-white"
                    : "bg-white text-gray-600 hover:bg-gold/20"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-5 md:gap-6">
            {filteredParticipants.map((p, i) => (
              <Reveal key={p.id} delay={(i % 8) * 0.05}>
                <motion.button
                  layoutId={`participant-${p.id}`}
                  onClick={() => setSelectedParticipant(p)}
                  whileHover={{ y: -4, scale: 1.005 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  className="glass-card w-full rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {/* Picture */}
                  <img
                    src={p.photo}
                    alt={p.name}
                    loading="lazy"
                    className="h-20 w-20 md:h-24 md:w-24 rounded-full object-cover border-4 border-gold/40 shrink-0"
                  />

                  <div className="min-w-0">
                    <p className="font-heading font-semibold text-maroon-dark text-sm md:text-base">
                      {p.name}
                    </p>
                    <p className="text-xs text-gray-500">{p.grade}</p>
                  </div>

                  {/* Rank — in the middle */}
                  <div className="flex flex-col items-center shrink-0 sm:px-6 sm:border-x sm:border-gray-200/70">
                    <span className="text-[10px] uppercase tracking-wide text-gray-400 font-medium">
                      Rank
                    </span>
                    <span className="font-heading font-bold text-gold-dark text-sm md:text-base whitespace-nowrap">
                      {p.position}
                    </span>
                    <span
                      className={`inline-block mt-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        levelStyles[p.level]
                      }`}
                    >
                      {p.level}
                    </span>
                  </div>

                  {/* Description — last */}
                  <p className="text-xs md:text-sm text-gray-500 sm:ml-auto">
                    {p.event}
                  </p>
                </motion.button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedParticipant && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedParticipant(null)}
          >
            <motion.div
              layoutId={`participant-${selectedParticipant.id}`}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-3xl shadow-2xl max-w-sm w-full p-7 text-center relative"
            >
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                onClick={() => setSelectedParticipant(null)}
                aria-label="Close"
              >
                <X size={22} />
              </button>
              <img
                src={selectedParticipant.photo}
                alt={selectedParticipant.name}
                className="h-24 w-24 rounded-full object-cover mx-auto border-4 border-gold/50"
              />
              <p className="font-heading font-bold text-lg text-maroon-dark mt-4">
                {selectedParticipant.name}
              </p>
              <p className="text-sm text-gray-500">
                {selectedParticipant.grade}
              </p>

              <div className="mt-5 space-y-3 text-left">
                <div className="flex items-center gap-3 bg-white/50 rounded-xl px-4 py-3">
                  <Trophy size={18} className="text-gold-dark shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500">Event</p>
                    <p className="text-sm font-medium text-maroon-dark">
                      {selectedParticipant.event}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white/50 rounded-xl px-4 py-3">
                  <MapPin size={18} className="text-gold-dark shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500">Level</p>
                    <p className="text-sm font-medium text-maroon-dark">
                      {selectedParticipant.level}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white/50 rounded-xl px-4 py-3">
                  <GraduationCap
                    size={18}
                    className="text-gold-dark shrink-0"
                  />
                  <div>
                    <p className="text-xs text-gray-500">Result</p>
                    <p className="text-sm font-medium text-maroon-dark">
                      {selectedParticipant.position}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
    </>
  );
}
