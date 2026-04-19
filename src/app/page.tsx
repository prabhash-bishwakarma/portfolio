import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Training } from "@/components/sections/training";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <Hero />
      <Skills />
      <Training />
      <Contact />

      <footer className="border-t border-border/40 py-6 md:py-0">
        <div className="container mx-auto flex flex-col items-center justify-center gap-4 md:h-16 md:flex-row px-4">
          <p className="text-center text-sm leading-loose text-muted-foreground">

            © {new Date().getFullYear()} Prabhash | All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
