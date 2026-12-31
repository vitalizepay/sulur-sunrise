const link = "font-display text-2xl font-bold text-royal underline decoration-sun decoration-4 underline-offset-8 [overflow-wrap:anywhere]";

const Contact = () => (
  <section id="contact" className="py-20 md:py-28">
    <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <div>
        <h2>Find us near KR Supermarket</h2>
        <address className="mt-6 text-lg not-italic">
          Sunshine Pre School &amp; Academy<br />2/3 Kumaran Nagar, Vilankuruchi Road<br />Coimbatore 641035
        </address>
        <ul className="mt-8 space-y-5">
          <li><a className={link} href="tel:+917871715444">78717 15444</a></li>
          <li><a className={link} href="tel:+917373256444">73732 56444</a></li>
          <li><a className={`${link} !text-lg`} href="mailto:Sunshinepreschool26@gmail.com">Sunshinepreschool26@gmail.com</a></li>
        </ul>
      </div>
      <iframe src="https://www.google.com/maps?q=Vilankurichi+Road+Coimbatore&output=embed" className="h-[26rem] w-full rounded-2xl border-0 bg-wall lg:h-full lg:min-h-[28rem]" loading="lazy" title="Map showing Vilankurichi Road, Coimbatore" />
    </div>
  </section>
);

export default Contact;
