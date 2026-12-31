import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/sunshine/Navbar";
import Hero from "@/components/sunshine/Hero";
import About from "@/components/sunshine/About";
import Programs from "@/components/sunshine/Programs";
import Activities from "@/components/sunshine/Activities";
import ExtraClasses from "@/components/sunshine/ExtraClasses";
import Campus from "@/components/sunshine/Campus";
import Testimonials from "@/components/sunshine/Testimonials";
import Admissions from "@/components/sunshine/Admissions";
import Contact from "@/components/sunshine/Contact";
import Footer from "@/components/sunshine/Footer";
import FloatingButtons from "@/components/sunshine/FloatingButtons";

const Index = () => {
  // "Ask about LKG" on a step fills in the program on the enquiry form.
  const [program, setProgram] = useState("Play Group");

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs onAsk={setProgram} />
        <Activities />
        <ExtraClasses onAsk={setProgram} />
        <Campus />
        <Testimonials />
        <Admissions program={program} onProgramChange={setProgram} />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </MotionConfig>
  );
};

export default Index;
