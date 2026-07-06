import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import Button from "../common/Button";
import EmblemBadge from "../common/EmblemBadge";
import { school } from "../../data/school";
import maryImage from "../../assets/mary.jpeg";
import emblemImage from "../../assets/emblem.png";

const navLinks = [
  { label: "Home", to: "/" },
  {
    label: "About",
    to: "/about",
    dropdown: [
      {
        label: "Our History",
        to: "/about#history",
        desc: "Since 1999 in Paiyanur",
      },
      {
        label: "Vision & Mission",
        to: "/about#vision",
        desc: "What drives us",
      },
      {
        label: "Principal's Message",
        to: "/about#principal",
        desc: "A word from leadership",
      },
      { label: "Management", to: "/about#management", desc: "Meet the team" },
    ],
  },
  { label: "Academics", to: "/academics" },
  { label: "Admissions", to: "/admissions" },
  {
    label: "Facilities",
    to: "/facilities",
    dropdown: [
      {
        label: "Library",
        to: "/facilities#library",
        desc: "A quiet place to read",
      },
      {
        label: "Labs",
        to: "/facilities#labs",
        desc: "Science & computer labs",
      },
      {
        label: "Transport",
        to: "/facilities#transport",
        desc: "GPS-tracked buses",
      },
      {
        label: "Smart Class",
        to: "/facilities#smart-class",
        desc: "Interactive boards",
      },
    ],
  },
  { label: "Gallery", to: "/gallery" },
  { label: "Achievements", to: "/achievements" },
  { label: "Contact", to: "/contact" },
];

