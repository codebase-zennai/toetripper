import Container from "../ui/Container";
import Button from "../ui/Button";
import Appear from "../animation/Appear";
import { StaggerReveal, StaggerItem } from "../animation/StaggerReveal";
import HikeCard from "../cards/HikeCard";
import { hikes, hikesSection } from "@/lib/data/home";
import styles from "./HikesGrid.module.css";

export default function HikesGrid() {
  return (
    <section className="tt-section">
      <Container>
        <Appear className={styles.head}>
          <div className={styles.headText}>
            <span className="tt-badge">{hikesSection.badge}</span>
            <h2 className="tt-h2">{hikesSection.heading}</h2>
            <p className="tt-body tt-body-muted">{hikesSection.subheading}</p>
          </div>
          <Button href={hikesSection.ctaHref} variant="light">
            {hikesSection.ctaLabel}
          </Button>
        </Appear>

        <StaggerReveal className={styles.grid} stagger={0.1}>
          {hikes.map((hike) => (
            <StaggerItem key={hike.slug} as="article">
              <HikeCard hike={hike} />
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Container>
    </section>
  );
}
