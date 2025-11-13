import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const agencies = [
  {
    name: "Agence Bordeaux",
    address: "123 Avenue de la République, 33000 Bordeaux",
    phone: "05 56 XX XX XX",
    email: "bordeaux@immoconstruction.fr",
    hours: "Lun - Ven : 9h - 18h",
  },
  {
    name: "Agence Toulouse",
    address: "45 Boulevard Victor Hugo, 31000 Toulouse",
    phone: "05 61 XX XX XX",
    email: "toulouse@immoconstruction.fr",
    hours: "Lun - Ven : 9h - 18h",
  },
  {
    name: "Agence Pau",
    address: "78 Rue Gambetta, 64000 Pau",
    phone: "05 59 XX XX XX",
    email: "pau@immoconstruction.fr",
    hours: "Lun - Ven : 9h - 18h",
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[40vh] flex items-center justify-center overflow-hidden bg-primary">
          <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center text-primary-foreground">
            <div className="max-w-4xl mx-auto space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold">
                Contactez-nous
              </h1>
              <p className="text-xl">
                Nos équipes sont à votre écoute pour répondre à toutes vos questions
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <Card className="p-8">
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    Envoyez-nous un message
                  </h2>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Prénom
                        </label>
                        <Input placeholder="Votre prénom" className="rounded-full" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Nom
                        </label>
                        <Input placeholder="Votre nom" className="rounded-full" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Email
                      </label>
                      <Input type="email" placeholder="votre@email.fr" className="rounded-full" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Téléphone
                      </label>
                      <Input type="tel" placeholder="06 XX XX XX XX" className="rounded-full" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Sujet
                      </label>
                      <Input placeholder="Objet de votre demande" className="rounded-full" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Message
                      </label>
                      <Textarea 
                        placeholder="Décrivez votre projet..." 
                        className="min-h-[150px] rounded-2xl"
                      />
                    </div>
                    <Button className="w-full rounded-full bg-primary hover:bg-accent" size="lg">
                      Envoyer le message
                    </Button>
                  </form>
                </Card>
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    Nos agences
                  </h2>
                  <div className="space-y-4">
                    {agencies.map((agency, index) => (
                      <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                        <h3 className="text-xl font-bold text-foreground mb-4">
                          {agency.name}
                        </h3>
                        <div className="space-y-3 text-muted-foreground">
                          <div className="flex items-start space-x-3">
                            <MapPin size={20} className="text-primary flex-shrink-0 mt-1" />
                            <span>{agency.address}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Phone size={20} className="text-primary flex-shrink-0" />
                            <span>{agency.phone}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Mail size={20} className="text-primary flex-shrink-0" />
                            <span>{agency.email}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Clock size={20} className="text-primary flex-shrink-0" />
                            <span>{agency.hours}</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
