"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const roles = ["DevOps Engineer", "Cloud Architect", "Automation Specialist", "Infrastructure Engineer"];

export function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: "Training", value: "60 Hours" },
    { label: "Duration", value: "1 Month" },
    { label: "Stack", value: "8+ Tech" },
    { label: "Location", value: "KTM" },
  ];

  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden">
      {/* Background with dot pattern and blue radial glow */}
      <div className="absolute inset-0 z-0 bg-dot-pattern opacity-40 dark:opacity-20" />
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div className="h-[40rem] w-[40rem] rounded-full bg-blue-500/10 blur-[100px] dark:bg-blue-500/20" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-flex items-center rounded-full border border-border bg-background/50 px-3 py-1 text-sm text-muted-foreground backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse" />
            Available for opportunities
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Prabhash Bishwakarma
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center justify-center text-2xl font-medium text-muted-foreground sm:text-3xl lg:text-4xl">
            <span className="mr-2 mb-2 sm:mb-0">I am a</span>
            <div className="relative h-[1.5em] w-[320px] overflow-hidden text-center sm:text-left sm:w-[400px] lg:w-[500px]">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={currentRoleIndex}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute inset-0 flex items-center justify-center sm:justify-start whitespace-nowrap text-foreground"
                >
                  {roles[currentRoleIndex]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Architecting robust infrastructure, streamlining deployments, and empowering development teams through efficient automation. Building resilient systems from the ground up.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <div 
              key={i} 
              className="flex flex-col items-center justify-center rounded-xl border border-border/50 bg-background/40 p-4 backdrop-blur-sm transition-colors hover:bg-muted/50"
            >
              <span className="text-3xl font-bold text-foreground">{stat.value}</span>
              <span className="text-sm font-medium text-muted-foreground mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
