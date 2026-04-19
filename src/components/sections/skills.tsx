"use client";

import { motion } from "framer-motion";
import { 
  Server, 
  Settings, 
  Container, 
  Terminal, 
  GitBranch, 
  Workflow, 
  Cloud 
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const skills = [
  { name: "VMware", icon: Server, description: "Virtualization & Infrastructure" },
  { name: "Jenkins", icon: Settings, description: "Continuous Integration" },
  { name: "Docker", icon: Container, description: "Containerization" },
  { name: "Linux", icon: Terminal, description: "System Administration" },
  { name: "GitHub", icon: FaGithub, description: "Version Control Hosting" },
  { name: "Git", icon: GitBranch, description: "Source Code Management" },
  { name: "CI/CD", icon: Workflow, description: "Pipeline Automation" },
  { name: "Cloud Concepts", icon: Cloud, description: "AWS & Cloud Native" },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-background relative border-t border-border/50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-16 md:text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Technical Arsenal</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Core technologies and tools I leverage to build, deploy, and maintain scalable infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-blue-500/50"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
                <p className="text-sm text-muted-foreground">{skill.description}</p>
                <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-blue-500/0 via-transparent to-transparent opacity-0 transition-opacity group-hover:from-blue-500/5 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
