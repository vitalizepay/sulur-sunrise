import exterior from "@/assets/school-exterior.webp";

const points = [
  { title: "Loving, caring teachers", desc: "Trained educators who treat every child like family." },
  { title: "Play-based curriculum", desc: "Learning through fun, hands-on, joyful experiences." },
  { title: "Whole-child development", desc: "Physical, social, emotional and cognitive growth." },
];

const About = () => (
  <section id="about" className="bg-rose py-20 md:py-28">
    <div className="container grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <figure className="-rotate-2 bg-white p-3 pb-4 md:p-4">
        <img src={exterior} alt="The Sunshine Pre School gate, with a painted wall, balloons and a shady tree" width={1500} height={1000} loading="lazy" className="aspect-[3/2] w-full object-cover" />
        <figcaption className="pt-3 text-center font-display text-lg font-bold">Our gate on Vilankuruchi Road</figcaption>
      </figure>
      <div>
        <h2>Every child is different. We start there.</h2>
        <p className="mt-5 max-w-[34rem] text-lg">
          We believe every child is unique and full of potential. Play, creativity and care come together here to help your little one grow into a confident, curious and kind young learner.
        </p>
        <dl className="mt-8 space-y-5">
          {points.map((p) => (
            <div key={p.title} className="border-l-[6px] border-white pl-5">
              <dt className="font-display text-xl font-bold">{p.title}</dt>
              <dd>{p.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default About;
