import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
};

export function Section({ id, children, className, containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn("section", className)}>
      <div className={cn("container-x", containerClassName)}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="eyebrow mb-4">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-bright" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl font-normal leading-[1.05] tracking-tight balance sm:text-5xl md:text-[3.4rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted pretty md:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
