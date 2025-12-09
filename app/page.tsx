import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <main>
      <Hero />

      <ScrollReveal width="100%">
        <About />
      </ScrollReveal>

      <ScrollReveal width="100%">
        <Skills />
      </ScrollReveal>

      <ScrollReveal width="100%">
        <Projects />
      </ScrollReveal>

      <ScrollReveal width="100%">
        <Contact />
      </ScrollReveal>
    </main>
  );
};
