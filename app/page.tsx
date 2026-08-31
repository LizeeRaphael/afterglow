import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import UseCases from "@/components/UseCases";
import Showcase from "@/components/Showcase";
import Statement from "@/components/Statement";
import HowItWorks from "@/components/HowItWorks";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-paper">
      <Navbar />
      <Hero />
      <Problem />
      <UseCases />
      <Showcase />
      <Statement />
      <HowItWorks />
      <FinalCTA />
      <Footer />
    </main>
  );
}
