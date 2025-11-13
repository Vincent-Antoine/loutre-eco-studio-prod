import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import model1 from "@/assets/maison-modele-1.jpg";
import model2 from "@/assets/maison-modele-2.jpg";
import model3 from "@/assets/maison-modele-3.jpg";
import heroImage from "@/assets/hero-maison-eco.jpg";

const realizations = [
  {
    id: 1,
    image: heroImage,
    title: "Villa contemporaine en forêt",
    location: "Landes",
    year: "2024",
  },
  {
    id: 2,
    image: model2,
    title: "Maison familiale moderne",
    location: "Gironde",
    year: "2024",
  },
  {
    id: 3,
    image: model1,
    title: "Résidence éco-responsable",
    location: "Lot-et-Garonne",
    year: "2023",
  },
  {
    id: 4,
    image: model3,
    title: "Maison contemporaine",
    location: "Dordogne",
    year: "2023",
  },
];

export const RealizationsSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Nos réalisations
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Plus de 1500 maisons construites avec passion et savoir-faire
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {realizations.map((item) => (
            <Card key={item.id} className="card-premium overflow-hidden group cursor-pointer">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-white/90">{item.location} • {item.year}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="rounded-full bg-primary hover:bg-accent group">
            Découvrir toutes nos réalisations
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};
