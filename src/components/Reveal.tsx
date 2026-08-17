import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx, prefersReducedMotion } from "../lib/utils";

/** Revelado suave al entrar en pantalla (respeta prefers-reduced-motion) */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span" | "figure";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setInView(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Tag
      // @ts-expect-error — ref genérica para etiquetas variables
      ref={ref}
      data-reveal=""
      className={cx(className, inView && "is-in")}
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/** Título con revelado palabra por palabra (máscara ascendente) */
export function WordReveal({
  text,
  className,
  startDelay = 0,
  step = 55,
}: {
  text: string;
  className?: string;
  startDelay?: number;
  step?: number;
}) {
  return (
    <span className={className}>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="word-mask">
          <span className="word-rise" style={{ animationDelay: `${startDelay + i * step}ms` }}>
            {word}
          </span>{" "}
        </span>
      ))}
    </span>
  );
}
