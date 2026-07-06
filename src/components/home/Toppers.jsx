import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";
import TiltCard from "../ui/TiltCard";
import toppers from "../../data/toppers";

export default function Toppers() {
  return (
    <section className="py-16 md:py-28 px-6 max-w-7xl mx-auto">
      <SectionHeading eyebrow="Results 2025-26" title="Our Star Performers" />

      <div className="flex gap-8 overflow-x-auto no-scrollbar pb-6 px-1 snap-x">
        {toppers.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.05} className="snap-start shrink-0">
            <TiltCard glass="light" className="w-64 md:w-72 rounded-3xl p-8 text-center">
              <div className="relative inline-block mb-5">
                <img
                  src={t.photo}
                  alt={t.name}
                  className="h-32 w-32 md:h-36 md:w-36 rounded-full object-cover mx-auto border-4 border-gold/60 group-hover/tilt:border-gold transition-colors"
                />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gold text-maroon-dark text-xs font-bold px-3 py-1 rounded-full shadow-soft whitespace-nowrap group-hover/tilt:scale-110 transition-transform">
                  {t.percentage}
                </span>
              </div>
              <p className="font-heading font-semibold text-maroon-dark mt-3 text-lg">{t.name}</p>
              <p className="text-sm text-gray-500">{t.className}</p>
              <p className="text-sm font-medium text-gold-dark mt-2">
                {t.marks} marks
              </p>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link
          to="/achievements"
          className="inline-flex items-center gap-1.5 font-heading font-semibold text-maroon hover:text-maroon-dark group"
        >
          View All Results <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
