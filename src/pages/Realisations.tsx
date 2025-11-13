import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { MapPin, Calendar } from "lucide-react";
import model1 from "@/assets/maison-modele-1.jpg";
import model2 from "@/assets/maison-modele-2.jpg";
import model3 from "@/assets/maison-modele-3.jpg";
import heroImage from "@/assets/hero-maison-eco.jpg";
import familleImage from "@/assets/famille-heureuse.jpg";
import annonceImage from "@/assets/annonce-1.jpg";

const realizations = [
  {
    id: 1,
    image: heroImage,
    title: "Villa contemporaine en forêt",
    location: "Landes",
    year: "2024",
    surface: "180 m²",
  },
  {
    id: 2,
    image: model2,
    title: "Maison familiale moderne",
    location: "Gironde",
    year: "2024",
    surface: "150 m²",
  },
  {
    id: 3,
    image: model1,
    title: "Résidence éco-responsable",
    location: "Lot-et-Garonne",
    year: "2023",
    surface: "120 m²",
  },
  {
    id: 4,
    image: model3,
    title: "Maison contemporaine",
    location: "Dordogne",
    year: "2023",
    surface: "135 m²",
  },
  {
    id: 5,
    image: annonceImage,
    title: "Villa avec piscine",
    location: "Pyrénées-Atlantiques",
    year: "2024",
    surface: "200 m²",
  },
  {
    id: 6,
    image: familleImage,
    title: "Maison familiale chaleureuse",
    location: "Gers",
    year: "2023",
    surface: "140 m²",
  },
];

const Realisations = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-primary">
          <div className="absolute inset-0">
            <img src={heroImage} alt="Nos réalisations" className="w-full h-full object-cover opacity-20" />
          </div>
          <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center text-primary-foreground">
            <div className="max-w-4xl mx-auto space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold">
                Nos réalisations
              </h1>
              <p className="text-xl">
                Plus de 1500 maisons construites avec passion et savoir-faire
              </p>
              <div className="grid grid-cols-3 gap-8 pt-8 max-w-2xl mx-auto">
                <div className="space-y-2">
                  <div className="text-4xl font-bold">1500+</div>
                  <div className="text-sm">Maisons construites</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold">20+</div>
                  <div className="text-sm">Ans d'expérience</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold">4.7/5</div>
                  <div className="text-sm">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Realizations Grid */}
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {realizations.map((item) => (
                <Card key={item.id} className="card-premium overflow-hidden group cursor-pointer">
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <MapPin size={16} />
                            <span>{item.location}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar size={16} />
                            <span>{item.year}</span>
                          </div>
                        </div>
                        <div className="text-sm mt-2">{item.surface}</div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Realisations;
