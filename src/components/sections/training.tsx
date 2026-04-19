"use client";

import { motion } from "framer-motion";
import { ExternalLink, Award, GraduationCap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const trainingTopics = [
  "Linux Administration",
  "Networking Basics",
  "Virtualization (VMware)",
  "Docker Containers",
  "Git & GitHub",
  "Jenkins CI/CD",
  "Cloud Concepts",
  "Infrastructure Operations"
];

export function Training() {
  return (
    <section id="training" className="py-24 bg-muted/30 relative border-t border-border/50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-16 md:text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Education & Training</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Formal education and specialized training that form the foundation of my technical expertise.
          </p>
        </div>

        <div className="space-y-8">
          {/* Deerwalk Training Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Blue accent stripe */}
            <div className="absolute -left-[1px] top-4 bottom-4 w-1 bg-blue-500 rounded-r-md z-10" />
            
            <Card className="relative overflow-hidden border-border/50 hover:border-border transition-colors">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <Award className="h-6 w-6 text-blue-500" />
                      DevOps Training
                    </CardTitle>
                    <CardDescription className="text-base mt-2">
                      Deerwalk Training Center, KTM • 1 Month (60 Hours)
                    </CardDescription>
                  </div>
                  <a 
                    href="https://drive.google.com/file/d/1MfNgFjJyf1K6TjcCHH73pwf7jzgBfU50/view?usp=sharing" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    View Certificate
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </a>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">
                  Intensive, hands-on training program focused on core DevOps principles, tools, and methodologies. Gained practical experience in setting up environments, managing infrastructure, and automating workflows.
                </p>
                <div className="flex flex-wrap gap-2">
                  {trainingTopics.map((topic) => (
                    <Badge key={topic} variant="secondary" className="bg-secondary/50 hover:bg-secondary/80">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Academic Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            <Card className="bg-background/50 border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-muted-foreground" />
                  Bachelor of Computer Applications (BCA)
                </CardTitle>
                <CardDescription>
                  Texas International College
                  <br />
                  <span className="text-xs">Sep 2020 - Sep 2025</span>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-background/50 border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-muted-foreground" />
                  +2 Science
                </CardTitle>
                <CardDescription>
                  Liverpool International College
                  <br />
                  <span className="text-xs">Completed</span>
                </CardDescription>
              </CardHeader>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
