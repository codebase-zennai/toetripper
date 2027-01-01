import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Hike } from "@/lib/data/home";
import styles from "./HikeCard.module.css";

export default function HikeCard({ hike }: { hike: Hike }) {
  const href = `/packages/${hike.slug}`;
  return (
    <article className={`tt-card ${styles.card}`}>
      <Link href={href} className={styles.imageWrap}>
        <Image
          src={hike.image}
          alt={hike.name}
          fill
          sizes="(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 25vw"
          className={styles.image}
        />
        <div className={styles.chips}>
          <span className="tt-chip tt-chip-on-dark">{hike.difficulty}</span>
          <span className="tt-chip tt-chip-on-dark">{hike.days}</span>
        </div>
      </Link>

      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3 className="tt-h4">{hike.name}</h3>
          <span className={styles.price}>
            {hike.price}
            <span className={styles.per}>/per person</span>
          </span>
        </div>
        <p className="tt-body tt-body-muted">{hike.blurb}</p>
        <Link href={href} className={styles.more}>
          learn more <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
