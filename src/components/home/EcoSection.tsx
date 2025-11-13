import { Card } from "@/components/ui/card";
import { Leaf, TreePine, Recycle, Home, Award, Heart } from "lucide-react";
import otterImage from "@/assets/loutre-mascotte.png";

const commitments = [
  {
    icon: TreePine,
    title: "Arbres plantés",
    value: "5000+",
    description: "Un arbre planté pour chaque maison construite",
  },
  {
    icon: Recycle,
    title: "Matériaux recyclés",
    value: "85%",
    description: "De nos matériaux sont recyclables ou biosourcés",
  },
  {
    icon: Leaf,
    title: "Norme RE2020",
    value: "100%",
    description: "Toutes nos constructions respectent la RE2020",
  },
  {
    icon: Award,
    title: "Label écologique",
    value: "A+",
    description: "Performance énergétique exceptionnelle",
  },
];

export const EcoSection = () => {
  return (
    <section className="section-padding bg-secondary relative overflow-hidden">
      {/* Decorative Otter Mascot */}
      <div className="absolute right-0 bottom-0 opacity-10 hidden lg:block">
        <img src={otterImage} alt="Loutre mascotte" className="w-64 h-64 object-contain" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-6 py-3 rounded-full">
            <Heart size={20} />
            <span className="font-semibold">Notre engagement</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Construction éco-responsable
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Nous plaçons l'environnement au cœur de chaque projet pour construire un avenir durable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {commitments.map((item, index) => (
            <Card key={index} className="card-premium p-6 text-center space-y-4 bg-background">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto">
                <item.icon size={32} />
              </div>
              <div className="text-4xl font-bold text-primary">{item.value}</div>
              <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.description}</p>
            </Card>
          ))}
        </div>

        {/* Additional Content */}
        <div className="bg-primary text-primary-foreground rounded-3xl p-12 text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <img src={otterImage} alt="Loutre mascotte" className="w-20 h-20 object-contain" />
          </div>
          <h3 className="text-3xl font-bold mb-4">
            Notre mascotte, la loutre
          </h3>
          <p className="text-lg text-primary-foreground/90">
            Symbole de la famille, de la nature et de la bienveillance, notre mascotte loutre représente nos valeurs fondamentales : respect de l'environnement, proximité humaine et construction durable pour les générations futures.
          </p>
        </div>
      </div>
    </section>
  );
};
