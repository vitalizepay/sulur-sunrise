import { useState } from "react";
import { motion } from "framer-motion";

/** Each doodle is a set of single crayon strokes on a 120 x 120 page. */
const activities = [
  { name: "Drawing", colour: "#D92B36", d: ["M20 96h80", "M30 96V56l30-26l30 26v40", "M52 96V72h16v24", "M88 22a9 9 0 1 0 .1 0", "M14 60q8-14 12 0"] },
  { name: "Art & Craft", colour: "#E8590C", d: ["M38 84a13 13 0 1 0 .1 0", "M82 84a13 13 0 1 0 .1 0", "M46 86L82 18", "M74 86L38 18"] },
  { name: "Musical Instruments", short: "Music", colour: "#F2A900", d: ["M42 88V30l44-10v58", "M42 46l44-10", "M42 88a11 9 0 1 1-1-3", "M86 78a11 9 0 1 1-1-3"] },
  { name: "Dance", colour: "#C2337F", d: ["M60 14a10 10 0 1 0 .1 0", "M60 34v20", "M60 42Q40 40 30 20", "M60 42Q82 44 94 28", "M60 54L36 82q24 10 48 0Z", "M50 86v20", "M70 86l14 16"] },
  { name: "Yoga", colour: "#7B3F98", d: ["M60 30a10 10 0 1 0 .1 0", "M60 50v28", "M60 56Q36 44 60 10", "M60 56Q84 44 60 10", "M60 78Q20 78 22 96Q50 100 74 92", "M60 78Q100 78 98 96Q70 100 46 92"] },
  { name: "Chess", colour: "#1746C9", d: ["M60 18a16 16 0 1 0 .1 0", "M44 54h32", "M52 54q2 24-12 38", "M68 54q-2 24 12 38", "M32 92h56v12H32Z"] },
  { name: "Tuition", colour: "#0E86B8", d: ["M60 36Q40 22 16 30v60q24-8 44 6", "M60 36Q80 22 104 30v60q-24-8-44 6", "M60 36v60", "M28 48q10-3 20 1M28 64q10-3 20 1M72 49q10-4 20-1M72 65q10-4 20-1"] },
  { name: "Fitness", colour: "#0F7F86", d: ["M60 16a10 10 0 1 0 .1 0", "M60 36v34", "M60 44L30 24", "M60 44L90 24", "M60 70L36 100", "M60 70L84 100", "M40 112h40"] },
  { name: "Karate", colour: "#1E8A3C", d: ["M44 14a10 10 0 1 0 .1 0", "M44 34l4 36", "M46 44L74 36", "M45 48L24 58L36 66", "M38 66l20-2", "M48 70L100 52", "M48 70L42 106"] },
  { name: "Handwriting", colour: "#7A4A25", d: ["M14 40h92M14 88h92", "M46 62a14 14 0 1 0 0 14V52v30q2 8 10 4", "M66 36v50q18 6 18-12t-18-8"] },
];

const Activities = () => {
  const [on, setOn] = useState(0);
  const a = activities[on];

  return (
    <section id="activities" className="overflow-hidden bg-sun py-20 md:py-28">
      <div className="container grid items-end gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <h2>Pick a crayon, find an activity</h2>
          <p className="mt-4 max-w-[32rem] text-lg">Ten ways to play, move and make beyond the classroom, so children can explore what they love.</p>
          <div className="mt-8 max-w-md rotate-1 bg-white p-6" aria-live="polite">
            <svg viewBox="0 0 120 120" aria-hidden="true" className="mx-auto h-52 w-52 md:h-60 md:w-60">
              {a.d.map((d, i) => (
                <motion.path key={`${on}-${i}`} d={d} fill="none" stroke={a.colour} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ pathLength: { duration: 0.4, delay: i * 0.16 }, opacity: { duration: 0.01, delay: i * 0.16 } }} />
              ))}
            </svg>
            <p className="mt-2 text-center font-display text-3xl font-extrabold">{a.name}</p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-b-xl pt-4">
          <div className="flex items-end justify-center gap-[2px] px-3 sm:gap-1.5 sm:px-6">
            {activities.map((c, i) => (
              <motion.button
                key={c.name}
                type="button"
                aria-label={c.name}
                aria-pressed={on === i}
                onClick={() => setOn(i)}
                animate={{ y: on === i ? 0 : 58 }}
                whileHover={{ y: on === i ? 0 : 38 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="flex h-[21rem] min-w-0 flex-1 flex-col items-center md:h-[25rem]"
              >
                <span className="h-10 w-[46%] shrink-0 rounded-t-full" style={{ background: c.colour }} />
                <span className="-mt-1 h-3 w-[78%] shrink-0 rounded-t-md brightness-90" style={{ background: c.colour }} />
                <span className="flex w-full flex-1 justify-center rounded-t-md pt-5" style={{ background: c.colour }}>
                  <span className="flex h-40 w-full items-center justify-center border-y-4 border-ink/70 bg-white md:h-48">
                    <span className="rotate-180 whitespace-nowrap font-display text-[1.05rem] font-bold leading-none text-ink [writing-mode:vertical-rl] md:text-xl">{c.short ?? c.name}</span>
                  </span>
                </span>
              </motion.button>
            ))}
          </div>
          <div aria-hidden="true" className="relative z-10 -mt-24 flex h-40 items-center justify-center rounded-b-xl bg-royal">
            <span className="font-display text-4xl font-black text-white md:text-6xl">Sunshine</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Activities;
