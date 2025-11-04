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
  Mail,
  Phone,
  Globe,
  Package,
  CheckCircle,
  XCircle,
  Euro,
  Calendar,
  Truck,
  ShoppingCart
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { getSupplierById, transformSupplierForDetail } from "@/services/suppliersService";

/* -------------------------------
  ALGORITHME DE SCORING (implémenté)
  - Pilier ENV (40%)
  - Pilier SOCIAL (30%)
  - Pilier GOUV (20%)
  - Pilier CERTIFS (10%)
  Scoring adaptatif: profils 'hardware' | 'cloud' | 'reconditioned' | 'components'
---------------------------------*/

// Benchmarks sectoriels simples (exemples pour prototype)
const BENCHMARKS = {
  components: { co2_per_unit: 50 }, // kg CO2 / unit (example)
  hardware: { co2_per_unit: 100 },
  cloud: { co2_per_kwh: 0.0002 }, // placeholder (use real numbers later)
  reconditioned: { co2_per_unit: 20 },
  default: { co2_per_unit: 50 },
};

// map certifications -> points (pour Score_Certifications)
const CERT_POINTS = {
  "ISO 14001": 20,
  "ISO 26000": 15,
  "B Corp": 25,
  "GOTS": 20,
  "FSC": 15,
  "Fair Trade": 15,
  "EPEAT": 15,
  "RoHS": 10,
  "ISO 50001": 10,
  "EPEAT Gold": 18,
};

// profiles adaptatifs: ajustent les poids des piliers (env, social, gov, cert)
const PROFILE_WEIGHTS = {
  hardware: { env: 0.45, social: 0.25, gov: 0.20, cert: 0.10 },
  components: { env: 0.50, social: 0.20, gov: 0.20, cert: 0.10 },
  cloud: { env: 0.35, social: 0.30, gov: 0.25, cert: 0.10 },
  reconditioned: { env: 0.40, social: 0.25, gov: 0.25, cert: 0.10 },
  default: { env: 0.40, social: 0.30, gov: 0.20, cert: 0.10 },
};

// Helpers parsing
const parsePercent = (v) => {
  if (typeof v === "number") return v;
  if (!v) return 0;
  const m = String(v).match(/(\d+(\.\d+)?)/);
  return m ? parseFloat(m[0]) : 0;
};

const safeNumber = (v, fallback = 0) => {
  if (typeof v === "number" && !isNaN(v)) return v;
  const n = parseFloat(v);
  return isNaN(n) ? fallback : n;
};

// Calcul CO2 score (normalisé 0-100) : plus le fournisseur est en-dessous du benchmark, meilleur le score
const computeCO2Score = (provider, profileKey = "default") => {
  // provider.metrics.co2 peut être: "12 kg CO2/unit" ou un nombre (kg)
  // on essaie d'extraire un nombre
  let co2Value = 0;
  if (provider.metrics && provider.metrics.co2) {
    const m = String(provider.metrics.co2).match(/(\d+(\.\d+)?)/);
    if (m) co2Value = parseFloat(m[0]);
  }
  const benchmark = (BENCHMARKS[profileKey] && BENCHMARKS[profileKey].co2_per_unit) || BENCHMARKS.default.co2_per_unit;
  if (benchmark <= 0) return 50;
  // score = 100 * (1 - (co2 / benchmark)), clamp 0..100
  const raw = 100 * (1 - co2Value / benchmark);
  return Math.max(0, Math.min(100, Math.round(raw)));
};

