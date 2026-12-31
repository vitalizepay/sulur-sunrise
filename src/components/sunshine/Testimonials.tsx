const reviews = [
  { name: "Priya R.", role: "Mother of Aarav (UKG)", text: "My son comes home singing every day! The teachers are so loving and the activities are amazing. Best decision we made." },
  { name: "Karthik S.", role: "Father of Diya (Pre KG)", text: "The campus is safe, clean and so colorful. Diya looks forward to school every morning. Thank you Sunshine!" },
  { name: "Meena V.", role: "Mother of Vihaan (Day Care)", text: "As a working mom, I have complete peace of mind. The staff treats my baby like their own. Truly grateful." },
  { name: "Anand P.", role: "Father of Sara (LKG)", text: "Sara has grown so confident and creative. The teachers focus on each child individually. Highly recommend." },
];

const Testimonials = () => (
  <section id="parents" className="bg-lilac py-20 md:py-28">
    <div className="container">
      <h2>What parents tell us</h2>
      <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2">
        {reviews.map((r, i) => (
          <figure key={r.name} className={i % 2 ? "md:mt-10" : ""}>
            <blockquote className="relative rounded-[2rem] bg-white p-7 text-lg after:absolute after:-bottom-5 after:left-10 after:border-r-[28px] after:border-t-[22px] after:border-r-transparent after:border-t-white md:p-8 md:text-xl">
              {r.text}
            </blockquote>
            <figcaption className="mt-7 pl-10"><span className="font-display text-xl font-bold">{r.name}</span><br />{r.role}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
