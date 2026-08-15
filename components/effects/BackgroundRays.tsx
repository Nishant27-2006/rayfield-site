"use client";

import React from "react";
import LightRays from "./LightRays";

interface BackgroundRaysProps {
  origin?: string;
  color?: string;
  speed?: number;
  intensity?: "subtle" | "medium" | "strong";
  className?: string;
}

export const BackgroundRays: React.FC<BackgroundRaysProps> = ({
  origin = "top-center",
  color = "#000000",
  speed = 0.3,
  intensity = "subtle",
  className = "",
}) => {
  const intensitySettings = {
    subtle: {
      spread: 0.5,
      length: 1.5,
      mouseInfluence: 0.05,
      noise: 0.01,
      distortion: 0.02,
      saturation: 0.3,
    },
    medium: {
      spread: 0.6,
      length: 1.8,
      mouseInfluence: 0.08,
      noise: 0.02,
      distortion: 0.03,
      saturation: 0.4,
    },
    strong: {
      spread: 0.7,
      length: 2.0,
      mouseInfluence: 0.12,
      noise: 0.03,
      distortion: 0.05,
      saturation: 0.5,
    },
  };

  const settings = intensitySettings[intensity];

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <LightRays
        raysOrigin={origin}
        raysColor={color}
        raysSpeed={speed}
        lightSpread={settings.spread}
        rayLength={settings.length}
        followMouse={true}
        mouseInfluence={settings.mouseInfluence}
        noiseAmount={settings.noise}
        distortion={settings.distortion}
        fadeDistance={1.2}
        saturation={settings.saturation}
      />
    </div>
  );
};
