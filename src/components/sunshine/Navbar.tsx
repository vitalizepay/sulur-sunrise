import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/sunshine-logo.webp";

export const links = [
  { href: "#about", label: "About" },
  { href: "#programs", label: "Programs" },
  { href: "#activities", label: "Activities" },
  { href: "#extra-classes", label: "Classes" },
  { href: "#gallery", label: "Campus" },
  { href: "#admissions", label: "Admissions" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white">
      <div className="container flex h-[4.75rem] items-center justify-between">
        <a href="#home" className="shrink-0"><img src={logo} alt="Sunshine Pre School & Academy, home" width={520} height={235} className="h-14 w-auto" /></a>
        <nav aria-label="Main" className="hidden items-center gap-5 whitespace-nowrap font-display xl:gap-7 text-lg font-bold lg:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="py-3 decoration-sun decoration-4 underline-offset-8 hover:underline">{l.label}</a>)}
          <a href="#admissions" className="btn btn-royal !min-h-[2.75rem] !px-5 !text-base">Book a visit</a>
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid h-12 w-12 place-items-center rounded-full bg-wall lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden bg-white lg:hidden">
            <div className="container flex flex-col pb-6">
              {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 font-display text-2xl font-bold">{l.label}</a>)}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
