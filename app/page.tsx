import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { DocumentProcessing } from "@/components/DocumentProcessing";
import { Testimonials } from "@/components/Testimonials";
import { FooterCTA } from "@/components/FooterCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <DocumentProcessing />
      <Testimonials />
      <FooterCTA />
      <Footer />
    </main>
  );
}
