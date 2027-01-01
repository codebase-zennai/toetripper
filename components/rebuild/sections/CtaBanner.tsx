import Container from "../ui/Container";
import Button from "../ui/Button";
import Appear from "../animation/Appear";
import styles from "./CtaBanner.module.css";

type CtaBannerProps = {
  heading: string;
  subheading: string;
  ctaLabel: string;
  ctaHref: string;
};

export default function CtaBanner({
  heading,
  subheading,
  ctaLabel,
  ctaHref,
}: CtaBannerProps) {
  return (
    <section className="tt-section">
      <Container>
        <Appear className={styles.banner}>
          <h2 className="tt-h2" style={{ maxWidth: "16ch" }}>
            {heading}
          </h2>
          <p className="tt-body tt-body-muted" style={{ maxWidth: "46ch" }}>
            {subheading}
          </p>
          <div className={styles.actions}>
            <Button href={ctaHref} variant="primary">
              {ctaLabel}
            </Button>
          </div>
        </Appear>
      </Container>
    </section>
  );
}
