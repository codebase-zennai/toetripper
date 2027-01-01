import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Appear from "../animation/Appear";
import { StaggerReveal, StaggerItem } from "../animation/StaggerReveal";
import { journalPosts, journalSection } from "@/lib/data/home";
import styles from "./JournalPreview.module.css";

export default function JournalPreview() {
  return (
    <section className="tt-section">
      <Container>
        <Appear className={styles.head}>
          <div className={styles.headText}>
            <h2 className="tt-h2">{journalSection.heading}</h2>
            <p className="tt-body tt-body-muted">{journalSection.subheading}</p>
          </div>
          <Button href={journalSection.ctaHref} variant="light">
            {journalSection.ctaLabel}
          </Button>
        </Appear>

        <StaggerReveal className={styles.grid} stagger={0.1}>
          {journalPosts.map((post, i) => (
            <StaggerItem key={`${post.slug}-${i}`} as="article">
              <Link href={`/journal/${post.slug}`} className={styles.card}>
                <div className={styles.imageWrap}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 809px) 100vw, 33vw"
                    className={styles.image}
                  />
                </div>
                <div className={styles.body}>
                  <span className={styles.meta}>
                    {post.category} · {post.readTime}
                  </span>
                  <h3 className="tt-h4">{post.title}</h3>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </Container>
    </section>
  );
}
