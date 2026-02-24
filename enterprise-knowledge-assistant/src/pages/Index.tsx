import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import CTA from "@/components/CTA";

const Index = () => {
  return (
    <main>
      <Hero />
      <Features />
      <HowItWorks />
      <CTA />

      {/* Footer */}
      <footer className="border-t border-border/40 py-10 text-center text-sm text-muted-foreground">
        <div className="container">
          <p className="mb-1 font-semibold">
            <span className="text-gradient">Entraprise GenAI</span>
            <span className="text-muted-foreground font-normal"> · Knowledge Assistant</span>
          </p>
          <p className="text-xs">Built with React · Powered by Generative AI · Designed for enterprise teams</p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
