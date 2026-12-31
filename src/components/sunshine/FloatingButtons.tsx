import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

/** Appears once the visitor scrolls, so it never covers the letters in the hero. */
const FloatingButtons = () => {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!shown) return null;
  return (
    <a href="https://wa.me/917871715444" target="_blank" rel="noreferrer" aria-label="WhatsApp us" className="fixed bottom-5 right-4 z-40 flex h-14 min-w-[3.5rem] items-center justify-center gap-2 rounded-full border-[3px] border-white bg-[#0B7A3B] font-display text-lg font-bold text-white sm:px-5 md:right-6">
      <MessageCircle className="h-6 w-6" aria-hidden="true" /> <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
};

export default FloatingButtons;
