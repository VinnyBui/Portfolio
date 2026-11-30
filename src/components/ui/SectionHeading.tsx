import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  as?: "h1" | "h2";
  className?: string;
};

export default function SectionHeading({ children, as: Tag = "h2", className }: Props) {
  return (
    <Tag data-reveal className={cn("font-serif font-normal leading-none", className)}>
      <span className="reveal-mask">
        <span className="reveal-rise">
          {children}
          <span className="reveal-dot text-cherry">.</span>
        </span>
      </span>
    </Tag>
  );
}
