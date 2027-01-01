'use client';

import { useEffect } from 'react';
import { animate, inView } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function FramerAppear() {
  const pathname = usePathname();

  useEffect(() => {
    const script = document.getElementById('__framer__appearAnimationsContent');
    if (!script || !script.textContent) return;

    let animations;
    try {
      animations = JSON.parse(script.textContent);
      console.log('FramerAppear loaded animations:', Object.keys(animations).length);
    } catch (e) {
      console.error('Failed to parse Framer animations', e);
      return;
    }

    const elements = document.querySelectorAll('[data-framer-appear-id]');
    
    elements.forEach((el) => {
      const id = el.getAttribute('data-framer-appear-id');
      if (!id || !animations[id]) return;

      const animData = animations[id].default || animations[id][Object.keys(animations[id])[0]];
      if (!animData || !animData.animate) return;

      // Extract animation target and transition
      const { transition, ...targetStyles } = animData.animate;

      // Ensure elements start at their initial styles (often already set inline, but just to be sure)
      if (animData.initial) {
        Object.keys(animData.initial).forEach((key) => {
           // Some keys like rotate, scale etc need special handling in raw DOM if not using motion.div
           // But framer-motion's animate() can handle DOM elements perfectly!
        });
      }

      // Use framer-motion inView to trigger animation when the element scrolls into view
      inView(el, () => {
        animate(el, targetStyles, {
          duration: transition?.duration || 0.5,
          delay: transition?.delay || 0,
          ease: transition?.ease || 'easeOut',
          type: transition?.type || 'tween',
          bounce: transition?.bounce,
          damping: transition?.damping,
          stiffness: transition?.stiffness,
          mass: transition?.mass,
        });
      }, { amount: 0.1 });
    });
  }, [pathname]);

  return null;
}
