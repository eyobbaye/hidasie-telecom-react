import { motion, useReducedMotion } from "motion/react";

const easing = [0.22, 1, 0.36, 1];

export function Reveal({
  as = "div",
  children,
  delay = 0,
  stagger = 0,
  amount = 0.15,
  className,
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const Element = motion[as];

  return (
    <Element
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : delay,
            staggerChildren: reduceMotion ? 0 : stagger,
            ease: easing,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </Element>
  );
}

export function RevealItem({ as = "div", children, className, hover = true, ...props }) {
  const reduceMotion = useReducedMotion();
  const Element = motion[as];

  return (
    <Element
      variants={{
        hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: reduceMotion ? 0 : 0.55, ease: easing },
        },
      }}
      whileHover={reduceMotion || !hover ? undefined : { y: -4 }}
      whileTap={reduceMotion || !hover ? undefined : { scale: 0.98 }}
      className={className}
      {...props}
    >
      {children}
    </Element>
  );
}