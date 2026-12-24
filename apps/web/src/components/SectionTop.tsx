import { useReveal } from '@/hooks/useReveal';

interface SectionTopProps {
  eyebrow: string;
  title: string;
  text: string;
}

export function SectionTop({ eyebrow, title, text }: SectionTopProps) {
  const [revealRef, reveal] = useReveal<HTMLDivElement>(0);
  return (
    <div ref={revealRef} className={`section-top ${reveal.className}`} style={reveal.style}>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
