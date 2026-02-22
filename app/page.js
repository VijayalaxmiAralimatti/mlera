import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import ProductShowcase from "@/components/ProductShowcase";
import StudentProjects from "@/components/StudentProjects";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <ProductShowcase />
        <StudentProjects />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
