import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  MessageCircle,
  Building,
  User,
  Leaf,
  Shield,
  CheckCircle
} from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique d'envoi du formulaire
    console.log("Formulaire envoyé:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      description: "Contactez-nous par email",
      value: "contact@ecorank.fr",
      action: "Envoyer un email"
    },
    {
      icon: Phone,
      title: "Téléphone",
      description: "Du lundi au vendredi",
      value: "+33 1 23 45 67 89",
      action: "Appeler maintenant"
    },
    {
      icon: MapPin,
      title: "Bureau",
      description: "Notre siège social",
      value: "Paris, France",
      action: "Voir sur la carte"
    },
    {
      icon: Clock,
      title: "Horaires",
      description: "Disponibilité",
      value: "9h-18h (Lun-Ven)",
      action: "Prendre rendez-vous"
    }
  ];

  const faqs = [
    {
      question: "Comment sont calculés les scores EcoRank ?",
      answer: "Nos scores combinent IA, données publiques et vérifications manuelles selon 50+ critères de durabilité."
    },
    {
      question: "Puis-je contester le score de mon entreprise ?",
      answer: "Oui, nous avons une procédure de vérification gratuite. Contactez-nous pour plus d'informations."
    },
    {
      question: "Quelle est la fréquence de mise à jour des données ?",
      answer: "Les données sont mises à jour quotidiennement avec une revue complète mensuelle."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-green-50/20">
      <Navbar />
      
      <main className="container px-4 py-12">
        {/* En-tête */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
            <MessageCircle className="text-primary" size={18} />
            <span className="text-sm font-medium text-primary">
              Contact & Support
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Contactez l'équipe <span className="text-primary">EcoRank</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Nous sommes là pour répondre à vos questions sur nos scores, 
            notre méthodologie ou pour toute demande partenariat.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Colonne de gauche - Informations de contact */}
          <div className="lg:col-span-1 space-y-6">
            {/* Carte de présentation */}
            <Card className="bg-gradient-to-br from-primary/5 to-green-50/50 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-green-600 flex items-center justify-center">
                    <Leaf className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">EcoRank</h3>
                    <p className="text-sm text-muted-foreground">Fournisseurs responsables</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Leader français du scoring écologique des fournisseurs, 
                  nous nous engageons pour une économie plus transparente et durable.
                </p>
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle size={16} />
                  <span>Équipe dédiée à votre service</span>
                </div>
              </CardContent>
            </Card>

            {/* Méthodes de contact */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground text-lg">Nous contacter</h3>
              {contactMethods.map((method, index) => (
                <Card key={index} className="group hover:shadow-md transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <method.icon className="text-primary" size={18} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground text-sm">
                          {method.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mb-1">
                          {method.description}
                        </p>
                        <p className="font-medium text-foreground text-sm">
                          {method.value}
                        </p>
                        <Button 
                          variant="link" 
                          className="p-0 h-auto text-primary text-xs font-normal"
                        >
                          {method.action}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* FAQ Rapide */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground text-lg mb-4">
                  Questions fréquentes
                </h3>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index}>
                      <h4 className="font-medium text-foreground text-sm mb-1">
                        {faq.question}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
                <Button variant="link" className="p-0 h-auto text-primary text-xs mt-4">
                  Voir toutes les FAQ →
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Colonne de droite - Formulaire de contact */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg border-0">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Send className="text-primary" size={20} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      Envoyez-nous un message
                    </h2>
                    <p className="text-muted-foreground">
                      Nous vous répondons sous 24h
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">
                        Nom complet *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Votre nom"
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">
                        Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="votre@email.com"
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-medium text-foreground">
                        Entreprise
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                        <Input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Nom de votre entreprise"
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium text-foreground">
                        Sujet *
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Objet de votre message"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Décrivez votre demande en détail..."
                      rows={6}
                      className="resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <Shield className="text-blue-600 flex-shrink-0" size={20} />
                    <div>
                      <p className="text-sm text-blue-800 font-medium">
                        Vos données sont sécurisées
                      </p>
                      <p className="text-xs text-blue-600">
                        Nous traitons vos informations avec confidentialité et respect.
                      </p>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    <Send className="mr-2" size={18} />
                    Envoyer le message
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    * Champs obligatoires. En soumettant ce formulaire, vous acceptez notre politique de confidentialité.
                  </p>
                </form>
              </CardContent>
            </Card>

            {/* Section supplémentaire */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <Card className="bg-gradient-to-br from-green-50 to-primary/5 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                      <CheckCircle className="text-green-600" size={16} />
                    </div>
                    <h3 className="font-semibold text-foreground">Support dédié</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Notre équipe d'experts est disponible pour vous accompagner dans l'utilisation de nos données.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-primary/5 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Clock className="text-blue-600" size={16} />
                    </div>
                    <h3 className="font-semibold text-foreground">Réponse rapide</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Nous nous engageons à vous répondre dans les 24 heures ouvrables.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16 py-8 bg-background">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-green-600 flex items-center justify-center">
                <Leaf className="text-white" size={16} />
              </div>
              <div>
                <div className="font-bold text-foreground">EcoRank</div>
                <div className="text-sm text-muted-foreground">Contact & Support</div>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground">
                © 2025 EcoRank. Tous droits réservés.
              </p>
              <p className="text-xs text-muted-foreground">
                contact@ecorank.fr • +33 1 23 45 67 89
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;