"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { GlassCard, Section, Container } from "./ui";
import { BackgroundRays } from "./effects/BackgroundRays";

const testimonials = [
  {
    quote: "Rayfield Systems reduced our energy costs by 42% in the first year. The AI-powered insights are game-changing for our operations.",
    name: "Sarah Chen",
    title: "Director of Operations",
    company: "TechCorp Industries",
    rating: 5,
  },
  {
    quote: "The seamless integration with our existing infrastructure was impressive. Real-time monitoring has given us unprecedented control over energy usage.",
    name: "Michael Rodriguez",
    title: "Sustainability Manager",
    company: "Green Manufacturing Co.",
    rating: 5,
  },
  {
    quote: "Best investment we've made in facility management. The predictive analytics have helped us avoid costly outages and optimize our entire grid.",
    name: "Emily Thompson",
    title: "Chief Technology Officer",
    company: "Metro Data Centers",
    rating: 5,
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
          }`}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
};

export const Testimonials: React.FC = () => {
  return (
    <Section id="about" className="bg-white relative overflow-hidden">
      <BackgroundRays
        origin="bottom-center"
        color="#1a1a1a"
        speed={0.15}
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
            Trusted by <span className="text-gradient">Industry Leaders</span>
          </h2>
          <p className="text-fluid-lg text-foreground/70 max-w-2xl mx-auto font-light">
            See what our customers have to say about transforming their energy management
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard
                variant="default"
                padding="lg"
                className="h-full flex flex-col relative backdrop-blur-xl"
              >
                {/* Quote Mark */}
                <div className="absolute top-6 right-6 text-6xl text-foreground/5 font-serif leading-none">
                  "
                </div>

                {/* Rating */}
                <div className="mb-4">
                  <StarRating rating={testimonial.rating} />
                </div>

                {/* Quote */}
                <blockquote className="text-foreground/80 italic leading-relaxed mb-6 flex-grow font-light">
                  "{testimonial.quote}"
                </blockquote>

                {/* Attribution */}
                <div className="mt-auto pt-4 border-t border-foreground/10">
                  <div className="font-semibold text-foreground tracking-tight">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-foreground/60 mt-1 font-light">
                    {testimonial.title}
                  </div>
                  <div className="text-sm text-foreground/50 font-light">
                    {testimonial.company}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
