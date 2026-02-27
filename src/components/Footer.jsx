import { ArrowUp } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export const Footer = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <footer
      ref={ref}
      className={`py-12 px-4 bg-card relative border-t border-border mt-12 reveal-hidden ${isVisible ? "reveal-visible" : ""
        }`}
    >
      <div className="container mx-auto flex flex-col items-center gap-4">
        <p className="text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()}{" "}
          <span className="text-primary font-medium">Issac Manova M.</span> All
          rights reserved.
        </p>

        <p className="text-xs text-muted-foreground/60">
          Built with React · Styled with Tailwind ·
        </p>
      </div>

      {/* Back-to-top */}
      <a
        href="#hero"
        className="p-2 rounded-full bg-primary/10 hover:bg-primary/30 text-primary transition-all duration-300 hover:scale-110 hover:shadow-md hover:shadow-primary/30 absolute right-6 top-1/2 -translate-y-1/2"
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </a>
    </footer>
  );
};
