import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import classroom1 from "@/assets/classroom-1.webp";
import classroom2 from "@/assets/classroom-2.webp";
import activityRoom from "@/assets/activity-room.webp";
import playArea from "@/assets/play-area.webp";
import rideArea from "@/assets/ride-area.webp";

const photos = [
  { src: rideArea, label: "Ride-ons by the A to H wall", alt: "A row of ride-on cars beside a wall painted with letters, bees and tulips", span: "md:col-span-4" },
  { src: playArea, label: "Slide and hoop", alt: "A green dinosaur slide with a basketball hoop", span: "md:col-span-2" },
  { src: classroom1, label: "Sea and road classroom", alt: "Small chairs around a green table under painted sea animals and trucks", span: "md:col-span-2" },
  { src: classroom2, label: "Farm classroom", alt: "Colourful chairs at a table under painted farm animals", span: "md:col-span-2" },
  { src: activityRoom, label: "Activity hall", alt: "A large room with a jungle mural and a red wooden car", span: "md:col-span-2" },
];
const reasons = [
  { title: "Safe, secure campus", desc: "CCTV-monitored, child-proof spaces." },
  { title: "Experienced teachers", desc: "Caring, trained early-childhood educators." },
  { title: "Child-centred teaching", desc: "Every child learns at their own joyful pace." },
  { title: "Social and emotional growth", desc: "Building empathy, friendships and confidence." },
  { title: "Room to create", desc: "Art, music and imagination in every corner." },
  { title: "Active bodies", desc: "Active play, dance, yoga and outdoor fun." },
];

const Campus = () => {
  const [open, setOpen] = useState<number | null>(null);
  const photo = open === null ? null : photos[open];

  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="container">
        <h2 className="max-w-3xl">Come and see the walls we painted for them</h2>
        <div className="mt-10 grid gap-x-5 gap-y-8 md:grid-cols-6">
          {photos.map((p, i) => (
            <figure key={p.label} className={p.span}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.label}`} className="block w-full overflow-hidden rounded-md">
                <img src={p.src} alt={p.alt} width={1500} height={1000} loading="lazy" className={`w-full object-cover ${i < 2 ? "h-64 md:h-[25rem]" : "h-64"}`} />
              </button>
              <figcaption className="mt-2 font-display text-lg font-bold">{p.label}</figcaption>
            </figure>
          ))}
        </div>
        <dl className="mt-16 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.title}>
              <dt className="font-display text-2xl font-bold text-royal">{r.title}</dt>
              <dd className="mt-1">{r.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-5xl border-0 p-3 sm:p-4">
          {photo && <img src={photo.src} alt={photo.alt} className="max-h-[78vh] w-full object-contain" />}
          <DialogTitle className="text-center font-display text-xl">{photo?.label}</DialogTitle>
          <DialogDescription className="sr-only">{photo?.alt}</DialogDescription>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Campus;
