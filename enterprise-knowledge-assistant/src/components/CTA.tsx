import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Glow orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[220px] rounded-full bg-primary/10 blur-[90px] pointer-events-none animate-soft-pulse" />
      <div className="absolute top-1/2 left-1/4 w-[200px] h-[200px] rounded-full bg-accent/8 blur-[60px] pointer-events-none" />

      <div className="container relative text-center max-w-3xl mx-auto">
        <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-card via-card to-secondary/20 p-12 md:p-16 card-glow">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/8 px-4 py-1.5 text-sm text-primary font-medium">
              <Sparkles className="h-3.5 w-3.5" />
              Live Demo Available Now
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Stop searching.{" "}
            <span className="text-gradient-alt">Start asking.</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-md mx-auto font-medium leading-relaxed">
            Experience the Entraprise GenAI Knowledge Assistant with preloaded sample documents.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/chat">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/85 font-bold px-8 gap-2 glow-primary hover:scale-105 transition-all rounded-xl"
              >
                Open the Demo Chat <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/blog">
              <Button
                variant="outline"
                size="lg"
                className="border-border/60 hover:border-primary/50 hover:text-primary rounded-xl font-semibold"
              >
                Read the Full Story
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
