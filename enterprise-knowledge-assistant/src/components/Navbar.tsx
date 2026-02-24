import { Link, useLocation } from "react-router-dom";
import { Sparkles, Menu, X, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const links = [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Blog" },
    { href: "/chat", label: "Try Demo" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 glass">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 border border-primary/25 group-hover:border-primary/50 transition-all glow-primary">
            <Sparkles className="h-4.5 w-4.5 text-primary" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-extrabold text-sm tracking-tight text-gradient">Entraprise GenAI</span>
            <span className="text-muted-foreground text-[10px] font-medium tracking-widest uppercase">Knowledge Assistant</span>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>
          <Link to="/chat">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/85 font-semibold px-5 rounded-xl glow-primary transition-all hover:scale-105">
              Launch Demo →
            </Button>
          </Link>
        </div>

        <button className="md:hidden text-muted-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/40 glass px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/chat" onClick={() => setOpen(false)}>
            <Button className="w-full bg-primary text-primary-foreground">Launch Demo</Button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
