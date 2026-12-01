import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export default function ProjectShot({ src, alt, className, sizes = "(min-width: 1024px) 720px, 90vw", priority }: Props) {
  return (
    <div className={cn("relative aspect-video w-full overflow-hidden bg-cocoa", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div aria-hidden="true" className="project-shot-frame absolute inset-[14%_0_0_10%] rounded-tl-[10px] bg-cream">
          <div className="flex gap-1.5 px-[4%] py-[3%]">
            <span className="h-2 w-2 rounded-full bg-cocoa/20" />
            <span className="h-2 w-2 rounded-full bg-cocoa/20" />
            <span className="h-2 w-2 rounded-full bg-cocoa/20" />
          </div>
        </div>
      )}
    </div>
  );
}
