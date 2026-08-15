"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Bot, BarChart3, Check } from "lucide-react";
import { GlassCard, Section, Container } from "./ui";
import { BackgroundRays } from "./effects/BackgroundRays";

const features = [
  {
    icon: Zap,
    title: "Smart Grid Integration",
    description: "Seamlessly connect with existing energy infrastructure for real-time monitoring and control.",
    items: [
      "Real-time data synchronization",
      "Multi-protocol support (Modbus, BACnet, MQTT)",
      "Cloud-based management dashboard",
      "Automatic fault detection",
    ],
  },
  {
    icon: Bot,
    title: "AI-Powered Optimization",
    description: "Machine learning algorithms continuously optimize energy usage patterns and predict future demands.",
    items: [
      "Predictive load forecasting",
      "Automated demand response",
      "Anomaly detection and alerts",
      "Self-learning optimization",
    ],
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Comprehensive insights and reporting tools to track performance and identify opportunities.",
    items: [
      "Customizable dashboards",
      "Energy consumption breakdown",
      "Cost savings projections",
      "Export reports (PDF, CSV, Excel)",
    ],
  },
];

export const Features: React.FC = () => {
  return (
    <Section id="features" className="bg-white relative overflow-hidden">
      <BackgroundRays
        origin="top-left"
        color="#1a1a1a"
        speed={0.2}
        intensity="medium"
      />
      <div className="absolute inset-0 bg-white/90 pointer-events-none" />
      <Container maxWidth="2xl" className="relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-fluid-3xl font-bold mb-4 tracking-tight">
            What We <span className="text-gradient">Do</span>
          </h2>
          <p className="text-fluid-lg text-foreground/70 max-w-2xl mx-auto font-light">
            Comprehensive energy automation solutions designed for modern enterprises
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlassCard variant="subtle" padding="xl" className="h-full">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-foreground/5 to-foreground/10 flex items-center justify-center mb-6 shadow-sm border border-foreground/5">
                    <Icon className="w-7 h-7 text-foreground/80" strokeWidth={1.5} />
                  </div>

                  {/* Title */}
                  <h3 className="text-fluid-xl font-semibold mb-3 text-foreground tracking-tight">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-foreground/70 mb-6 leading-relaxed font-light">
                    {feature.description}
                  </p>

                  {/* Feature List */}
                  <ul className="space-y-3">
                    {feature.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-foreground/80"
                      >
                        <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-foreground/60" strokeWidth={2} />
                        <span className="font-light">{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
};
