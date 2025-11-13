import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Home, Ruler, Bed } from "lucide-react";
import model1 from "@/assets/maison-modele-1.jpg";
import model2 from "@/assets/maison-modele-2.jpg";
import model3 from "@/assets/maison-modele-3.jpg";

const models = [
  {
    id: 1,
    name: "Modèle Harmonie",
    image: model1,
    surface: "120 m²",
    rooms: "4 chambres",
    price: "À partir de 220 000€",
    description: "Maison contemporaine aux lignes épurées avec bardage bois",
  },
  {
    id: 2,
    name: "Modèle Sérenité",
    image: model2,
    surface: "150 m²",
    rooms: "5 chambres",
    price: "À partir de 280 000€",
    description: "Architecture moderne avec terrasse et grande baie vitrée",
  },
  {
    id: 3,
    name: "Modèle Élégance",
    image: model3,
    surface: "135 m²",
    rooms: "4 chambres",
    price: "À partir de 250 000€",
    description: "Design minimaliste alliant confort et performance énergétique",
  },
];

export const ModelsSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Nos modèles de maisons
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez notre gamme de maisons éco-responsables, personnalisables selon vos envies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {models.map((model) => (
            <Card key={model.id} className="card-premium group cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src={model.image}
                  alt={model.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                  {model.price}
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-foreground">{model.name}</h3>
                <p className="text-muted-foreground">{model.description}</p>
                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Ruler size={18} className="text-primary" />
                    <span>{model.surface}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bed size={18} className="text-primary" />
                    <span>{model.rooms}</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full rounded-full group">
                  Découvrir
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="rounded-full bg-primary hover:bg-accent">
            Voir tous les modèles
          </Button>
          <Button size="lg" variant="outline" className="rounded-full">
            Conception sur mesure
          </Button>
          <Button size="lg" variant="outline" className="rounded-full">
            Extension de maison
          </Button>
        </div>
      </div>
    </section>
  );
};
