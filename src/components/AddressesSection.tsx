import { MapPin } from "lucide-react";

const addresses = [
  { name: "Télécom Physique Strasbourg", address: "300 Bd Sébastien Brant, 67400 Illkirch-Graffenstaden" },
  { name: "Fabeon & Alsace Digitale", address: "Parc d'Innovation, 67400 Illkirch-Graffenstaden" },
  { name: "Axians", address: "Parc d'Innovation, 67400 Illkirch-Graffenstaden" },
  { name: "ISU — International Space University", address: "1 Rue Jean-Dominique Cassini, 67400 Illkirch-Graffenstaden" },
];

const AddressesSection = () => {
  return (
    <section id="adresses" className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          Les <span className="text-secondary">Lieux</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {addresses.map((loc, i) => (
            <div key={i} className="bg-muted rounded-xl p-5 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-sm font-bold text-foreground">{loc.name}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">{loc.address}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AddressesSection;
