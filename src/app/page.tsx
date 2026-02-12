import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { HowWeWork } from "@/components/HowWeWork";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function Home() {
  return (
    <ScrollReveal>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HowWeWork />
        <Projects />
        <TechStack />
        <ContactForm />
      </main>
      <Footer />
    </ScrollReveal>
  );
}
