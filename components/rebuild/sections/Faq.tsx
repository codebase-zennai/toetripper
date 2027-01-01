"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { FaqItem } from "@/lib/data/home";
import Container from "../ui/Container";
import Appear from "../animation/Appear";
import styles from "./Faq.module.css";

type FaqProps = {
  heading: string;
  subheading: string;
  items: FaqItem[];
};

export default function Faq({ heading, subheading, items }: FaqProps) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section className="tt-section">
      <Container className={styles.grid}>
        <Appear className={styles.head}>
          <p className="tt-eyebrow">FAQ</p>
          <h2 className="tt-h2">{heading}</h2>
          <p className="tt-body tt-body-muted" style={{ marginTop: 12 }}>
            {subheading}
          </p>
        </Appear>

        <Appear className={styles.list} delay={0.1}>
          <ul className={styles.items}>
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q} className={styles.item}>
                  <button
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#0B1736] leading-snug">{item.q}</span>
                    <span className={styles.icon} aria-hidden="true">
                      {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className={styles.panel}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.12, 0.23, 0.5, 1] }}
                      >
                        <p className="tt-body tt-body-muted">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Appear>
      </Container>
    </section>
  );
}
