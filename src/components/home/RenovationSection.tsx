import { Button } from "@/components/ui/button";
import { ArrowRight, Wrench, Home, Hammer } from "lucide-react";
import renovationImage from "@/assets/renovation-travaux.jpg";

const services = [
  {
    icon: Home,
    title: "Extension de maison",
    description: "Agrandissez votre espace de vie",
  },
  {
    icon: Hammer,
    title: "Rénovation complète",
    description: "Modernisez votre habitation",
  },
  {
    icon: Wrench,
    title: "Surélévation",
    description: "Gagnez un étage supplémentaire",
  },
];

export const RenovationSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-6 py-3 rounded-full">
                <Wrench size={20} />
                <span className="font-semibold">Travaux & Rénovation</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Rénovation, extension et surélévation
              </h2>
              <p className="text-xl text-muted-foreground">
                Transformez et modernisez votre habitat avec notre expertise en rénovation durable et éco-responsable
              </p>
            </div>

            <div className="space-y-6">
              {services.map((service, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-secondary transition-colors">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <service.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button size="lg" className="rounded-full bg-primary hover:bg-accent group">
              En savoir plus
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={renovationImage}
                alt="Travaux de rénovation"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                  <div className="text-3xl font-bold mb-2">Plus de 500</div>
                  <div className="text-lg">projets de rénovation réalisés</div>
                </div>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-full opacity-20 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};
