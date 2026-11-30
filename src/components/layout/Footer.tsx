import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { elsewhereLinks, site } from "@/lib/siteConfig";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

const arrowNudge =
  "shrink-0 transition-transform duration-200 ease-out-strong [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5";

const press = "transition-transform duration-150 ease-out-strong active:scale-[0.98]";

export default function Footer() {
  const hasCta = Boolean(site.linkedin);

  return (
    <footer id="contact" className="border-t border-rule/20">
      <div className="mx-auto max-w-[1120px] px-5 pt-12 sm:pt-[72px]">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12">
          {hasCta && (
            <div className="min-w-0 md:col-span-8">
              <h2 className="font-serif text-[length:clamp(40px,16vw,60px)] font-normal leading-[0.98] tracking-[-0.01em] sm:text-[88px]">
                Let&apos;s work
                <br />
                together<span className="text-cherry">.</span>
              </h2>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`group mt-7 inline-flex min-h-11 max-w-full origin-left items-center gap-2.5 border-b-2 border-current pb-1 text-[20px] no-underline sm:mt-9 sm:gap-3 sm:text-[26px] ${press} ${focusRing}`}
              >
                <span>
                  Message me on LinkedIn
                  <span className="sr-only"> (opens in new tab)</span>
                </span>
                <ArrowUpRight strokeWidth={1.8} className={`h-[18px] w-[18px] sm:h-[22px] sm:w-[22px] ${arrowNudge}`} aria-hidden />
              </a>
            </div>
          )}

          {elsewhereLinks.length > 0 && (
            <ul className={`min-w-0 border-t border-rule/20 md:col-span-4 md:self-end ${hasCta ? "" : "md:col-start-9"}`}>
              {elsewhereLinks.map((link) => {
                const external = /^https?:/.test(link.href) || link.href.endsWith(".pdf");
                return (
                  <li key={link.label} className="border-b border-rule/20">
                    <a
                      href={link.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`group flex min-h-14 items-center justify-between gap-4 text-[20px] no-underline ${focusRing}`}
                    >
                      <span>
                        {link.label}
                        {external && <span className="sr-only"> (opens in new tab)</span>}
                      </span>
                      <ArrowUpRight strokeWidth={1.8} className={`h-[18px] w-[18px] ${arrowNudge}`} aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-rule/20 text-[15px] sm:mt-16">
          <Link href="/" className={`hidden min-h-[72px] items-center font-serif text-[26px] leading-none no-underline sm:flex ${focusRing}`}>
            VB<span className="text-cherry">.</span>
            <span className="sr-only"> {site.name}, home</span>
          </Link>
          <div className="flex min-h-[72px] w-full items-center justify-between gap-4 py-2 sm:w-auto sm:gap-7">
            <small className="min-w-0 text-sm text-soft">
              © {new Date().getFullYear()} {site.name}
            </small>
            <a href="#" className={`inline-flex min-h-11 shrink-0 origin-right items-center gap-1.5 whitespace-nowrap no-underline ${press} ${focusRing}`}>
              <span className="border-b border-current">Back to top</span>
              <ArrowUp strokeWidth={2} className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
