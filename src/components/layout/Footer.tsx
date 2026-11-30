import Link from "next/link";
import { contactLinks, site } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-rule/20">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center justify-items-center gap-x-6 gap-y-4 px-5 py-7 text-[15px] sm:grid-cols-[1fr_auto_1fr] sm:justify-items-stretch">
        <Link href="/" className="font-serif text-[26px] leading-none no-underline">
          VB<span className="text-cherry">.</span>
          <span className="sr-only"> {site.name}, home</span>
        </Link>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {contactLinks.map((link) => {
            const external = /^https?:/.test(link.href);
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(external || link.href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="border-b border-transparent no-underline transition-colors hover:border-current"
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
        <small className="text-sm text-soft sm:justify-self-end">
          © {new Date().getFullYear()} {site.name}
        </small>
      </div>
    </footer>
  );
}