// Score Environnemental (compose CO2, energie renouvelable, recyclage, eau, biodiversité)
const computeEnvironmentalScore = (provider, profileKey = "default") => {
  // sous-pondérations : CO2 35%, Eau 20%, Déchets/Recyclage 20%, Énergie renouvelable 15%, Biodiversité 10%
  const w = { co2: 0.35, water: 0.20, waste: 0.20, renewable: 0.15, biodiversity: 0.10 };

  const co2Score = computeCO2Score(provider, profileKey);

  const renewablePct = parsePercent(provider.metrics?.energieRenouvelable) || parsePercent(provider.metrics?.renewable_pct);
  const renewableScore = Math.max(0, Math.min(100, renewablePct)); // suppose valeur 0-100

  const recyclagePct = parsePercent(provider.metrics?.recyclage) || parsePercent(provider.metrics?.recyclabilite_pct);
  const wasteScore = Math.max(0, Math.min(100, recyclagePct));

  // water metric optional
  const waterMetric = parsePercent(provider.metrics?.eau_m3_par_unite) || 0;
  // For water we invert vs a simple benchmark: smaller is better.
  // Use a naive normalization: if missing -> 50
  let waterScore = 50;
  if (waterMetric > 0) {
    const waterBenchmark = 100; // placeholder; to refine per sector
    waterScore = Math.max(0, Math.min(100, Math.round(100 * (1 - waterMetric / waterBenchmark))));
  }

  // biodiversity: manual flag or percent
  const biod = parsePercent(provider.metrics?.biodiversite_score) || (provider.metrics?.biodiversite ? 75 : 50);

  const env = Math.round(
    co2Score * w.co2 +
      waterScore * w.water +
      wasteScore * w.waste +
      renewableScore * w.renewable +
      biod * w.biodiversity
  );

  return Math.max(0, Math.min(100, env));
};

// Score Social (Conditions travail, Droits humains, Formation, Santé/Sécurité, Impact communautaire)
const computeSocialScore = (provider) => {
  const weights = { conditions: 0.30, rights: 0.25, training: 0.20, health: 0.15, community: 0.10 };

  // Attempt to compute numeric proxies:
  // - conditions: ratio salaire moyen / salaire_min_local (if given as ratio or percent)
  const salaryRatio = provider.metrics?.salaire_moyen_vs_sm || provider.metrics?.salary_ratio || 1;
  const conditionsScore = Math.max(0, Math.min(100, Math.round((safeNumber(salaryRatio, 1) / 2) * 100))); // normalise approx

  // rights: flags (no child labour, non discrimination)
  const rightsFlags = (provider.policies?.no_child_labour ? 1 : 0) + (provider.policies?.non_discrimination ? 1 : 0);
  const rightsScore = Math.round((rightsFlags / 2) * 100);

  // training: hours per employee
  const trainingHours = safeNumber(provider.metrics?.heures_formation_par_employe, 0);
  const trainingScore = Math.max(0, Math.min(100, Math.round((trainingHours / 40) * 100))); // 40h comme très bon

  // health: accident rate -> lower is better
  let accidentRate = safeNumber(provider.metrics?.taux_accidents_pct, 0);
  let healthScore = 50;
  if (accidentRate >= 0) {
    healthScore = Math.max(0, Math.min(100, Math.round(100 * (1 - accidentRate / 10)))); // 10% -> 0
  }

  // community: presence programmes locaux
  const community = provider.engagement?.impact_communautaire ? 80 : 50;

  const social = Math.round(
    conditionsScore * weights.conditions +
      rightsScore * weights.rights +
      trainingScore * weights.training +
      healthScore * weights.health +
      community * weights.community
  );

  return Math.max(0, Math.min(100, social));
};

// Score Gouvernance (Transparence, Éthique, Direction, Gestion des risques)
const computeGovernanceScore = (provider) => {
  const weights = { transparency: 0.35, ethics: 0.30, board: 0.20, risk: 0.15 };

  // transparency: existence of RSE report, audited, CDP, published data
  const tFlags =
    (provider.documents?.rse_report ? 1 : 0) +
    (provider.documents?.audit_externe ? 1 : 0) +
    (provider.documents?.cdp_report ? 1 : 0) +
    (provider.documents?.csrd_compliant ? 1 : 0);
  const transparencyScore = Math.round((tFlags / 4) * 100);

  const ethicsScore = provider.policies?.anti_corruption ? 85 : 50;
  const boardScore = provider.info?.diversite_conseil ? 70 : 50;
  const riskScore = provider.policies?.gestion_risques ? 75 : 45;

  const gov = Math.round(
    transparencyScore * weights.transparency +
      ethicsScore * weights.ethics +
      boardScore * weights.board +
      riskScore * weights.risk
  );

  return Math.max(0, Math.min(100, gov));
};

