import Container from "../ui/Container";
import Button from "../ui/Button";
import Appear from "../animation/Appear";
import { about } from "@/lib/data/home";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className="tt-section">
      <Container>
        <Appear className={styles.wrap}>
          <span className="tt-badge">{about.badge}</span>
          <h2 className={`tt-h3 ${styles.heading}`}>{about.heading}</h2>
          <Button href={about.ctaHref} variant="primary">
            {about.ctaLabel}
          </Button>
        </Appear>
      </Container>
    </section>
  );
}
