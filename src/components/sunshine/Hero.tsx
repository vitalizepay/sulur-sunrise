import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Phone } from "lucide-react";
import { creatures } from "./creatures";

const Sun = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 120, damping: 16 });
  const y = useSpring(my, { stiffness: 120, damping: 16 });

  useEffect(() => {
    const look = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.75) * 16);
      my.set((e.clientY / window.innerHeight - 0.3) * 14);
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [mx, my]);

  return (
    <motion.svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      initial={{ y: 320 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 38, damping: 11 }}
      className="pointer-events-none absolute -right-16 -top-4 w-52 sm:w-72 lg:right-[5%] lg:top-6 lg:w-[25rem]"
    >
      <g className="sun-rays">
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x="189" y={i % 2 ? 14 : 28} width="22" height={i % 2 ? 58 : 42} rx="11" fill={i % 2 ? "#FFB700" : "#F58B2B"} transform={`rotate(${(i * 360) / 14} 200 200)`} />
        ))}
      </g>
      <circle cx="200" cy="200" r="116" fill="#FFCB2E" />
      <circle cx="138" cy="226" r="17" fill="#F9A03F" /><circle cx="262" cy="226" r="17" fill="#F9A03F" />
      <circle cx="162" cy="184" r="23" fill="#fff" /><circle cx="238" cy="184" r="23" fill="#fff" />
      <motion.g style={{ x, y }}>
        <circle cx="162" cy="184" r="12" fill="#16235E" /><circle cx="238" cy="184" r="12" fill="#16235E" />
        <circle cx="166" cy="179" r="4" fill="#fff" /><circle cx="242" cy="179" r="4" fill="#fff" />
      </motion.g>
      <path d="M154 232q46 58 92 0Z" fill="#B3202A" /><path d="M176 253q24-12 48 0q-24 18-48 0Z" fill="#F58BA8" />
    </motion.svg>
  );
};

const Tulip = ({ x, h, fill, delay }: { x: number; h: number; fill: string; delay: number }) => (
  <g transform={`translate(${x} ${120 - h})`}>
    <g className="sway" style={{ animationDelay: `${delay}s` }}>
      <path d={`M0 0V${h}`} stroke="#1E8A3C" strokeWidth="5" />
      <path d={`M0 ${h * 0.75}q-20-6-20-26q20 4 20 26ZM0 ${h * 0.85}q20-6 20-26q-20 4-20 26Z`} fill="#2FA24E" />
      <path d="M-14-22q7 3 7 9q3-10 7-14q4 4 7 14q0-6 7-9q5 27-14 27T-14-22Z" fill={fill} />
    </g>
  </g>
);

const Hero = () => {
  const [found, setFound] = useState<number | null>(null);

  // Show one animal by itself so parents and children see that the letters can be tapped.
  useEffect(() => {
    const t = setTimeout(() => setFound((f) => f ?? 1), 1900);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-wall pt-24">
      <Sun />
      <div className="container relative z-10 flex-1 pb-6 pt-24 sm:pt-16 lg:pt-4">
        <p className="mb-4 w-fit -rotate-1 rounded-lg bg-white px-4 pb-1 pt-1.5 font-display text-lg font-bold">Admissions open for 2026–2027</p>
        <h1 className="max-w-[11ch] text-[clamp(3.4rem,8vw,6.75rem)] font-black leading-[0.92] tracking-[-0.02em] text-royal">Little steps, big dreams!</h1>
        <p className="mt-5 max-w-[34rem] text-lg md:text-xl">
          Sunshine Pre School &amp; Academy is a play-based preschool and day care in Coimbatore, where every little learner is safe, loved and busy making things.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
          <a href="#admissions" className="btn btn-sun">Book a visit</a>
          <a href="tel:+917871715444" className="inline-flex min-h-[3rem] items-center gap-2 font-display text-xl font-bold text-royal underline decoration-sun decoration-4 underline-offset-8">
            <Phone className="h-5 w-5" aria-hidden="true" /> 78717 15444
          </a>
        </div>
      </div>

      {/* The A to H wall from the playground */}
      <div className="relative mt-20 sm:mt-24 lg:mt-14">
        <div className="container relative flex items-end justify-between gap-0 px-3 sm:px-6">
          {creatures.map((c, i) => (
            <motion.button
              key={c.letter}
              type="button"
              aria-label={`${c.letter} for ${c.word}`}
              aria-pressed={found === i}
              onClick={() => setFound(found === i ? null : i)}
              initial={{ y: -420, rotate: i % 2 ? 18 : -18 }}
              animate={{ y: 0, rotate: i % 2 ? 3 : -4 }}
              transition={{ type: "spring", stiffness: 130, damping: 11, delay: 0.25 + i * 0.09 }}
              whileTap={{ scaleY: 0.85, scaleX: 1.08 }}
              className="relative flex-1 origin-bottom cursor-pointer select-none touch-manipulation"
            >
              <AnimatePresence>
                {found === i && (
                  <motion.svg
                    key="art"
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                    initial={{ y: "75%", scale: 0.4, opacity: 0 }}
                    animate={{ y: "0%", scale: 1, opacity: 1 }}
                    exit={{ y: "75%", scale: 0.4, opacity: 0, transition: { duration: 0.16 } }}
                    transition={{ type: "spring", stiffness: 260, damping: 13 }}
                    className="absolute bottom-[64%] left-1/2 -ml-[34px] w-[68px] sm:-ml-[52px] sm:w-[104px] lg:-ml-[56px] lg:w-[112px]"
                  >
                    {c.art}
                  </motion.svg>
                )}
              </AnimatePresence>
              <span className="relative block text-center font-display text-[clamp(3.6rem,12.5vw,9rem)] font-black leading-[0.86]" style={{ color: c.colour }}>{c.letter}</span>
            </motion.button>
          ))}
        </div>

        <div className="pointer-events-none relative z-10 -mt-7 sm:-mt-12">
          <svg viewBox="0 0 1440 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="block h-28 w-full sm:h-32">
            {[60, 235, 410, 590, 765, 935, 1110, 1290, 1400].map((x, i) => (
              <Tulip key={x} x={x} h={[62, 44, 58, 40, 64, 46, 60, 42, 56][i]} fill={["#D92B36", "#FFCB2E", "#F2699A", "#fff"][i % 4]} delay={-i * 0.7} />
            ))}
            <path d="M0 96Q30 60 40 92Q62 50 78 90Q110 66 124 92Q240 70 360 94Q376 58 392 92Q412 62 428 92Q560 74 690 92Q704 56 722 90Q742 60 760 92Q900 74 1040 94Q1052 58 1072 92Q1092 66 1108 92Q1230 72 1330 94Q1346 54 1364 92Q1390 62 1440 96V172H0Z" fill="#1E8A3C" />
          </svg>
          <p aria-live="polite" className="absolute inset-x-0 bottom-3 px-4 text-center font-display text-lg font-bold text-white sm:bottom-5 sm:text-2xl">
            {found === null ? "Tap a letter. Someone is hiding behind it." : `${creatures[found].letter} is for ${creatures[found].word}. Who is next?`}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
