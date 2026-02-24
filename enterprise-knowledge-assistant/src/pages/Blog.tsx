import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const posts = [
  {
    slug: "building-enterprise-ai",
    title: "Building an Enterprise AI Document Assistant: The Full Story",
    excerpt:
      "How I built a web-based AI assistant that lets enterprise teams upload internal documents and ask questions in plain English — replacing hours of manual searching with instant, accurate answers.",
    date: "February 14, 2025",
    readTime: "8 min read",
    author: "Project Author",
    category: "Deep Dive",
    featured: true,
    content: `
## The Problem

Enterprise teams waste enormous amounts of time searching through internal documents. HR policies buried in 50-page PDFs. Financial reports scattered across shared drives. Onboarding guides updated 3 versions ago. When an employee has a question, they either ask a colleague (distracting them) or spend 30 minutes hunting through folders.

I wanted to solve this with AI.

## The Solution: DocuMind AI

DocuMind is a web-based AI assistant built specifically for enterprise document intelligence. The core loop is simple:

1. **Upload** — Employees upload PDF, DOCX, or other text documents
2. **Ask** — They type a question in plain English
3. **Answer** — The AI finds the most relevant passages and generates a cited, accurate response
4. **Delete** — Files can be removed at any time, maintaining full data control

## How It Works Technically

The system uses **Retrieval-Augmented Generation (RAG)** — a pattern that combines vector search with large language models:

1. Documents are chunked into overlapping segments (~500 tokens each)
2. Each chunk is embedded using an embedding model (semantic vector representation)
3. Vectors are stored in a vector database for similarity search
4. When a question arrives, it's also embedded and matched against stored chunks
5. The top-N most relevant chunks are sent to the LLM as context
6. The LLM generates an answer grounded in the actual document text

This prevents hallucinations — the AI can only answer from what's actually in the documents.

## Key Design Decisions

**Security first**: Documents never leave the enterprise environment. The vector store is private and user-isolated. Files can be deleted and their embeddings are immediately purged.

**No special training**: Unlike fine-tuned models, RAG requires no ML expertise to operate. Teams can add documents themselves, instantly.

**Accuracy over creativity**: The system prompt instructs the AI to cite sources and refuse to answer if the information isn't found in documents — no guessing.

## What's Next

The roadmap includes multi-user organizations, role-based document access, API integrations for existing document management systems, and support for image-heavy PDFs via OCR.

The goal is simple: make enterprise knowledge actually accessible to everyone who needs it.
    `,
  },
  {
    slug: "rag-explained",
    title: "RAG Explained: Why Your AI Needs Your Documents",
    excerpt:
      "Retrieval-Augmented Generation is the key architecture behind accurate, grounded AI answers. Here's how it works without the jargon.",
    date: "February 7, 2025",
    readTime: "5 min read",
    author: "Project Author",
    category: "Technical",
    featured: false,
    content: "",
  },
  {
    slug: "enterprise-ai-adoption",
    title: "Why Enterprise AI Adoption Fails (And How to Fix It)",
    excerpt:
      "Most enterprise AI projects fail not because of technology, but because of trust, data quality, and misaligned expectations. Here's what actually works.",
    date: "January 28, 2025",
    readTime: "6 min read",
    author: "Project Author",
    category: "Opinion",
    featured: false,
    content: "",
  },
];

const BlogPage = () => {
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="container max-w-5xl mx-auto py-16 px-6">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm text-primary mb-4">
            The DocuMind Blog
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3 tracking-tight">
            Thoughts on{" "}
            <span className="text-gradient">Entraprise GenAI</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto font-medium">
            Project updates, technical deep-dives, and lessons learned building the Entraprise GenAI Knowledge Assistant.
          </p>
        </div>

        {/* Featured post */}
        <article className="rounded-2xl border border-primary/20 bg-gradient-to-br from-card to-muted/20 p-8 md:p-10 mb-10 card-glow">
          <div className="flex items-center gap-3 mb-5">
            <span className="rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold px-3 py-1">
              ⭐ Featured
            </span>
            <span className="text-xs text-muted-foreground bg-muted/40 rounded-full px-3 py-1">
              {featured.category}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3 hover:text-primary transition-colors">
            {featured.title}
          </h2>
          <p className="text-muted-foreground mb-6 text-base leading-relaxed">{featured.excerpt}</p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-8">
            <span className="flex items-center gap-1.5">
              <User className="h-3 w-3" /> {featured.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3 w-3" /> {featured.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3 w-3" /> {featured.readTime}
            </span>
          </div>

          {/* Inline content preview */}
          <div className="prose prose-sm max-w-none text-muted-foreground border-t border-border/40 pt-8 mb-8">
            {featured.content.split("\n\n").slice(0, 4).map((para, i) => {
              if (para.startsWith("##")) {
                return (
                  <h3 key={i} className="text-foreground font-bold text-lg mt-6 mb-2">
                    {para.replace("## ", "")}
                  </h3>
                );
              }
              return (
                <p key={i} className="mb-3 leading-relaxed text-sm">
                  {para.trim()}
                </p>
              );
            })}
            <div className="h-12 bg-gradient-to-t from-card/90 to-transparent -mt-12 relative" />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/blog/building-enterprise-ai">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                Read Full Article <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/chat">
              <Button variant="outline" className="border-border/60 hover:border-primary/50 hover:text-primary gap-2">
                Try the Demo
              </Button>
            </Link>
          </div>
        </article>

        {/* Other posts */}
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((post) => (
            <article
              key={post.slug}
              className="rounded-xl border border-border/60 bg-card/60 p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 card-glow group"
            >
              <span className="text-xs text-primary/70 bg-primary/5 border border-primary/10 rounded-full px-3 py-1 mb-4 inline-block">
                {post.category}
              </span>
              <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{post.excerpt}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {post.readTime}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
