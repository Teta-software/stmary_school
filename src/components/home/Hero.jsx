import { useRef, useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { GraduationCap, Users, Award, ArrowDown } from "lucide-react";
import Button from "../common/Button";
import { school } from "../../data/school";

const stats = [
  { icon: Users, value: "1200+", label: "Students" },
  { icon: Award, value: "25+", label: "Years of Excellence" },
  { icon: GraduationCap, value: "98%", label: "Pass Rate" },
];

const wordContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const word = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function AnimatedWords({ text, className }) {
  return (
    <motion.span
      variants={wordContainer}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {text.split(" ").map((w, i) => (
        <motion.span
          key={i}
          variants={word}
          style={{
            display: "inline-block",
            marginRight: "0.28em",
            willChange: "transform, filter",
          }}
        >
          {w}
        </motion.span>
      ))}
    </motion.span>
  );
}

function MagneticButton({ children, ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className="inline-block"
    >
      <Button {...props}>{children}</Button>
    </motion.div>
  );
}

// Typewriter with blinking cursor — starts after the heading finishes animating
function Typewriter({ text, startDelay = 1000, speed = 28, className }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let interval;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, startDelay, speed]);

  const done = count >= text.length;

  return (
    <p className={className}>
      {text.slice(0, count)}
      <motion.span
        animate={{ opacity: done ? [1, 0] : 1 }}
        transition={
          done ? { duration: 0.8, repeat: Infinity, ease: "steps(1)" } : {}
        }
        className="inline-block w-[2px] h-[1em] bg-gold-light ml-1 align-middle"
      />
    </p>
  );
}

// Ambient floating particles — deterministic random positions, generated once
function Particles({ count = 18 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 3 + 1.5,
        duration: Math.random() * 8 + 8,
        delay: Math.random() * 5,
        drift: Math.random() * 40 - 20,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden hidden md:block">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-gold-light/50"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, p.drift, 0],
            opacity: [0.15, 0.7, 0.15],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  // Cursor-driven parallax / tilt / glow
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 60, damping: 20 });
  const springY = useSpring(my, { stiffness: 60, damping: 20 });
  const imgX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const imgY = useTransform(springY, [-0.5, 0.5], [-10, 10]);
  const glowX = useTransform(springX, [-0.5, 0.5], ["30%", "70%"]);
  const glowY = useTransform(springY, [-0.5, 0.5], ["30%", "70%"]);
  const tiltX = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const tiltY = useTransform(springX, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  // Scroll-driven exit motion — hero scales down and fades as the user scrolls past it
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-maroon-dark"
    >
      <motion.div
        className="absolute inset-0 scale-110"
        style={{ x: imgX, y: imgY }}
      >
        <img
          src="https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=1600&h=1000&fit=crop"
          alt="St. Mary's Matriculation School building"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-maroon-dark via-maroon-dark/85 to-maroon-dark/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/90 via-transparent to-maroon-dark/40" />

      {/* subtle grain for texture/depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <motion.div
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          opacity: hovering ? 0.55 : 0.25,
          background: `radial-gradient(600px circle at ${glowX} ${glowY}, rgba(212,175,55,0.28), transparent 70%)`,
        }}
      />

      <Particles />

      <motion.div
        className="absolute w-72 h-72 rounded-full bg-gold/20 blur-3xl"
        style={{ top: "10%", right: "8%" }}
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-56 h-56 rounded-full bg-white/10 blur-3xl"
        style={{ bottom: "12%", right: "20%" }}
        animate={{ y: [0, -16, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <motion.div
        className="relative max-w-7xl mx-auto px-6 w-full"
        style={{ scale: scrollScale, opacity: scrollOpacity, y: scrollY }}
      >
        <div className="max-w-2xl">
          {/* Badge with animated gradient border + 3D tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              transformPerspective: 400,
            }}
            className="inline-block mb-6 rounded-full p-[1.5px] bg-[length:200%_auto] animate-gradient-shift"
          >
            <span className="flex items-center gap-2 text-gold-light text-xs font-bold uppercase tracking-wide px-4 py-2 rounded-full bg-maroon-dark/80 backdrop-blur-md">
              <GraduationCap size={14} /> Est. {school.established} &middot;
              Affiliated to {school.board}
            </span>
          </motion.div>

          <h1 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl leading-[1.12] mb-5">
            <AnimatedWords
              text="Welcome to"
              className="text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
            />{" "}
            <motion.span
              initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                delay: 0.55,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative inline-block"
            >
              <span
                className="bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift font-extrabold"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #F5D061 0%, #FFF4D6 25%, #D4AF37 50%, #FFF4D6 75%, #F5D061 100%)",
                  filter: "drop-shadow(0 3px 14px rgba(0,0,0,0.65))",
                }}
              >
                {school.name}
              </span>
            </motion.span>
          </h1>

          <Typewriter
            text={school.tagline}
            startDelay={1000}
            speed={26}
            className="text-white text-base md:text-lg font-medium mb-8 max-w-lg min-h-[1.75em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <MagneticButton as={Link} to="/admissions" variant="solid">
              Apply for Admission
            </MagneticButton>
            <MagneticButton as={Link} to="/facilities" variant="outline">
              Take a Virtual Tour
            </MagneticButton>
          </motion.div>

          <div className="flex flex-wrap gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 + i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-4 py-3"
              >
                <stat.icon className="text-gold-light" size={20} />
                <div>
                  <div className="text-white font-extrabold text-lg leading-none">
                    {stat.value}
                  </div>
                  <div className="text-white/70 text-xs font-medium">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: scrollOpacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/70"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] uppercase tracking-widest font-semibold">
          Scroll
        </span>
        <ArrowDown size={16} />
      </motion.div>
    </section>
  );
}
