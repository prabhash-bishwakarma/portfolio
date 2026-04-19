"use client";

import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { motion } from "framer-motion";

export function Navbar() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold sm:inline-block tracking-tight">Prabhash</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-6 text-sm font-medium text-muted-foreground">
          <nav className="hidden sm:flex items-center space-x-6">
            <Link href="#skills" className="transition-colors hover:text-foreground">Skills</Link>
            <Link href="#training" className="transition-colors hover:text-foreground">Training</Link>
            <Link href="#contact" className="transition-colors hover:text-foreground">Contact</Link>
          </nav>
          <div className="flex items-center space-x-2">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
