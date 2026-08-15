"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  suffix?: string;
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  suffix = "",
  duration = 2,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [target, setTarget] = useState(0);

  useEffect(() => {
    if (isInView) {
      // Extract numeric part from value
      const numericValue = parseInt(value.replace(/\D/g, ""), 10) || 0;
      setTarget(numericValue);
    }
  }, [isInView, value]);

  const spring = useSpring(0, {
    stiffness: 50,
    damping: 20,
    duration: duration * 1000,
  });

  const display = useTransform(spring, (latest) =>
    Math.floor(latest).toLocaleString()
  );

  useEffect(() => {
    if (target > 0) {
      spring.set(target);
    }
  }, [spring, target]);

  return (
    <div ref={ref}>
      <motion.span>{display}</motion.span>
      {suffix && <span>{suffix}</span>}
    </div>
  );
};
