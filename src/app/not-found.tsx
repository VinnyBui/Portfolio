import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pb-28 pt-16">
      <h1 className="font-serif text-[clamp(56px,9vw,120px)] font-normal leading-[0.98]">
        Not found<span className="text-cherry">.</span>
      </h1>
      <p className="mt-5 max-w-[46ch] text-xl">
        This page doesn&apos;t exist. The link may be old, or the project may have moved.
      </p>
      <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3">
        <Link href="/projects" className="border-b border-rule/40 no-underline [@media(hover:hover)]:hover:border-rule">
          See all projects
        </Link>
        <Link href="/" className="border-b border-rule/40 no-underline [@media(hover:hover)]:hover:border-rule">
          Go home
        </Link>
      </div>
    </div>
  );
}
