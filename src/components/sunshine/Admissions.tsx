import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { extraClasses } from "./ExtraClasses";

const programs = [
  "Day Care", "After School Care", "Play Group", "Pre KG", "LKG", "UKG", "Handwriting Classes",
  ...extraClasses.map((c) => c.ask).filter((p) => p !== "Day Care"),
];

type Props = { program: string; onProgramChange: (program: string) => void };

const Admissions = ({ program, onProgramChange }: Props) => {
  const { toast } = useToast();
  const [form, setForm] = useState({ student: "", parent: "", age: "", phone: "", message: "" });
  const bind = (k: keyof typeof form) => ({
    id: `enquiry-${k}`,
    name: k,
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value }),
    className: "field",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `New Admission Enquiry\n\nStudent: ${form.student}\nParent: ${form.parent}\nAge: ${form.age}\nProgram: ${program}\nPhone: ${form.phone}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/917871715444?text=${text}`, "_blank", "noopener");
    toast({ title: "WhatsApp is opening", description: "Your details are filled in. Press send there to reach us." });
  };

  const label = "mb-1.5 block font-bold";
  return (
    <section id="admissions" className="bg-royal py-20 text-white md:py-28">
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h2>Come and visit us</h2>
          <p className="mt-5 max-w-[30rem] text-lg">Admissions are open for 2026–2027. Tell us about your child and our admissions team will reply within 24 hours.</p>
          <ul className="mt-8 space-y-3 font-display text-2xl font-bold">
            {["A personal campus tour", "Time with our teachers", "Free parent counselling", "Easy enrolment"].map((b) => (
              <li key={b} className="flex items-center gap-4">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 shrink-0"><path d="M3 13l6 7L21 4" fill="none" stroke="#FFCB2E" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {b}
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} className="grid gap-5 rounded-2xl bg-white p-6 text-ink sm:grid-cols-2 md:p-9">
          <div><label className={label} htmlFor="enquiry-student">Child's name</label><input required {...bind("student")} /></div>
          <div><label className={label} htmlFor="enquiry-age">Child's age</label><input required placeholder="8 months, 5 years…" {...bind("age")} /></div>
          <div><label className={label} htmlFor="enquiry-parent">Your name</label><input required autoComplete="name" {...bind("parent")} /></div>
          <div><label className={label} htmlFor="enquiry-phone">Your phone number</label><input required type="tel" autoComplete="tel" {...bind("phone")} /></div>
          <div className="sm:col-span-2">
            <label className={label} htmlFor="enquiry-program">Program</label>
            <select id="enquiry-program" value={program} onChange={(e) => onProgramChange(e.target.value)} className="field">
              {programs.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2"><label className={label} htmlFor="enquiry-message">Message (optional)</label><textarea rows={3} {...bind("message")} /></div>
          <button type="submit" className="btn btn-sun sm:col-span-2">Send enquiry on WhatsApp</button>
        </form>
      </div>
    </section>
  );
};

export default Admissions;
