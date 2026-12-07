"use client";

import { motion } from "framer-motion";

export function MeshGradient() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden
    >
      <motion.div
        className="absolute -top-1/2 -right-1/2 w-[600px] h-[600px] rounded-full bg-violet/20 blur-[120px]"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
        style={{
          animation: "float1 20s ease-in-out infinite",
        }}
      />
      <motion.div
        className="absolute -bottom-1/2 -left-1/2 w-[500px] h-[500px] rounded-full bg-sky/15 blur-[120px]"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.2,
          delay: 0.2,
          ease: [0.21, 0.47, 0.32, 0.98],
        }}
        style={{
          animation: "float2 25s ease-in-out infinite",
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-emerald/10 blur-[100px]"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.2,
          delay: 0.4,
          ease: [0.21, 0.47, 0.32, 0.98],
        }}
        style={{
          animation: "float3 18s ease-in-out infinite",
        }}
      />
      <style jsx global>{`
        @keyframes float1 {
          0%,
          100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(30px, -20px) rotate(90deg);
          }
          50% {
            transform: translate(-20px, 30px) rotate(180deg);
          }
          75% {
            transform: translate(-30px, -30px) rotate(270deg);
          }
        }
        @keyframes float2 {
          0%,
          100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(-25px, 30px) rotate(-90deg);
          }
          50% {
            transform: translate(30px, 20px) rotate(-180deg);
          }
          75% {
            transform: translate(20px, -25px) rotate(-270deg);
          }
        }
        @keyframes float3 {
          0%,
          100% {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          33% {
            transform: translate(calc(-50% + 15px), calc(-50% - 15px))
              rotate(120deg);
          }
          66% {
            transform: translate(calc(-50% - 15px), calc(-50% + 15px))
              rotate(240deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .float1,
          .float2,
          .float3 {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
