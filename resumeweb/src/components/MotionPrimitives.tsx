import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const CINEMA_EASE = [0.25, 0.1, 0.25, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

/**
 * Restrained editorial fade-in reveal.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 14,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration: 0.7, delay, ease: CINEMA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface LineRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const LINE_REVEAL_VARIANTS = {
  hidden: { y: '102%', opacity: 0 },
  visible: { y: '0%', opacity: 1 },
};

/**
 * Quiet masked headline reveal observing the stable outer wrapper
 * so IntersectionObserver always triggers cleanly on scroll.
 */
export function LineReveal({ children, className = '', delay = 0 }: LineRevealProps) {
  return (
    <motion.span
      className={`block overflow-hidden pb-[0.06em] ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
    >
      <motion.span
        className="block"
        variants={LINE_REVEAL_VARIANTS}
        transition={{ duration: 0.75, delay, ease: CINEMA_EASE }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
