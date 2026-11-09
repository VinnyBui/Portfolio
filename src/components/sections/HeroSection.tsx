import Link from "next/link";
import LineCup from "@/components/features/LineCup";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section id="home" className="mock-host">
      <div className={`mock-frame ${styles.frame}`}>
        <h1 className={styles.head}>
          <span className={styles.name}>
            Vinh Bui<span className={styles.role}> · Software Engineer</span>
          </span>
          <span aria-hidden="true" className={styles.word}>
            P<LineCup className={styles.o} />rtfolio<span className={styles.dot}>.</span>
          </span>
          <span className="sr-only">, Portfolio</span>
        </h1>

        <div className={styles.row}>
          <p className={styles.where}>
            Orange County, CA<span>React · Next.js · Python · AWS</span>
          </p>
          <p className={styles.intro}>
            I build modern, responsive web apps with React, Next.js and Python, and automate the repetitive parts.
          </p>
          <Link href="/projects" className={styles.btn}>
            See projects <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
