import { Upload, MessageSquare, Brain, Trash2, Lock, Zap } from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Upload Internal Documents",
    description: "Drag & drop PDF, DOCX, and other file formats. Securely stored and indexed for instant AI retrieval.",
    accent: "primary",
  },
  {
    icon: MessageSquare,
    title: "Ask in Natural Language",
    description: "Type questions exactly as you'd ask a colleague. No special syntax — just plain conversational English.",
    accent: "accent",
  },
  {
    icon: Brain,
    title: "Contextual AI Answers",
    description: "Get precise answers grounded in your actual documents. The AI cites sources so you know exactly where the answer came from.",
    accent: "peach",
  },
  {
    icon: Trash2,
    title: "Full Document Control",
    description: "Delete any uploaded file anytime. You control your data — the AI only knows what you choose to share.",
    accent: "primary",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "Built for enterprise privacy. Documents stay within your organisation's boundaries, completely isolated.",
    accent: "accent",
  },
  {
    icon: Zap,
    title: "Instant Retrieval",
    description: "Vector search finds the most relevant passages in milliseconds, even across hundreds of documents.",
    accent: "peach",
  },
];

const accentMap: Record<string, { bg: string; border: string; icon: string; dot: string }> = {
  primary: {
    bg: "from-primary/10 to-primary/3",
    border: "border-primary/20 hover:border-primary/40",
    icon: "bg-primary/10 border-primary/25 text-primary",
    dot: "bg-primary/60",
  },
  accent: {
    bg: "from-accent/10 to-accent/3",
    border: "border-accent/20 hover:border-accent/40",
    icon: "bg-accent/10 border-accent/25 text-accent",
    dot: "bg-accent/60",
  },
  peach: {
    bg: "from-peach/10 to-peach/3",
    border: "border-peach/20 hover:border-peach/40",
    icon: "bg-peach/10 border-peach/25 text-peach",
    dot: "bg-peach/60",
  },
};

const Features = () => {
  return (
    <section className="py-32 relative" id="features">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/6 px-4 py-1.5 text-sm text-primary mb-4 font-medium">
            Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Everything your team needs
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto font-medium">
            A complete GenAI knowledge layer — from document ingestion to intelligent, cited answers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            const a = accentMap[feature.accent];
            return (
              <div
                key={feature.title}
                className={`relative rounded-2xl border ${a.border} bg-gradient-to-br ${a.bg} p-6 card-glow group transition-all duration-300 hover:-translate-y-1.5`}
              >
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${a.icon} group-hover:scale-105 transition-transform`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-lg mb-2 tracking-tight">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                <div className={`absolute bottom-4 right-4 w-2 h-2 rounded-full ${a.dot} opacity-50`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
