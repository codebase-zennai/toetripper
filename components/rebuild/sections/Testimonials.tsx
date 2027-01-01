import Container from "../ui/Container";
import Appear from "../animation/Appear";
import { testimonials, testimonialsSection } from "@/lib/data/home";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className="tt-section">
      <Container>
        <Appear className={styles.head}>
          <p className="tt-eyebrow">Testimonials</p>
          <h2 className="tt-h2">{testimonialsSection.heading}</h2>
          <p className="tt-body tt-body-muted" style={{ maxWidth: "56ch" }}>
            {testimonialsSection.subheading}
          </p>
        </Appear>
      </Container>

      <div
        className={styles.scroller}
        role="list"
        aria-label="Guest testimonials"
      >
        {testimonials.map((t) => (
          <figure key={t.name} className={`tt-card ${styles.card}`} role="listitem">
            <blockquote className={styles.quote}>“{t.quote}”</blockquote>
            <figcaption className={styles.author}>
              <span className={styles.name}>{t.name}</span>
              <span className="tt-caption tt-body-muted">{t.trip}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