function NavItem({ link, align = "center" }) {
  const [open, setOpen] = useState(false);

  if (!link.dropdown) {
    return (
      <NavLink
        to={link.to}
        className={({ isActive }) =>
          `relative font-heading text-[12.5px] font-semibold uppercase tracking-wide whitespace-nowrap px-3 py-2 rounded-full transition-all duration-200 ${
            isActive
              ? "bg-maroon text-white shadow-[0_4px_14px_rgba(122,30,30,0.30)]"
              : "text-gray-500 hover:text-maroon-dark hover:bg-maroon/[0.06]"
          }`
        }
      >
        {link.label}
      </NavLink>
    );
  }

  const alignClass =
    align === "left"
      ? "left-0"
      : align === "right"
      ? "right-0"
      : "left-1/2 -translate-x-1/2";

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className={`relative flex items-center gap-1 font-heading text-[12.5px] font-semibold uppercase tracking-wide whitespace-nowrap px-3 py-2 rounded-full transition-all duration-200 ${
          open
            ? "bg-maroon/[0.06] text-maroon-dark"
            : "text-gray-500 hover:text-maroon-dark hover:bg-maroon/[0.06]"
        }`}
        aria-expanded={open}
      >
        {link.label}
        <ChevronDown
          size={13}
          className={`transition-transform duration-300 ${
            open ? "rotate-180 text-gold-dark" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={`absolute ${alignClass} top-full pt-3 w-72 z-50`}
          >
            <div className="glass-card rounded-2xl p-2 overflow-hidden shadow-soft">
              {link.dropdown.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm text-gray-700 hover:bg-white/70 hover:text-maroon transition-colors group/item"
                >
                  <span>
                    <span className="block font-heading font-semibold text-maroon-dark group-hover/item:text-maroon">
                      {item.label}
                    </span>
                    <span className="block text-xs text-gray-500">
                      {item.desc}
                    </span>
                  </span>
                  <ArrowRight
                    size={15}
                    className="shrink-0 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-gold-dark"
                  />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    // Close the mobile drawer automatically if the viewport is resized up
    // to a desktop width while it's open, so state never gets stuck.
    const onResize = () => {
      if (window.innerWidth >= 1280) setDrawerOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-40 w-full max-w-[100vw] overflow-x-hidden glass-nav transition-shadow duration-300 ${
        scrolled ? "shadow-[0_8px_30px_rgba(122,30,30,0.10)]" : ""
      }`}
    >
      {/* thin gradient accent line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-maroon via-gold to-maroon bg-[length:200%_auto] animate-[shimmerMove_6s_linear_infinite]" />

      {/* Removed justify-between so brand + nav cluster together on the left;
          the right-side actions block below uses ml-auto to push itself to the edge. */}
      <div
        className={`w-full pl-2 pr-3 sm:pl-3 sm:pr-4 md:pl-4 md:pr-6 flex items-center gap-2 md:gap-3 transition-[padding] duration-300 ${
          scrolled ? "py-2.5" : "py-3.5 md:py-4"
        }`}
      >
        {/* Brand lockup — emblem image flush to the left edge + school name, never truncated */}
        <Link
          to="/"
          className="flex items-center gap-2.5 md:gap-3 shrink-0 min-w-0 group/brand"
        >
          <motion.div
            whileHover={{ rotate: -6, scale: 1.06 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="relative shrink-0"
          >
            <span className="absolute -inset-[3px] rounded-full bg-gradient-to-br from-gold via-gold-light to-maroon opacity-70 blur-[6px] group-hover/brand:opacity-100 transition-opacity duration-300" />
            <img
              src={emblemImage}
              alt={`${school.name} emblem`}
              className={`relative rounded-full object-cover ring-[3px] ring-white shadow-[0_6px_24px_rgba(122,30,30,0.28)] transition-all duration-300 ${
                scrolled
                  ? "h-12 w-12 md:h-14 md:w-14"
                  : "h-14 w-14 md:h-[4.5rem] md:w-[4.5rem] lg:h-[5rem] lg:w-[5rem]"
              }`}
            />
          </motion.div>
          <div className="leading-tight min-w-0">
            <p
              className={`font-heading font-extrabold text-maroon-dark tracking-tight whitespace-pre-line transition-all duration-300 ${
                scrolled
                  ? "text-base md:text-lg"
                  : "text-lg md:text-xl lg:text-2xl"
              }`}
            >
              {school.name}
            </p>
            <p className="text-[10px] md:text-xs font-bold text-gold-dark uppercase tracking-[0.2em] whitespace-nowrap mt-1">
              {school.place}
            </p>
          </div>
        </Link>

        {/* Divider between brand and nav */}
        <div className="hidden xl:block w-px self-stretch my-2 bg-gradient-to-b from-transparent via-maroon/15 to-transparent shrink-0" />

        {/* Desktop nav */}
        <nav className="hidden xl:flex items-center gap-0.5 shrink-0 glass-card rounded-full p-1.5 overflow-x-auto max-w-full">
          {navLinks.map((link, i) => (
            <NavItem
              key={link.label}
              link={link}
              align={
                i <= 1 ? "left" : i >= navLinks.length - 2 ? "right" : "center"
              }
            />
          ))}
        </nav>

        {/* Right side actions — ml-auto pushes this group to the far right
            now that the parent row no longer uses justify-between */}
        <div className="flex items-center gap-2 md:gap-12 shrink-0 ml-auto">
          <div className="hidden xl:block">
            <Button
              as={Link}
              to="/admissions"
              variant="solid"
              className="whitespace-nowrap text-[12.5px] px-4 py-2.5 animate-pulseGlow"
            >
              Admissions Open
            </Button>
          </div>

          {/* Mary image — now shown at the same xl breakpoint as the Admissions
              button, right after it, instead of only on ultra-wide 2xl screens */}
          <motion.div
            whileHover={{ rotate: 6, scale: 1.06 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="relative hidden xl:block shrink-0"
          >
            <span className="absolute -inset-[3px] rounded-full bg-gradient-to-br from-gold via-gold-light to-maroon opacity-70 blur-[6px] hover:opacity-100 transition-opacity duration-300" />
            <img
              src={maryImage}
              alt={`${school.name} patron`}
              className={`relative rounded-full object-cover ring-[3px] ring-white shadow-[0_6px_24px_rgba(122,30,30,0.28)] transition-all duration-300 ${
                scrolled ? "h-12 w-12" : "h-14 w-14 lg:h-[4.5rem] lg:w-[4.5rem]"
              }`}
            />
          </motion.div>

          {/* Mobile / tablet menu trigger */}
          <button
            className="xl:hidden text-maroon-dark glass-card rounded-full p-2.5 hover:shadow-soft transition-shadow shrink-0"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-maroon-dark/50 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              className="fixed top-0 right-0 h-full w-[86%] max-w-sm glass-card rounded-l-3xl z-50 overflow-y-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.32, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between p-5 border-b border-white/40 sticky top-0 glass-card z-10">
                <div className="flex items-center gap-2.5">
                  <EmblemBadge variant="school" className="h-9 w-9" />
                  <p className="font-heading font-bold text-maroon-dark">
                    Menu
                  </p>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full p-1.5 hover:bg-white/60 transition-colors"
                >
                  <X size={22} className="text-gray-500" />
                </button>
              </div>
              <div className="p-5 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.3 }}
                  >
                    {link.dropdown ? (
                      <div>
                        <button
                          className="w-full flex items-center justify-between py-3 font-heading text-gray-700"
                          onClick={() =>
                            setMobileDropdown(
                              mobileDropdown === link.label ? null : link.label
                            )
                          }
                          aria-expanded={mobileDropdown === link.label}
                        >
                          {link.label}
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${
                              mobileDropdown === link.label
                                ? "rotate-180 text-gold-dark"
                                : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileDropdown === link.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pl-4"
                            >
                              {link.dropdown.map((item) => (
                                <Link
                                  key={item.label}
                                  to={item.to}
                                  onClick={() => setDrawerOpen(false)}
                                  className="block py-2 text-sm text-gray-600 hover:text-maroon"
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={link.to}
                        onClick={() => setDrawerOpen(false)}
                        className="block py-3 font-heading text-gray-700 border-b border-gray-100 hover:text-maroon"
                      >
                        {link.label}
                      </Link>
                    )}
                  </motion.div>
                ))}

                <Button
                  as={Link}
                  to="/admissions"
                  onClick={() => setDrawerOpen(false)}
                  variant="solid"
                  className="mt-5 w-full"
                >
                  Admissions Open 2026-27
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
