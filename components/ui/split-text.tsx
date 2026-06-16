"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

interface SplitTextProps {
  text: string;
  className?: string;
  by?: "word" | "char";
  delay?: number;
  stagger?: number;
}

export default function SplitText({ text, className, by = "word", delay = 0, stagger = 0.045 }: SplitTextProps) {
  const reduceMotion = useReducedMotion();
  const pieces = by === "char" ? Array.from(text) : text.split(" ");

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: "110%", rotateX: -80 },
    visible: { opacity: 1, y: "0%", rotateX: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      variants={container}
      style={{ display: "inline-block" }}
      aria-label={text}
    >
      {pieces.map((piece, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.1em" }}
        >
          <motion.span
            variants={item}
            className={className}
            style={{ display: "inline-block", transformOrigin: "0% 100%" }}
          >
            {piece}
            {by === "word" && i < pieces.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
