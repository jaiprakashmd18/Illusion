import { SITE_NAME } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative border-t border-border-soft px-6 py-12 sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-display text-lg tracking-[0.2em] text-gradient">
            {SITE_NAME}
          </p>
          <p className="mt-1 text-xs text-foreground/50">
            Reality is just a perspective worth bending.
          </p>
        </div>
        <p className="text-xs text-foreground/40">
          &copy; {new Date().getFullYear()} {SITE_NAME}. Crafted in WebGL.
        </p>
      </div>
    </footer>
  );
}
