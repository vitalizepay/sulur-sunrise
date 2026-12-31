import { useState } from "react";
import { motion } from "framer-motion";
import handwriting from "@/assets/handwriting.webp";
import { creatures } from "./creatures";

const steps = [
  { title: "Play Group", desc: "Where tiny tots make their first friends through play.", bg: "bg-sun", h: "lg:h-[15rem]", w: "w-[82%]" },
  { title: "Pre KG", desc: "Creative foundations with colours, sounds and stories.", bg: "bg-rose", h: "lg:h-[19rem]", w: "w-[88%]" },
  { title: "LKG", desc: "Letters, numbers and curiosity-led discovery.", bg: "bg-lilac", h: "lg:h-[23rem]", w: "w-[94%]" },
  { title: "UKG", desc: "School-ready skills with confidence and joy.", bg: "bg-[#8ED6A0]", h: "lg:h-[27rem]", w: "w-full" },
];
const alongside = [
  { title: "Day Care", desc: "Safe, loving care for your little ones throughout the day." },
  { title: "After School Care", desc: "Homework help, snacks and play after school hours." },
];

const Programs = ({ onAsk }: { onAsk: (program: string) => void }) => {
  const [active, setActive] = useState(0);
  const duck = creatures[3].art;
  const ask = (p: string, colour = "text-royal") => (
    <a href="#admissions" onClick={() => onAsk(p)} className={`inline-flex min-h-[2.75rem] items-center font-display text-lg font-bold underline decoration-2 underline-offset-4 ${colour}`}>
      Ask about {p}
    </a>
  );

  return (
    <section id="programs" className="overflow-hidden pt-20 md:pt-28">
      <div className="container">
        <div className="max-w-2xl lg:mb-[-9rem] lg:max-w-[30rem]">
          <h2>Four little steps to big school</h2>
          <p className="mt-4 text-lg">Children start in Play Group and climb to UKG, ready for Class 1. Tap a step to help the duckling up.</p>
        </div>

        <ol className="mt-24 flex flex-col items-end gap-3 lg:mt-0 lg:flex-row lg:gap-0">
          {steps.map((s, i) => (
            <li key={s.title} className={`relative ${s.w} lg:w-1/4 lg:pt-28`}>
              {active === i && (
                <motion.div layoutId="duckling" transition={{ type: "spring", stiffness: 170, damping: 15 }} className="pointer-events-none absolute right-5 -top-[62px] z-10 h-20 w-20 lg:left-1/2 lg:right-auto lg:-ml-14 lg:top-2 lg:h-28 lg:w-28">
                  <motion.svg key={active} viewBox="0 0 100 100" aria-hidden="true" animate={{ y: [0, -46, 0], rotate: [0, -10, 0] }} transition={{ duration: 0.55 }}>{duck}</motion.svg>
                </motion.div>
              )}
              <div className={`${s.bg} ${s.h} relative flex flex-col rounded-t-lg p-6 max-lg:rounded-b-lg`}>
                <button type="button" onClick={() => setActive(i)} aria-pressed={active === i} className="text-left after:absolute after:inset-0">
                  <h3 className="text-3xl font-extrabold">{s.title}</h3>
                </button>
                <p className="mt-2 max-w-[17rem]">{s.desc}</p>
                <div className="relative z-[1] mt-auto w-fit pt-2">{ask(s.title, "text-ink")}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-ink py-14 text-white max-lg:mt-12">
        <div className="container grid gap-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.35fr]">
          {alongside.map((a) => (
            <div key={a.title}>
              <h3>{a.title}</h3>
              <p className="mb-2 mt-2 max-w-[20rem]">{a.desc}</p>
              {ask(a.title, "text-sun")}
            </div>
          ))}
          <div className="flex items-center gap-5">
            <img src={handwriting} alt="" width={512} height={512} loading="lazy" className="h-32 w-32 shrink-0 rounded-full bg-white object-cover" />
            <div>
              <h3>Handwriting Classes</h3>
              <p className="mb-2 mt-2">Neat writing and fine motor skills through fun practice.</p>
              {ask("Handwriting Classes", "text-sun")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
