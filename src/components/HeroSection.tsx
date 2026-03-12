import heroImage from "@/assets/hero-robotech.jpg";
import { Calendar, MapPin, Users, Cpu, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="RoboTech Girls Day - Robots et technologie" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <p className="font-display text-sm tracking-[0.3em] uppercase text-secondary mb-4 text-glow-magenta">
            Édition 2026 — Parc d'Innovation
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-6">
            <span className="text-primary text-glow-cyan">ROBOTECH</span>
            <br />
            <span className="text-secondary text-glow-magenta">GIRL'S</span>{" "}
            <span className="text-foreground">DAY</span>
          </h1>
          <p className="font-display text-xl md:text-2xl text-accent font-bold mb-8">
            La tech, c'est aussi ton terrain de jeu
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <div className="flex items-center gap-2 bg-muted/60 backdrop-blur-sm border border-border rounded-lg px-4 py-3">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">Strasbourg</span>
            </div>
            <div className="flex items-center gap-2 bg-muted/60 backdrop-blur-sm border border-border rounded-lg px-4 py-3">
              <Calendar className="w-5 h-5 text-secondary" />
              <span className="text-foreground font-medium">24 Mars 2026</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: Users, text: "120 jeunes filles de collèges et lycées" },
              { icon: Cpu, text: "Des ateliers immersifs" },
              { icon: MapPin, text: "Des lieux emblématiques du Parc d'Innovation" },
              { icon: Sparkles, text: "Une occasion de rencontrer des entreprises" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-card/40 backdrop-blur-sm border border-border/50 rounded-lg p-4">
                <item.icon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
