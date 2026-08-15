import React from "react";
import { Container } from "./Container";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  fullWidth?: boolean;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({
  children,
  className = "",
  containerClassName = "",
  fullWidth = false,
  id,
}) => {
  return (
    <section id={id} className={`py-20 lg:py-32 ${className}`}>
      {fullWidth ? (
        children
      ) : (
        <Container className={containerClassName}>{children}</Container>
      )}
    </section>
  );
};
