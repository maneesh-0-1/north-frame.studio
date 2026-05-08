"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function BlueprintGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Generate some static particles that might animate
  const particles = Array.from({ length: 30 }).map((_, i) => {
    // Snap to 40px grid intersections
    const x = Math.floor(Math.random() * 50) * 40;
    const y = Math.floor(Math.random() * 25) * 40;
    return { id: i, x, y };
  });

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
    >
      {/* Base Grid */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-30"></div>

      {/* Mouse Glow */}
      <div
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none transition-opacity duration-300"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 70%)",
          left: mousePos.x - 200,
          top: mousePos.y - 200,
          opacity: mousePos.x !== -1000 ? 1 : 0
        }}
      />

      {/* Animated SVG Grid overlay for "tracing" effect */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <pattern id="tracing-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <motion.path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: [0, 1, 1],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tracing-grid)" />
      </svg>

      {/* Floating Particles snapping to grid */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-[3px] h-[3px] bg-white rounded-full opacity-60"
          initial={{
            x: particle.x - 1.5,
            y: particle.y - 1.5,
            opacity: 0,
          }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0.5, 1.5, 0.5],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
}
