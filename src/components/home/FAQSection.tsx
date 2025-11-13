import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quels sont les délais de construction d'une maison ?",
    answer: "Les délais varient selon le projet, mais comptez en moyenne 8 à 12 mois entre la signature du contrat et la livraison de votre maison. Ce délai inclut les études, l'obtention du permis de construire et la construction.",
  },
  {
    question: "Proposez-vous des maisons sur mesure ?",
    answer: "Absolument ! Nous proposons à la fois des modèles personnalisables et des conceptions entièrement sur mesure. Notre équipe d'architectes et de conseillers vous accompagne pour créer la maison qui vous ressemble.",
  },
  {
    question: "Quelles sont les garanties offertes ?",
    answer: "Toutes nos constructions bénéficient des garanties légales : garantie de parfait achèvement (1 an), garantie biennale (2 ans) et garantie décennale (10 ans). Nous sommes également couverts par une assurance dommages-ouvrage.",
  },
  {
    question: "Comment se déroule le financement ?",
    answer: "Nous vous accompagnons dans vos démarches de financement. Vous pouvez bénéficier d'un prêt à taux zéro (PTZ) selon votre éligibilité, et nous travaillons avec plusieurs partenaires bancaires pour vous proposer les meilleures solutions.",
  },
  {
    question: "Que signifie 'maison éco-responsable' ?",
    answer: "Nos maisons respectent la réglementation RE2020, utilisent des matériaux biosourcés et recyclables, garantissent une excellente performance énergétique (label A+), et sont conçues pour minimiser leur impact environnemental tout au long de leur cycle de vie.",
  },
  {
    question: "Puis-je visiter des maisons témoins ?",
    answer: "Oui ! Nous disposons de plusieurs maisons témoins dans nos différentes agences. Contactez-nous pour prendre rendez-vous et découvrir nos réalisations en conditions réelles.",
  },
];

export const FAQSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Questions fréquentes
          </h2>
          <p className="text-xl text-muted-foreground">
            Vous avez des questions ? Nous avons les réponses
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-border rounded-2xl px-6 bg-card"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6">
                <span className="text-lg font-semibold text-foreground pr-4">
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Vous ne trouvez pas la réponse à votre question ?
          </p>
          <a
            href="/faq"
            className="text-primary hover:text-accent font-semibold transition-colors"
          >
            Voir toutes les questions →
          </a>
        </div>
      </div>
    </section>
  );
};
