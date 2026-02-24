import { Link } from "react-router-dom";
import { ArrowRight, Shield, Zap, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg pt-16">
      {/* Background image */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/50 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />

      {/* Soft glow orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[280px] rounded-full bg-primary/10 blur-[120px] pointer-events-none animate-soft-pulse" />
      <div className="absolute top-2/3 right-1/4 w-[300px] h-[200px] rounded-full bg-accent/8 blur-[80px] pointer-events-none" />

      <div className="container relative z-10 text-center max-w-5xl mx-auto px-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/8 px-4 py-1.5 text-sm text-primary mb-8 animate-fade-in-up font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Enterprise · Generative AI · Knowledge Intelligence
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] mb-6 animate-fade-in-up animate-delay-100 tracking-tight">
          <span className="text-gradient">Entraprise GenAI</span>
          <br />
          <span className="text-foreground/90">Knowledge Assistant</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up animate-delay-200 font-medium leading-relaxed">
          Upload internal PDFs and DOCX files, then ask anything in plain English. Your AI assistant reads every document — so you don't have to search manually.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animate-delay-300">
          <Link to="/chat">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/85 font-bold px-8 py-6 text-base gap-2 glow-primary transition-all hover:scale-105 rounded-xl"
            >
              Try the Demo <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/blog">
            <Button
              variant="outline"
              size="lg"
              className="border-border/60 text-foreground/80 hover:border-primary/50 hover:text-primary px-8 py-6 text-base rounded-xl font-semibold"
            >
              Read the Blog
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-md mx-auto animate-fade-in-up animate-delay-500">
          {[
            { icon: FileText, value: "PDF & DOCX", label: "File Support" },
            { icon: Zap, value: "< 2s", label: "Response Time" },
            { icon: Shield, value: "100%", label: "Private & Secure" },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 mx-auto mb-3 group-hover:border-primary/40 transition-colors">
                <Icon className="h-4.5 w-4.5 text-primary" />
              </div>
              <div className="text-lg font-bold text-foreground">{value}</div>
              <div className="text-xs text-muted-foreground font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
