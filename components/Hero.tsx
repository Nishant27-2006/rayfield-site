"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button, GlassCard, Container } from "./ui";
import { BackgroundRays } from "./effects/BackgroundRays";

const stats = [
  { number: "98%", label: "Energy Efficiency" },
  { number: "24/7", label: "Real-Time Monitoring" },
  { number: "50K+", label: "Installations" },
];

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-white">
      {/* WebGL Light Rays Background */}
      <BackgroundRays
        origin="top-center"
        color="#1a1a1a"
        speed={0.25}
        intensity="strong"
        className="z-0"
      />

      {/* White overlay to soften rays */}
      <div className="absolute inset-0 bg-white/90 z-0" />

      <Container maxWidth="2xl" className="relative z-10">
        <motion.div
          style={{ y, opacity }}
          className="text-center space-y-12"
        >
          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h1 className="text-fluid-4xl font-bold leading-[1.2] tracking-tight space-y-2">
              <span className="block text-foreground mb-3">AI-Powered</span>
              <span className="block text-gradient bg-gradient-to-r from-foreground via-accent to-foreground bg-clip-text text-transparent">
                Energy Automation
              </span>
            </h1>

            <p className="text-fluid-xl text-foreground/70 max-w-3xl mx-auto font-light leading-relaxed">
              Transform your energy management with intelligent automation
              and real-time optimization powered by cutting-edge AI
            </p>
          </motion.div>

          {/* Glass Card Description */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <GlassCard padding="xl" className="max-w-4xl mx-auto backdrop-blur-xl">
              <p className="text-fluid-base text-foreground/70 leading-relaxed font-light">
                Rayfield Systems revolutionizes how organizations manage energy consumption.
                Our platform combines machine learning, IoT sensors, and predictive analytics
                to reduce costs by up to 40% while minimizing environmental impact.
                Experience seamless integration with your existing infrastructure and
                gain unprecedented insights into your energy usage patterns.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="lg">
                  Start Free Trial
                </Button>
                <Button variant="glass" size="lg">
                  Watch Demo
                </Button>
              </div>
            </GlassCard>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              >
                <GlassCard
                  padding="lg"
                  variant="subtle"
                  className="text-center backdrop-blur-xl"
                >
                  <div className="text-fluid-3xl font-bold text-foreground tracking-tight">
                    {stat.number}
                  </div>
                  <div className="text-sm uppercase tracking-wider text-foreground/60 mt-2 font-light">
                    {stat.label}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-foreground/20 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-foreground/40 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};
