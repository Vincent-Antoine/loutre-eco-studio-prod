import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Marie & Thomas L.",
    location: "Bordeaux",
    rating: 5,
    text: "Immoconstruction a réalisé notre rêve ! Une maison magnifique, respectueuse de l'environnement, et une équipe à l'écoute du début à la fin du projet.",
    date: "Il y a 2 mois",
  },
  {
    id: 2,
    name: "Sophie M.",
    location: "Toulouse",
    rating: 5,
    text: "Professionnalisme, qualité et respect des délais. Notre maison sur mesure dépasse toutes nos attentes. Merci pour votre accompagnement !",
    date: "Il y a 3 mois",
  },
  {
    id: 3,
    name: "Pierre & Julie D.",
    location: "Nantes",
    rating: 5,
    text: "Excellente expérience avec Immoconstruction. La conception éco-responsable était notre priorité et ils ont su répondre à nos exigences.",
    date: "Il y a 1 mois",
  },
];

export const ReviewsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center space-x-2 text-accent mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={32} fill="currentColor" />
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Ils nous font confiance
          </h2>
          <div className="text-2xl font-semibold text-primary">
            4.7/5 sur 470 avis clients
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez les témoignages de nos clients satisfaits
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <Card key={review.id} className="card-premium p-8 relative">
              <Quote className="absolute top-6 right-6 text-secondary" size={48} />
              <div className="space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" className="text-accent" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed italic">
                  "{review.text}"
                </p>
                <div className="pt-4 border-t border-border">
                  <div className="font-semibold text-foreground">{review.name}</div>
                  <div className="text-sm text-muted-foreground">{review.location}</div>
                  <div className="text-xs text-muted-foreground mt-1">{review.date}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="text-primary hover:text-accent font-semibold inline-flex items-center space-x-2 transition-colors">
            <span>Voir tous les avis</span>
            <Star size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};
