import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: React.ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  duration?: string;
};

export function Marquee({ children, reverse, pauseOnHover, className, duration = "40s" }: MarqueeProps) {
  return (
    <div
      className={cn("group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)]", pauseOnHover && "pause", className)}
      style={{ ["--duration" as string]: duration }}
    >
      {Array.from({ length: 2 }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            "marquee-track flex shrink-0 justify-around [gap:var(--gap)] animate-marquee",
            reverse && "[animation-direction:reverse]"
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
