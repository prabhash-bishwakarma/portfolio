"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  {
    name: "Email",
    href: "mailto:prabhash23@gmail.com",
    value: "prabhash23@gmail.com",
    icon: Mail,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/prabhash-bishwakarma-9663a02b5",
    value: "in/prabhash-bishwakarma",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/prabhash-bishwakarma",
    value: "prabhash-bishwakarma",
    icon: FaGithub,
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-background relative border-t border-border/50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-16 md:text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Let's Connect</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Open to new opportunities and discussions about infrastructure, automation, and DevOps practices.
          </p>
        </div>

        <div className="grid gap-6">
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.name}
                href={link.href}
                target={link.name !== "Email" ? "_blank" : undefined}
                rel={link.name !== "Email" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex items-center justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{link.name}</h3>
                    <p className="text-sm text-muted-foreground">{link.value}</p>
                  </div>
                </div>
                
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ x: -10, opacity: 0 }}
                    whileHover={{ x: 0, opacity: 1 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </motion.div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
