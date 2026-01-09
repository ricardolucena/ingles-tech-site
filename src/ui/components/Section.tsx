import React from "react";
import { cn } from "../lib/cn";

export function Section({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("py-12", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}
