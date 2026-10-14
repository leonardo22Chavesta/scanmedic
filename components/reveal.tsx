"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

type Direction = "up" | "left" | "right" | "scale";

const offsets: Record<Direction, { x?: number; y?: number; scale?: number }> = {
  up: { y: 40 },
  left: { x: -48 },
  right: { x: 48 },
  scale: { scale: 0.92, y: 24 },
};

const itemVariants = (from: Direction, delay = 0): Variants => ({
  hidden: { opacity: 0, ...offsets[from] },
  show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0.75, ease: EASE, delay } },
});

type RevealProps = {
  children: ReactNode;
  className?: string;
  from?: Direction;
  delay?: number;
};

/** Fades and slides a block into place the first time it scrolls into view. */
export function Reveal({ children, className, from = "up", delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={itemVariants(from, delay)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul";
  stagger?: number;
};

/** Container whose RevealItem children settle into place one after another. */
export function RevealGroup({ children, className, as = "div", stagger = 0.1 }: RevealGroupProps) {
  const Component = as === "ul" ? motion.ul : motion.div;
  return (
    <Component
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </Component>
  );
}

type RevealItemProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  from?: Direction;
};

export function RevealItem({ children, className, as = "div", from = "up" }: RevealItemProps) {
  const Component = as === "li" ? motion.li : as === "article" ? motion.article : motion.div;
  return (
    <Component className={className} variants={itemVariants(from)}>
      {children}
    </Component>
  );
}
