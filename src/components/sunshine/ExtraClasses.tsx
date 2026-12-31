import { motion } from "framer-motion";

/** `ask` is the matching option on the enquiry form. Each doodle is drawn on a 120 x 120 page. */
export const extraClasses = [
  { title: "Silambam", ask: "Silambam", desc: "The Tamil art of the bamboo staff.", bg: "bg-sun", colour: "#D92B36", d: ["M12 98L108 18", "M56 16a10 10 0 1 0 .1 0", "M56 36v36", "M56 44L34 80", "M56 44L82 40", "M56 72L36 108", "M56 72L82 106"] },
  { title: "Karate", ask: "Karate", desc: "Strong kicks, sharp focus and self-discipline.", bg: "bg-rose", colour: "#16235E", d: ["M44 14a10 10 0 1 0 .1 0", "M44 34l4 36", "M46 44L74 36", "M45 48L24 58L36 66", "M38 66l20-2", "M48 70L100 52", "M48 70L42 106"] },
  { title: "Western dance", ask: "Western Dance", desc: "Music, rhythm and moves to show off at home.", bg: "bg-lilac", colour: "#C2337F", d: ["M52 14a10 10 0 1 0 .1 0", "M52 34L58 68", "M54 42L28 30L18 46", "M54 42L82 34L96 14", "M58 68L36 84L40 108", "M58 68L84 82L78 108", "M100 50v22M100 50l12-4M100 72a6 5 0 1 1-1-2"] },
  { title: "Drawing", ask: "Drawing", desc: "Pencils, crayons and big ideas on paper.", bg: "bg-[#8ED6A0]", colour: "#E8590C", d: ["M30 90L38 66L86 18L102 34L54 82Z", "M38 66L54 82", "M76 28L92 44", "M16 106q12-12 24 0t24 0t24 0t16-2"] },
  { title: "Day care from 8 months", ask: "Day Care", desc: "Gentle, watchful care for babies from 8 months old.", bg: "bg-lilac", colour: "#0E86B8", d: ["M18 54H96Q96 90 58 90Q20 90 18 54Z", "M58 54V18Q92 20 96 54", "M96 54L110 38", "M36 94a8 8 0 1 0 .1 0", "M80 94a8 8 0 1 0 .1 0"] },
  { title: "All-subject tuition", ask: "Tuition (All Subjects)", desc: "Patient help with every school subject.", bg: "bg-[#8ED6A0]", colour: "#1746C9", d: ["M60 36Q40 22 16 30v60q24-8 44 6", "M60 36Q80 22 104 30v60q-24-8-44 6", "M60 36v60", "M28 48q10-3 20 1M28 64q10-3 20 1M72 49q10-4 20-1M72 65q10-4 20-1"] },
  { title: "9th and 10th grade", ask: "9th & 10th Grade Classes", desc: "Special extra classes for the big school years.", bg: "bg-sun", colour: "#7B3F98", d: ["M60 24L110 46L60 68L10 46Z", "M32 56V82Q60 100 88 82V56", "M100 50V84", "M100 84l-6 16h12Z"] },
  { title: "Hindi Sabha exams", ask: "Hindi Sabha Exams", desc: "Coaching for each Hindi exam level.", bg: "bg-rose", colour: "#1E8A3C", d: ["M14 22H106V84H62L40 104V84H14Z"], letter: "अ" },
];

/** Posters pegged on a string, the way classwork hangs along a classroom wall. */
const ExtraClasses = ({ onAsk }: { onAsk: (program: string) => void }) => (
  <section id="extra-classes" className="overflow-hidden bg-wall py-20 md:py-28">
    <div className="container">
      <h2 className="max-w-3xl">Extra classes, from babies to 10th grade</h2>
      <p className="mt-4 max-w-[36rem] text-lg">Swing a staff, learn a dance or get ready for an exam. Choose a class and ask us about it.</p>
      <ul className="mt-12 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        {extraClasses.map((c, i) => (
          <li key={c.title} className="relative flex flex-col px-1.5 pt-9 sm:px-3.5">
            <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 h-9 w-full">
              <path d="M0 2Q50 24 100 2" fill="none" stroke="#16235E" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
            <motion.div
              initial={{ rotate: i % 2 ? 7 : -7 }}
              whileInView={{ rotate: i % 2 ? 1.2 : -1.2 }}
              whileHover={{ rotate: i % 2 ? -2 : 2 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 70, damping: 5 }}
              className={`${c.bg} relative flex flex-1 origin-top flex-col rounded-lg p-3 sm:p-5`}
            >
              <span aria-hidden="true" className="absolute -top-5 left-1/2 h-9 w-3.5 -translate-x-1/2 rounded-sm bg-[#C98B4B]" />
              <div className="rounded-md bg-white p-3">
                <svg viewBox="0 0 120 120" aria-hidden="true" className="mx-auto h-24 w-24 sm:h-36 sm:w-36">
                  {c.d.map((d, n) => (
                    <motion.path key={d} d={d} fill="none" stroke={c.colour} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ pathLength: { duration: 0.4, delay: 0.2 + n * 0.14 }, opacity: { duration: 0.01, delay: 0.2 + n * 0.14 } }} />
                  ))}
                  {c.letter && <text x="60" y="70" textAnchor="middle" fontSize="40" fontWeight="700" fill={c.colour}>{c.letter}</text>}
                </svg>
              </div>
              <h3 className="mt-4 text-xl sm:text-2xl">{c.title}</h3>
              <p className="mt-1.5">{c.desc}</p>
              <a href="#admissions" onClick={() => onAsk(c.ask)} aria-label={`Ask about ${c.title}`} className="mt-auto inline-flex min-h-[2.75rem] w-fit items-center pt-2 font-display text-lg font-bold underline decoration-2 underline-offset-4">
                Ask about it
              </a>
            </motion.div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ExtraClasses;
