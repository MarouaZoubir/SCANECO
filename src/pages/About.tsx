import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Target, 
  Brain, 
  Database, 
  Shield, 
  Users,
  Zap 
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Database,
      title: "Collecte de données",
      description: "Agrégation automatique de données publiques, certifications, avis clients et open data environnemental."
    },
    {
      icon: Brain,
      title: "Intelligence artificielle",
      description: "Algorithmes de Machine Learning pour prédire et estimer les scores lorsque les données sont incomplètes."
    },
    {
      icon: Shield,
      title: "Transparence totale",
      description: "Toutes nos sources sont citées. Les entreprises peuvent contester et corriger leurs données à tout moment."
    },
    {
      icon: Users,
      title: "Avis vérifiés",
      description: "Intégration d'avis clients authentifiés pour enrichir l'analyse et refléter l'expérience réelle."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container px-4 py-12">
        {/* Hero section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            À propos d'EcoRank
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Notre mission est de rendre la recherche de fournisseurs durables aussi simple 
            qu'une recherche Google, tout en garantissant transparence et fiabilité.
          </p>
        </div>

        {/* Notre mission */}
        <Card className="mb-12 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <Target className="text-primary" size={28} />
              Notre mission
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground space-y-4">
            <p>
              Face à l'urgence climatique et la complexité croissante des chaînes d'approvisionnement, 
              les entreprises et particuliers cherchent à identifier rapidement des fournisseurs 
              réellement engagés dans la transition écologique.
            </p>
            <p>
              EcoRank répond à ce besoin en combinant :
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Des données publiques fiables (certifications, labels, open data)</li>
              <li>L'analyse de milliers d'avis clients</li>
              <li>Des prédictions IA pour estimer l'empreinte écologique</li>
              <li>Un système de notation simple et transparent (0-100, A-D)</li>
            </ul>
          </CardContent>
        </Card>

        {/* Comment ça marche */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
            Comment fonctionne EcoRank ?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-card hover:shadow-elevated transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Méthodologie de scoring */}
        <Card className="mb-12 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <Zap className="text-primary" size={28} />
              Méthodologie de scoring
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground space-y-4">
            <p>Le score EcoRank (0-100) est calculé selon plusieurs critères pondérés :</p>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary">
                  30%
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Certifications officielles</h4>
                  <p className="text-sm">ISO 14001, B Corp, labels bio, etc.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary">
                  25%
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Empreinte carbone estimée</h4>
                  <p className="text-sm">Basée sur le secteur, la taille et les données déclarées</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary">
                  25%
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Pratiques durables</h4>
                  <p className="text-sm">Recyclage, approvisionnement local, éco-conception</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary">
                  20%
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Avis et réputation</h4>
                  <p className="text-sm">Analyse sentiment des retours clients vérifiés</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-muted/30 rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">Échelle de notation :</h4>
              <ul className="space-y-1 text-sm">
                <li><strong className="text-[hsl(var(--score-a))]">A (80-100)</strong> : Excellent – Leader en durabilité</li>
                <li><strong className="text-[hsl(var(--score-b))]">B (60-79)</strong> : Bon – Engagé et transparent</li>
                <li><strong className="text-[hsl(var(--score-c))]">C (40-59)</strong> : Moyen – En progression</li>
                <li><strong className="text-[hsl(var(--score-d))]">D (0-39)</strong> : Faible – Amélioration nécessaire</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Disclaimer légal */}
        <Card className="bg-accent/10 border-accent/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Shield className="text-accent" size={24} />
              Disclaimer et responsabilité
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-foreground space-y-3">
            <p>
              <strong>Nature des données :</strong> Les scores EcoRank sont des estimations 
              automatiques basées sur des sources publiques, des certifications vérifiables et 
              des prédictions d'intelligence artificielle. Ils sont fournis à titre indicatif 
              et ne constituent pas une certification officielle.
            </p>
            <p>
              <strong>Droit de rectification :</strong> Toute entreprise peut demander la 
              vérification, la correction ou la mise à jour de ses données via notre formulaire 
              de contact. Nous nous engageons à traiter ces demandes sous 7 jours ouvrés.
            </p>
            <p>
              <strong>Mise à jour :</strong> Les scores sont recalculés mensuellement en fonction 
              des nouvelles données disponibles.
            </p>
            <p className="pt-3 border-t border-accent/30">
              Pour toute question sur notre méthodologie ou pour signaler une erreur, 
              contactez-nous à : <strong>contact@ecorank.fr</strong>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default About;
