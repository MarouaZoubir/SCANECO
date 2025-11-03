import { useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { ScoreBadge } from "@/components/ScoreBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Tag, 
  AlertCircle, 
  TrendingUp, 
  Award,
  FileText,
  Mail
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Mock data - sera remplacé par de vraies données API
const mockProvider = {
  id: "1",
  name: "GreenTech Solutions",
  sector: "Technologies vertes",
  location: "Paris, France",
  score: 87,
  description: "Leader français des solutions d'énergie renouvelable pour entreprises. Spécialisé dans l'installation de panneaux solaires et systèmes de stockage d'énergie.",
  labels: ["ISO 14001", "B Corp", "Zéro carbone 2025"],
  metrics: {
    carbonFootprint: "Faible",
    recyclability: "95%",
    localSourcing: "78%",
    socialImpact: "Élevé"
  },
  sources: [
    "Open Data Environnement France",
    "Avis clients vérifiés (423 avis)",
    "Certifications officielles",
    "Analyse IA prédictive"
  ]
};

const Provider = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container px-4 py-8">
        {/* En-tête du fournisseur */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-foreground mb-3">
                {mockProvider.name}
              </h1>
              <p className="text-lg text-muted-foreground mb-4">
                {mockProvider.description}
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Tag size={18} className="text-primary" />
                  <span>{mockProvider.sector}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin size={18} className="text-primary" />
                  <span>{mockProvider.location}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <ScoreBadge score={mockProvider.score} size="lg" />
              <Button className="w-full gap-2" variant="outline">
                <Mail size={18} />
                Contacter
              </Button>
            </div>
          </div>

          {/* Labels et certifications */}
          <div className="flex flex-wrap gap-2">
            {mockProvider.labels.map((label) => (
              <Badge key={label} variant="secondary" className="gap-1">
                <Award size={14} />
                {label}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Métriques de performance */}
          <Card className="lg:col-span-2 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="text-primary" size={24} />
                Métriques de performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                {Object.entries(mockProvider.metrics).map(([key, value]) => (
                  <div key={key} className="p-4 bg-muted/30 rounded-lg">
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">
                      {key === "carbonFootprint" && "Empreinte carbone"}
                      {key === "recyclability" && "Recyclabilité"}
                      {key === "localSourcing" && "Approvisionnement local"}
                      {key === "socialImpact" && "Impact social"}
                    </h4>
                    <p className="text-2xl font-bold text-foreground">{value}</p>
                  </div>
                ))}
              </div>

              {/* Graphique placeholder */}
              <div className="mt-6 p-8 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-primary/10">
                <p className="text-center text-muted-foreground">
                  Graphique d'évolution du score (à implémenter)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Explication du score */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="text-primary" size={24} />
                Pourquoi ce score ?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold mb-2">Sources de données :</h4>
                <ul className="space-y-2">
                  {mockProvider.sources.map((source, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      {source}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-border">
                <Button variant="outline" className="w-full gap-2">
                  <FileText size={18} />
                  Contester ou corriger
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Disclaimer */}
        <Card className="mt-8 bg-accent/10 border-accent/30">
          <CardContent className="p-6">
            <p className="text-sm text-foreground">
              <strong className="flex items-center gap-2 mb-2">
                <AlertCircle size={18} className="text-accent" />
                Information importante
              </strong>
              EcoRank fournit des estimations automatiques à titre indicatif, basées sur des 
              données publiques et des avis vérifiés. Les entreprises peuvent demander une 
              vérification à tout moment. Les scores sont mis à jour mensuellement.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Provider;
