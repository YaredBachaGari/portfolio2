import { Reveal } from "@/components/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  className = "",
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={`flex flex-col gap-4 ${className}`}>
      <span className="eyebrow">{eyebrow}</span>
      <Tag className="h-section">{title}</Tag>
    </Reveal>
  );
}
