"use client";

import React from "react";
import { motion } from "framer-motion";
import { useScrollProgress } from "@/lib/hooks";

export const ScrollProgressBar: React.FC = () => {
  const { scaleX } = useScrollProgress();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-foreground via-accent to-foreground origin-left z-50"
      style={{ scaleX }}
    />
  );
};
