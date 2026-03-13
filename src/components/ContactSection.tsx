import { Mail, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-8 text-foreground">
          Contact
        </h2>
        <div className="max-w-md mx-auto space-y-4">
          <h3 className="font-display text-lg font-bold text-primary">Alsace Digitale</h3>
          <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span>13 rue Jacques Peirotes, 67000 Strasbourg</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <a href="mailto:contact@alsacedigitale.org" className="text-primary hover:underline text-sm">
              contact@alsacedigitale.org
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
