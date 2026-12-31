import { Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/sunshine-logo.webp";
import { links } from "./Navbar";

const Footer = () => (
  <footer className="bg-white">
    <svg viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true" className="block h-12 w-full"><path d="M0 60Q24 14 40 54Q70 4 92 54Q250 30 400 56Q420 8 442 54Q470 20 490 56Q700 32 900 56Q922 6 946 54Q972 18 990 56Q1180 34 1340 56Q1360 10 1384 54Q1410 20 1440 60V71H0Z" fill="#1E8A3C" /></svg>
    <div className="bg-leaf pb-28 pt-8 text-white sm:pb-10">
      <div className="container flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <img src={logo} alt="Sunshine Pre School & Academy" width={520} height={235} loading="lazy" className="w-44 rounded-xl bg-white p-2" />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1 font-display text-lg font-bold">
          {links.map((l) => <a key={l.href} href={l.href} className="py-2 hover:underline">{l.label}</a>)}
        </nav>
        <div className="flex gap-3">
          <a href="https://www.instagram.com/sunshinepreschool26" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-12 w-12 place-items-center rounded-full bg-white text-leaf"><Instagram /></a>
          <a href="https://www.facebook.com/share/17j3JUsxsJ/" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-12 w-12 place-items-center rounded-full bg-white text-leaf"><Facebook /></a>
        </div>
      </div>
      <p className="container mt-8">© {new Date().getFullYear()} Sunshine Pre School &amp; Academy. <Link to="/privacy-policy" className="underline">Privacy policy</Link></p>
    </div>
  </footer>
);

export default Footer;
