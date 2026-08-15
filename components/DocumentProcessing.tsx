"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Lock, FileCheck, Award, Check, Bot } from "lucide-react";
import { GlassCard, Section, Container } from "./ui";
import { BackgroundRays } from "./effects/BackgroundRays";

const securityBadges = [
  { icon: Lock, label: "AES-256 Encryption" },
  { icon: Shield, label: "SOC 2 Certified" },
  { icon: FileCheck, label: "GDPR Compliant" },
  { icon: Award, label: "ISO 27001" },
];

const processingFeatures = [
  "Automated invoice processing",
  "Smart contract management",
  "Real-time document verification",
  "Multi-format support (PDF, CSV, XML)",
  "OCR and data extraction",
  "Automated workflow triggers",
];

export const DocumentProcessing: React.FC = () => {
  return (
    <Section id="solutions" className="bg-white relative overflow-hidden">
      <BackgroundRays
        origin="right"
        color="#1a1a1a"
        speed={0.25}
        intensity="medium"
      />
      <div className="absolute inset-0 bg-white/90 pointer-events-none" />
      <Container maxWidth="2xl" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard variant="strong" padding="xl">
              {/* Flow Diagram */}
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-xl text-sm font-medium">
                    <FileCheck className="w-4 h-4" strokeWidth={1.5} />
                    Document Upload
                  </div>
                </div>

                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex justify-center"
                >
                  <svg
                    width="2"
                    height="40"
                    className="text-foreground/20"
                  >
                    <line
                      x1="1"
                      y1="0"
                      x2="1"
                      y2="40"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  </svg>
                </motion.div>

                <div className="text-center">
                  <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-xl text-sm font-medium">
                    <Bot className="w-4 h-4" strokeWidth={1.5} />
                    AI Processing
                  </div>
                </div>

                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="flex justify-center"
                >
                  <svg
                    width="2"
                    height="40"
                    className="text-foreground/20"
                  >
                    <line
                      x1="1"
                      y1="0"
                      x2="1"
                      y2="40"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  </svg>
                </motion.div>

                <div className="text-center">
                  <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-xl text-sm font-medium">
                    <Check className="w-4 h-4" strokeWidth={1.5} />
                    Validated & Stored
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-foreground/10">
                <div className="text-center">
                  <div className="text-2xl font-bold tracking-tight">99.9%</div>
                  <div className="text-xs text-foreground/60 mt-1 font-light">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold tracking-tight">&lt;2s</div>
                  <div className="text-xs text-foreground/60 mt-1 font-light">Processing</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold tracking-tight">100%</div>
                  <div className="text-xs text-foreground/60 mt-1 font-light">Secure</div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-fluid-3xl font-bold tracking-tight">
              Intelligent <span className="text-gradient">Document</span> Processing
            </h2>

            <p className="text-fluid-base text-foreground/70 leading-relaxed font-light">
              Automate your energy documentation workflow with AI-powered
              processing. From utility bills to compliance reports, our
              system handles it all with enterprise-grade security.
            </p>

            <GlassCard variant="subtle" padding="lg">
              <ul className="space-y-4">
                {processingFeatures.map((feature, index) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-foreground/60" strokeWidth={2} />
                    <span className="text-foreground/80 font-light">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </GlassCard>

            {/* Security Badges */}
            <div>
              <p className="text-sm font-medium text-foreground/60 mb-4">
                Enterprise Security & Compliance
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {securityBadges.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <GlassCard
                      key={badge.label}
                      variant="subtle"
                      padding="sm"
                      className="text-center"
                      hover={false}
                    >
                      <Icon className="w-6 h-6 mx-auto mb-2 text-foreground/70" strokeWidth={1.5} />
                      <div className="text-xs text-foreground/70 font-light">{badge.label}</div>
                    </GlassCard>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
};
