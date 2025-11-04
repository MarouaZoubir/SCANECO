// pages/Blog.tsx
import { Navbar } from "@/components/Navbar";
import { BlogCard } from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  TrendingUp, 
  BookOpen,
  Users,
  BarChart3,
  Leaf,
  Zap,
  Building
} from "lucide-react";
import { useState } from "react";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("Tous");

  const categories = [
    "Tous",
    "Méthodologie",
    "Actualités",
    "Études de cas", 
    "Conseils pratiques",
    "Innovation durable",
    "Interviews"
  ];

  const featuredPosts = [
    {
      id: "1",
      title: "Comment nous calculons les scores EcoRank : Notre méthodologie transparente",
      excerpt: "Découvrez les 50+ critères que nous analysons pour évaluer la durabilité des fournisseurs et comment notre IA transforme les données en scores fiables.",
      author: "Dr. Sophie Martin",
      date: "15 Jan 2025",
      readTime: "8 min",
      category: "Méthodologie",
      featured: true
    }
  ];

  const blogPosts = [
    {
      id: "2",
      title: "Les 5 tendances de l'approvisionnement durable en 2025",
      excerpt: "Analyse des nouvelles pratiques qui révolutionnent les chaînes d'approvisionnement responsables.",
      author: "Marc Dubois",
      date: "12 Jan 2025",
      readTime: "6 min",
      category: "Actualités"
    },
    {
      id: "3",
      title: "Cas client : Comment GreenTech a amélioré son score de 45 à 82",
      excerpt: "Retour d'expérience sur la transformation durable d'une entreprise technologique.",
      author: "Émilie Rousseau",
      date: "10 Jan 2025",
      readTime: "10 min",
      category: "Études de cas"
    },
    {
      id: "4",
      title: "Guide : Choisir ses fournisseurs textiles responsables",
      excerpt: "Checklist complète pour évaluer la durabilité dans l'industrie textile.",
      author: "Thomas Leroy",
      date: "8 Jan 2025",
      readTime: "5 min",
      category: "Conseils pratiques"
    },
    {
      id: "5",
      title: "L'IA au service de l'écologie : Révolution ou greenwashing ?",
      excerpt: "Analyse critique de l'utilisation de l'intelligence artificielle dans l'évaluation environnementale.",
      author: "Dr. Sophie Martin",
      date: "5 Jan 2025",
      readTime: "12 min",
      category: "Innovation durable"
    },
    {
      id: "6",
      title: "Interview : Le directeur RSE de BioFuture nous parle transparence",
      excerpt: "Discussion exclusive sur les défis de la mesure d'impact environnemental.",
      author: "Laura Petit",
      date: "3 Jan 2025",
      readTime: "7 min",
      category: "Interviews"
    }
  ];

  const stats = [
    { icon: BookOpen, label: "Articles publiés", value: "127" },
    { icon: Users, label: "Experts contributeurs", value: "24" },
    { icon: TrendingUp, label: "Lecteurs mensuels", value: "45K+" },
    { icon: BarChart3, label: "Études de cas", value: "63" }
  ];

  // Filtrer les articles par catégorie
  const filteredPosts = activeCategory === "Tous" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const filteredFeaturedPosts = activeCategory === "Tous" 
    ? featuredPosts 
    : featuredPosts.filter(post => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container px-4 py-12">
        {/* En-tête Hero */}
        <section className="max-w-6xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
            <BookOpen className="text-primary" size={18} />
            <span className="text-sm font-medium text-primary">
              Blog Éco-Responsable
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Le <span className="text-primary">Magazine</span> de la Durabilité
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Analyses expertes, études de cas et conseils pratiques pour 
            comprendre et améliorer l'impact environnemental de votre entreprise.
          </p>

          {/* Barre de recherche */}
          <div className="max-w-md mx-auto relative mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              placeholder="Rechercher un article..."
              className="pl-10 pr-4"
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="text-primary" size={20} />
                </div>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Filtres par catégorie */}
        <section className="max-w-6xl mx-auto mb-12">
          <div className="flex items-center gap-4 mb-6">
            <Filter size={20} className="text-muted-foreground" />
            <h2 className="text-lg font-semibold text-foreground">Filtrer par catégorie</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                className="cursor-pointer px-4 py-2 transition-all duration-200"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </section>

        {/* Articles en vedette */}
        {filteredFeaturedPosts.length > 0 && (
          <section className="max-w-6xl mx-auto mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8">Article à la une</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {filteredFeaturedPosts.map((post) => (
                <BlogCard key={post.id} {...post} />
              ))}
            </div>
          </section>
        )}

        {/* Liste des articles */}
        <section className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">
              {activeCategory === "Tous" ? "Derniers articles" : `Articles ${activeCategory}`}
            </h2>
            <span className="text-sm text-muted-foreground">
              {filteredPosts.length} article{filteredPosts.length > 1 ? 's' : ''}
            </span>
          </div>
          
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <BlogCard key={post.id} {...post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <Search className="text-muted-foreground" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Aucun article trouvé
              </h3>
              <p className="text-muted-foreground">
                Aucun article ne correspond à la catégorie "{activeCategory}".
              </p>
            </div>
          )}
        </section>

        {/* Newsletter */}
        <section className="max-w-2xl mx-auto mt-20 p-8 bg-gradient-to-r from-primary/5 to-green-50/20 rounded-2xl border border-primary/20 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-3">
            Restez informé
          </h3>
          <p className="text-muted-foreground mb-6">
            Recevez nos derniers articles et études sur la durabilité des entreprises.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <Input placeholder="Votre email" className="flex-1" />
            <Button className="bg-primary hover:bg-primary/90">
              S'abonner
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Blog;