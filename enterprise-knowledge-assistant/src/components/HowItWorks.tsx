import { Upload, Cpu, MessageSquare } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Documents",
    description:
      "Drag and drop your PDFs, Word documents, or any text-based files. The system securely indexes the content using vector embeddings, preserving all context and relationships.",
    detail: "Supported: PDF, DOCX, TXT, XLSX — up to 50MB per file",
    color: "text-primary",
    bg: "bg-primary/10 border-primary/25",
    bar: "bg-primary/30",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI Processes & Indexes",
    description:
      "The GenAI engine reads, chunks, and embeds your documents into a semantic vector store — understanding meaning, not just keywords, for far more accurate retrieval.",
    detail: "Powered by RAG (Retrieval-Augmented Generation) architecture",
    color: "text-accent",
    bg: "bg-accent/10 border-accent/25",
    bar: "bg-accent/30",
  },
  {
    number: "03",
    icon: MessageSquare,
    title: "Ask & Get Contextual Answers",
    description:
      "Type any question in plain English. The AI finds the most relevant document passages and generates a precise, cited answer grounded only in your documents.",
    detail: "Answers reference exact source documents and page numbers",
    color: "text-peach",
    bg: "bg-peach/10 border-peach/25",
    bar: "bg-peach/30",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-32 relative" id="how-it-works">
      <div className="absolute inset-0 grid-bg opacity-40" />
      {/* Soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="container relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/6 px-4 py-1.5 text-sm text-accent mb-4 font-medium">
            How It Works
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Three steps to{" "}
            <span className="text-gradient">instant answers</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto font-medium">
            No complex setup. No model training. Just upload and start asking.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-5">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex gap-6 items-start p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur card-glow hover:border-primary/25 transition-all duration-300 group"
              >
                {/* Step number */}
                <div className={`flex-shrink-0 text-6xl font-extrabold ${step.color} opacity-10 group-hover:opacity-20 transition-opacity select-none leading-none tracking-tighter`}>
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl border ${step.bg} mt-1 group-hover:scale-105 transition-transform`}>
                  <Icon className={`h-5 w-5 ${step.color}`} />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 tracking-tight">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4 font-medium">{step.description}</p>
                  <div className={`inline-flex items-center gap-2 text-xs font-semibold ${step.color} bg-card/60 border border-border/50 rounded-full px-4 py-1.5`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${step.bar} flex-shrink-0`} />
                    {step.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
