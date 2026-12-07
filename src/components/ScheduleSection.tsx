import scheduleBadge from "@/assets/schedule-badge.jpg";
import { Clock } from "lucide-react";

const schedule = [
  { time: "8h30 – 9h00", label: "Accueil des participantes", detail: "Remise des badges et du plan du Parc d'Innovation" },
  { time: "9h00 – 9h30", label: "Plénière", detail: "Présentation des métiers du numérique" },
  { time: "9h50 – 10h50", label: "Atelier n°1", highlight: true },
  { time: "11h10 – 12h10", label: "Atelier n°2", highlight: true },
  { time: "12h30 – 12h45", label: "Photo de groupe", detail: "Devant TPS" },
  { time: "12h45 – 13h30", label: "Repas à TPS" },
  { time: "13h50 – 14h50", label: "Atelier n°3", highlight: true },
  { time: "15h15 – 16h45", label: "Projection \"Don't go to the Police\"", detail: "TPS", highlight: true },
  { time: "16h45", label: "Retours d'expériences" },
];

const ScheduleSection = () => {
  return (
    <section id="planning" className="py-16 md:py-24 bg-accent">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12 text-accent-foreground">
          Planning de la Journée
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-5xl mx-auto items-center">
          <div className="hidden lg:flex justify-center">
            <img src={scheduleBadge} alt="RoboTech Girls Day badge" className="w-64 h-auto rounded-xl shadow-md" />
          </div>

          <div className="lg:col-span-2 space-y-1">
            {schedule.map((item, i) => (
              <div
                key={i}
                className={`flex items-start gap-4 p-3 rounded-lg ${
                  item.highlight
                    ? "bg-accent-foreground/10 border border-accent-foreground/20"
                    : "hover:bg-accent-foreground/5"
                }`}
              >
                <div className="flex items-center gap-2 min-w-[140px]">
                  <Clock className={`w-4 h-4 flex-shrink-0 ${item.highlight ? "text-accent-foreground" : "text-accent-foreground/60"}`} />
                  <span className={`font-display text-sm font-semibold ${item.highlight ? "text-accent-foreground" : "text-accent-foreground/60"}`}>
                    {item.time}
                  </span>
                </div>
                <div>
                  <span className="text-accent-foreground font-medium text-sm">{item.label}</span>
                  {item.detail && (
                    <span className="text-accent-foreground/60 text-sm ml-2">— {item.detail}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
