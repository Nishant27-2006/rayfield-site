"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Calendar } from "lucide-react";
import { GlassCard, Button } from "./ui";
import { BackgroundRays } from "./effects/BackgroundRays";

export const FooterCTA: React.FC = () => {
  return (
    <section id="contact" className="relative py-20 overflow-hidden bg-white">
      <BackgroundRays
        origin="top-center"
        color="#1a1a1a"
        speed={0.2}
        intensity="subtle"
      />
      {/* White overlay */}
      <div className="absolute inset-0 bg-white/90" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard variant="strong" padding="xl" className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-fluid-3xl font-bold mb-4 tracking-tight">
                Ready to Transform Your{" "}
                <span className="text-gradient">Energy Future?</span>
              </h2>
              <p className="text-fluid-lg text-foreground/70 max-w-2xl mx-auto font-light">
                Join thousands of organizations already saving energy and reducing costs
                with Rayfield Systems
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Email Contact */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <GlassCard variant="subtle" padding="lg" className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-foreground/5 to-foreground/10 flex items-center justify-center flex-shrink-0 border border-foreground/5">
                      <Mail className="w-5 h-5 text-foreground/80" strokeWidth={1.5} />
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold text-lg mb-2 tracking-tight">Email Us</h3>
                      <p className="text-sm text-foreground/70 mb-4 font-light">
                        Get in touch with our team for any inquiries
                      </p>
                      <a
                        href="mailto:contact@rayfieldsystems.com"
                        className="text-foreground font-medium hover:text-accent transition-smooth focus-ring inline-block"
                      >
                        contact@rayfieldsystems.com
                      </a>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>

              {/* Demo Booking */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <GlassCard variant="subtle" padding="lg" className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-foreground/5 to-foreground/10 flex items-center justify-center flex-shrink-0 border border-foreground/5">
                      <Calendar className="w-5 h-5 text-foreground/80" strokeWidth={1.5} />
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold text-lg mb-2 tracking-tight">Book a Demo</h3>
                      <p className="text-sm text-foreground/70 mb-4 font-light">
                        Schedule a personalized demo with our experts
                      </p>
                      <Button variant="primary" size="sm" className="w-full">
                        Schedule Demo
                      </Button>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </div>

            {/* Additional Info */}
            <div className="mt-12 pt-8 border-t border-foreground/10 text-center">
              <p className="text-sm text-foreground/60 font-light">
                Have questions? Call us at{" "}
                <a
                  href="tel:+1-800-RAYFIELD"
                  className="text-foreground font-medium hover:text-accent transition-smooth focus-ring"
                >
                  +1 (800) RAYFIELD
                </a>
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};
