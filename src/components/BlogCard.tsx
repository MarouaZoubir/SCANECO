import { Calendar, User, ArrowRight, Clock, Eye, BookOpen, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

// Fonction utilitaire exportée pour être réutilisable
const getCategoryColor = (category: string) => {
  const colors = {
    'Méthodologie': 'bg-blue-100 text-blue-700 border-blue-200',
    'Actualités': 'bg-green-100 text-green-700 border-green-200',
    'Études de cas': 'bg-purple-100 text-purple-700 border-purple-200',
    'Conseils pratiques': 'bg-amber-100 text-amber-700 border-amber-200',
    'Innovation durable': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Interviews': 'bg-rose-100 text-rose-700 border-rose-200',
    'default': 'bg-gray-100 text-gray-700 border-gray-200'
  };
  
  return colors[category as keyof typeof colors] || colors.default;
};

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image?: string;
  views?: number;
  featured?: boolean;
  trending?: boolean;
  className?: string;
}

export const BlogCard = ({ 
  id,
  title, 
  excerpt, 
  author, 
  date, 
  readTime, 
  category, 
  image,
  views = 0,
  featured = false,
  trending = false,
  className 
}: BlogCardProps) => {
  const formatViews = (views: number) => {
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}k`;
    }
    return views.toString();
  };

  return (
    <Card className={cn(
      "group cursor-pointer border-2 border-border/50 hover:border-primary/30 transition-all duration-500 overflow-hidden bg-background hover:shadow-xl hover:scale-[1.02]",
      featured && "md:col-span-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-green-50/20",
      trending && "ring-2 ring-amber-400/20 border-amber-200/50",
      className
    )}>
      <CardContent className="p-0">
        <Link to={`/blog/${id}`} className="block h-full">
          <div className="flex flex-col h-full">
            {/* Image en en-tête (optionnelle) */}
            {image && (
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={image} 
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                
                {/* Badges superposés */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className={cn(
                    "text-xs font-medium border-0",
                    getCategoryColor(category)
                  )}>
                    {category}
                  </Badge>
                  {trending && (
                    <Badge className="bg-amber-500 text-white border-0 text-xs font-medium">
                      <Sparkles size={10} className="mr-1" />
                      Tendance
                    </Badge>
                  )}
                  {featured && (
                    <Badge className="bg-primary text-white border-0 text-xs font-medium">
                      <BookOpen size={10} className="mr-1" />
                      À la une
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {/* Contenu de la carte */}
            <div className={cn("flex-1 p-6", !image && "pt-6")}>
              {/* Métadonnées */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    <span className="text-xs">{date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} />
                    <span className="text-xs">{readTime}</span>
                  </div>
                  {views > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Eye size={14} />
                      <span className="text-xs">{formatViews(views)}</span>
                    </div>
                  )}
                </div>
                
                {/* Badge de catégorie (si pas d'image) */}
                {!image && (
                  <Badge className={cn(
                    "text-xs font-medium",
                    getCategoryColor(category)
                  )}>
                    {category}
                  </Badge>
                )}
              </div>

              {/* Titre et extrait */}
              <div className="mb-4">
                <h3 className={cn(
                  "font-bold mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2 leading-tight",
                  featured ? "text-2xl" : "text-xl",
                  trending && "text-foreground"
                )}>
                  {title}
                </h3>
                <p className={cn(
                  "text-muted-foreground line-clamp-3 leading-relaxed",
                  featured ? "text-base" : "text-sm"
                )}>
                  {excerpt}
                </p>
              </div>

              {/* Auteur et CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/10 to-green-100 flex items-center justify-center">
                    <User size={14} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{author}</p>
                    <p className="text-xs text-muted-foreground">Expert EcoRank</p>
                  </div>
                </div>
                
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="text-primary hover:text-primary/80 hover:bg-primary/10 group/btn"
                >
                  <span className="text-sm font-medium">Lire</span>
                  <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>

            {/* Effet de hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
          </div>
        </Link>
      </CardContent>
    </Card>
  );
};

// Composant variant pour les cartes horizontales (pour les articles featured)
export const BlogCardHorizontal = ({ 
  id,
  title, 
  excerpt, 
  author, 
  date, 
  readTime, 
  category, 
  image,
  views = 0,
  trending = false,
  className 
}: BlogCardProps) => {
  return (
    <Card className={cn(
      "group cursor-pointer border-2 border-border/50 hover:border-primary/30 transition-all duration-500 overflow-hidden bg-background hover:shadow-xl",
      "flex flex-col md:flex-row h-full",
      className
    )}>
      <CardContent className="p-0 flex-1 flex flex-col md:flex-row">
        <Link to={`/blog/${id}`} className="flex-1 flex flex-col md:flex-row">
          {/* Image côté */}
          {image && (
            <div className="md:w-48 lg:w-56 relative overflow-hidden">
              <img 
                src={image} 
                alt={title}
                className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/20 to-transparent md:bg-gradient-to-l" />
            </div>
          )}

          {/* Contenu */}
          <div className="flex-1 p-6">
            <div className="flex items-center gap-3 mb-3">
              <Badge className={cn(
                "text-xs font-medium",
                getCategoryColor(category)
              )}>
                {category}
              </Badge>
              {trending && (
                <Badge className="bg-amber-500 text-white border-0 text-xs font-medium">
                  <Sparkles size={10} className="mr-1" />
                  Tendance
                </Badge>
              )}
            </div>

            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
              {title}
            </h3>

            <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
              {excerpt}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <User size={12} />
                  <span>{author}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={12} />
                  <span>{date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={12} />
                  <span>{readTime}</span>
                </div>
              </div>

              <Button 
                variant="ghost" 
                size="sm"
                className="text-primary hover:text-primary/80 hover:bg-primary/10 group/btn"
              >
                <span className="text-sm">Lire</span>
                <ArrowRight size={14} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </Link>
      </CardContent>
    </Card>
  );
};

// Composant minimal pour les listes compactes
export const BlogCardMinimal = ({ 
  id,
  title, 
  author, 
  date, 
  readTime, 
  category,
  className 
}: BlogCardProps) => {
  return (
    <Card className={cn(
      "group cursor-pointer border border-border/30 hover:border-primary/20 transition-all duration-300 bg-background hover:shadow-md",
      className
    )}>
      <CardContent className="p-4">
        <Link to={`/blog/${id}`} className="block">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Badge className={cn(
                  "text-xs font-medium",
                  getCategoryColor(category)
                )}>
                  {category}
                </Badge>
                <span className="text-xs text-muted-foreground">{readTime}</span>
              </div>
              
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                {title}
              </h3>
              
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span>{author}</span>
                <span>•</span>
                <span>{date}</span>
              </div>
            </div>
            
            <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
          </div>
        </Link>
      </CardContent>
    </Card>
  );
};