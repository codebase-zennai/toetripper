import Container from "../ui/Container";
import { StaggerReveal, StaggerItem } from "../animation/StaggerReveal";
import { trustStats } from "@/lib/data/home";
import styles from "./TrustBar.module.css";

export default function TrustBar() {
  return (
    <section className={styles.section}>
      <Container>
        <StaggerReveal className={styles.grid} stagger={0.08}>
          {trustStats.map((stat) => (
            <StaggerItem key={stat.label} className={styles.stat}>
              <span className={`tt-h3 ${styles.value}`}>{stat.value}</span>
              <span className="tt-caption tt-body-muted">{stat.label}</span>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Container>
    </section>
  );
}