// Score Certifications (sum points normalized)
const computeCertificationsScore = (provider) => {
  const certs = provider.labels || provider.certifications || [];
  let points = 0;
  certs.forEach((c) => {
    if (CERT_POINTS[c]) points += CERT_POINTS[c];
    else {
      // small credit for unknown certs
      points += 5;
    }
  });
  const normalized = Math.max(0, Math.min(100, Math.round((points / 100) * 100)));
  return normalized;
};

// Score Global combine les piliers puis applique profil adaptatif s'il est fourni
const computeGlobalScore = (provider, profileKey = "default") => {
  // compute each pillar
  const env = computeEnvironmentalScore(provider, profileKey);
  const social = computeSocialScore(provider);
  const gov = computeGovernanceScore(provider);
  const cert = computeCertificationsScore(provider);

  const weights = PROFILE_WEIGHTS[profileKey] || PROFILE_WEIGHTS.default;

  const global = Math.round(env * weights.env + social * weights.social + gov * weights.gov + cert * weights.cert);
  return {
    score_global: Math.max(0, Math.min(100, global)),
    breakdown: { environnemental: env, social, gouvernance: gov, certifications: cert, weights },
  };
};

// Product scoring (utilise métriques produit + adaptatif selon categorie produit)
const computeProductScore = (product, profileKey = "components") => {
  // product.score_durabilite example structure expected:
  // { empreinte_carbone: "12 kg", recyclabilite_pct: 85, ... }
  const co2ValMatch = String(product.score_durabilite?.empreinte_carbone || "").match(/(\d+(\.\d+)?)/);
  const co2Val = co2ValMatch ? parseFloat(co2ValMatch[0]) : null;

  const recyclPct = parsePercent(product.score_durabilite?.recyclabilite_pct) || parsePercent(product.recyclabilite_pct) || 0;

  // Simple product-level scoring:
  // poids: empreinte 60% (plus bas = meilleur), recycl 30%, duree vie 10%
  const weights = { empreinte: 0.6, recycl: 0.3, duree: 0.1 };
  // empirical baseline: compare to benchmark for product profile
  const benchmark = (BENCHMARKS[profileKey] && BENCHMARKS[profileKey].co2_per_unit) || BENCHMARKS.default.co2_per_unit;
  let empreinteScore = 50;
  if (co2Val !== null && benchmark > 0) {
    empreinteScore = Math.max(0, Math.min(100, Math.round(100 * (1 - co2Val / benchmark))));
  } else if (co2Val === null) {
    empreinteScore = 50; // unknown
  }

  const duree = safeNumber(product.caracteristiques_durables?.duree_vie_estimee_ans, 0);
  const dureeScore = Math.max(0, Math.min(100, Math.round((duree / 5) * 100))); // 5 ans = bon

  const productScore = Math.round(empreinteScore * weights.empreinte + recyclPct * weights.recycl + dureeScore * weights.duree);
  return Math.max(0, Math.min(100, productScore));
};

/* -------------------------------
  Composant React (Provider)
---------------------------------*/
const Provider = () => {
  const { id } = useParams();
  
  // Charger les données du fournisseur
  const supplierData = getSupplierById(id);
  
  if (!supplierData) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container px-4 py-8">
          <div className="text-center py-12">
            <AlertCircle className="mx-auto mb-4 text-muted-foreground" size={48} />
            <h2 className="text-2xl font-bold mb-2">Fournisseur non trouvé</h2>
            <p className="text-muted-foreground">Ce fournisseur n'existe pas dans notre base de données.</p>
          </div>
        </main>
      </div>
    );
  }

  // Normalise + transforme les données pour l'affichage
  const provider = transformSupplierForDetail(supplierData);

  // Déterminer profil adaptatif simple depuis provider.category ou provider.sector
  const determineProfile = (prov) => {
    const s = String(prov.sector || "").toLowerCase();
    if (s.includes("cloud") || s.includes("serveur") || s.includes("hébergeur")) return "cloud";
    if (s.includes("recondition") || s.includes("reconditionné")) return "reconditioned";
    if (s.includes("composant") || s.includes("pcb") || s.includes("circuit") || s.includes("microcontrôleur")) return "components";
    if (s.includes("matériel") || s.includes("hardware")) return "hardware";
    return "default";
  };

  const profileKey = determineProfile(provider);

  // Calcul scores dynamiques
  const computed = computeGlobalScore(provider, profileKey);

  // Calcul automatique des scores produits (si existants)
  const productsWithScores = (provider.products || []).map((p) => {
    // determine product profile (use provider profile or product.categorie)
    let productProfile = profileKey;
    const cat = String(p.categorie || "").toLowerCase();
    if (cat.includes("cloud")) productProfile = "cloud";
    else if (cat.includes("recondition")) productProfile = "reconditioned";
    else if (cat.includes("composant") || cat.includes("pcb")) productProfile = "components";
    return {
      ...p,
      score_durabilite: {
        score_global: computeProductScore(p, productProfile),
        empreinte_carbone: p.score_durabilite?.empreinte_carbone || "N/A",
        recyclabilite_pct: p.score_durabilite?.recyclabilite_pct || 0,
        // keep existing fields if present
        ...p.score_durabilite,
      },
    };
  });

  // Fonction pour obtenir la couleur du score
  const getScoreColor = (score) => {
    if (score >= 85) return "text-green-600";
    if (score >= 70) return "text-blue-600";
    if (score >= 50) return "text-yellow-600";
    return "text-orange-600";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container px-4 py-8">
        {/* En-tête du fournisseur */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-foreground mb-3">
                {provider.name}
              </h1>
              <p className="text-lg text-muted-foreground mb-4">
                {provider.description}
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm mb-4">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Tag size={18} className="text-primary" />
                  <span>{provider.sector}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin size={18} className="text-primary" />
                  <span>{provider.location}</span>
                </div>
              </div>

              {/* Infos entreprise */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar size={16} />
                  <span>Créée en {provider.info?.annee_creation || "–"}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Package size={16} />
                  <span>{provider.info?.nombre_employes || "–"} employés</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Euro size={16} />
                  <span>CA: {provider.info?.chiffre_affaires_estime || "–"}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              {/* affiche le score calculé dynamiquement */}
              <ScoreBadge score={computed.score_global} size="lg" />
              <div className="flex gap-2 w-full">
                <Button className="flex-1 gap-2" variant="default">
                  <Mail size={18} />
                  Contacter
                </Button>
              </div>
              <div className="flex gap-2 text-sm">
                {provider.contact?.telephone && (
                  <Button variant="outline" size="sm" className="gap-1">
                    <Phone size={14} />
                    {provider.contact.telephone}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Labels et certifications */}
          <div className="flex flex-wrap gap-2">
            {provider.labels?.map((label) => (
              <Badge key={label} variant="secondary" className="gap-1">
                <Award size={14} />
                {label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Tabs pour Métriques et Produits */}
        <Tabs defaultValue="metrics" className="mb-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="metrics">Métriques</TabsTrigger>
            <TabsTrigger value="products">
              Produits ({productsWithScores.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="metrics" className="mt-6">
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
                    {Object.entries(provider.metrics || {}).map(([key, value]) => (
                      <div key={key} className="p-4 bg-muted/30 rounded-lg">
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">
                          {key === "carbonFootprint" && "Empreinte carbone"}
                          {key === "recyclability" && "Recyclabilité"}
                          {key === "localSourcing" && "Approvisionnement local"}
                          {key === "socialImpact" && "Impact social"}
                          {key === "energieRenouvelable" && "Énergie renouvelable"}
                          {key === "co2" && "Empreinte CO₂ (ex.)"}
                        </h4>
                        <p className="text-2xl font-bold text-foreground">{String(value)}</p>
                      </div>
                    ))}
                  </div>

                  {/* Engagements durables */}
                  <div className="mt-6 p-4 bg-muted/20 rounded-lg">
                    <h4 className="font-semibold mb-3">Engagements durables</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm">
                        {provider.engagement?.programme_reprise ? (
                          <CheckCircle size={16} className="text-green-600" />
                        ) : (
                          <XCircle size={16} className="text-gray-400" />
                        )}
                        <span>Programme de reprise</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        {provider.engagement?.recyclage_garantie ? (
                          <CheckCircle size={16} className="text-green-600" />
                        ) : (
                          <XCircle size={16} className="text-gray-400" />
                        )}
                        <span>Recyclage garanti</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        {provider.engagement?.reparation_service ? (
                          <CheckCircle size={16} className="text-green-600" />
                        ) : (
                          <XCircle size={16} className="text-gray-400" />
                        )}
                        <span>Service de réparation</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        {provider.engagement?.formation_clients ? (
                          <CheckCircle size={16} className="text-green-600" />
                        ) : (
                          <XCircle size={16} className="text-gray-400" />
                        )}
                        <span>Formation clients</span>
                      </div>
                    </div>
                  </div>

                  {/* Conditions commerciales */}
                  <div className="mt-4 p-4 bg-muted/20 rounded-lg">
                    <h4 className="font-semibold mb-3">Conditions commerciales</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Truck size={16} className="text-primary" />
                        <span>Livraison France: ✓</span>
                        {provider.conditions?.livraison_europe && <span>| Europe: ✓</span>}
                      </div>
                      <div className="flex items-center gap-2">
                        <Euro size={16} className="text-primary" />
                        <span>Frais de port gratuits dès {provider.conditions?.frais_port_gratuit_des || "—"}€</span>
                      </div>
                    </div>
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
                      {(provider.sources || []).map((source, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {source}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-3">
                      Dernière vérification : {provider.lastVerified ? new Date(provider.lastVerified).toLocaleDateString('fr-FR') : "Non renseignée"}
                    </p>
                    <Button variant="outline" className="w-full gap-2">
                      <FileText size={18} />
                      Contester ou corriger
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="mt-6">
            {/* Liste des produits */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {productsWithScores.map((product, index) => (
                <Card key={index} className="shadow-card hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">
                          {product.nom_produit}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {product.categorie}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${getScoreColor(product.score_durabilite.score_global)}`}>
                          {product.score_durabilite.score_global}
                        </div>
                        <div className="text-xs text-muted-foreground">/100</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {/* Prix et disponibilité */}
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-primary">
                        {product.prix_ht_euros}€
                        <span className="text-xs text-muted-foreground ml-1">HT</span>
                      </div>
                      {product.stock_disponible ? (
                        <Badge variant="default" className="gap-1">
                          <CheckCircle size={12} />
                          En stock
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="gap-1">
                          <XCircle size={12} />
                          Rupture
                        </Badge>
                      )}
                    </div>

                    {/* Métriques du produit */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 bg-muted/30 rounded">
                        <div className="text-muted-foreground mb-1">Empreinte</div>
                        <div className="font-semibold">{product.score_durabilite.empreinte_carbone}</div>
                      </div>
                      <div className="p-2 bg-muted/30 rounded">
                        <div className="text-muted-foreground mb-1">Recyclable</div>
                        <div className="font-semibold">{product.score_durabilite.recyclabilite_pct}%</div>
                      </div>
                    </div>

                    {/* Caractéristiques */}
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Award size={12} />
                        <span>Durée de vie: {product.caracteristiques_durables?.duree_vie_estimee_ans || "—"} ans</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Truck size={12} />
                        <span>Livraison: {product.delai_livraison_jours || "—"}j</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ShoppingCart size={12} />
                        <span>Min: {product.quantite_minimum_commande || "—"} unité(s)</span>
                      </div>
                    </div>

                    {/* Certifications du produit */}
                    <div className="flex flex-wrap gap-1">
                      {(product.certifications_produit || []).slice(0, 2).map((cert, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {cert}
                        </Badge>
                      ))}
                    </div>

                    <Button variant="outline" className="w-full" size="sm">
                      Demander un devis
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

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
