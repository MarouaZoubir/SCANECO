import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Leaf, TrendingUp, TrendingDown, Sparkles, Award, Shield } from "lucide-react";

interface ScoreBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg" | "xl";
  showLabel?: boolean;
  animated?: boolean;
  variant?: "default" | "modern" | "minimal" | "eco" | "premium";
  showTrend?: boolean;
  trend?: "up" | "down" | "stable";
  className?: string;
  onClick?: () => void;
}

export const ScoreBadge = ({ 
  score, 
  size = "md", 
  showLabel = true, 
  animated = true,
  variant = "default",
  showTrend = false,
  trend = "stable",
  className,
  onClick
}: ScoreBadgeProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [displayedScore, setDisplayedScore] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    if (animated) {
      // Animation du compteur de score
      const duration = 1500;
      const steps = 60;
      const increment = score / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= score) {
          setDisplayedScore(score);
          clearInterval(timer);
        } else {
          setDisplayedScore(Math.floor(current));
        }
      }, duration / steps);
      
      return () => clearInterval(timer);
    } else {
      setDisplayedScore(score);
    }
  }, [score, animated]);

  const getScoreGrade = (score: number): { 
    grade: string; 
    color: string; 
    label: string;
    gradient: string;
    icon: JSX.Element;
    description: string;
  } => {
    if (score >= 90) return { 
      grade: "A+", 
      color: "hsl(142, 76%, 45%)", 
      label: "Exceptionnel",
      gradient: "from-emerald-400 to-green-500",
      icon: <Sparkles className="w-3 h-3" />,
      description: "Leader écologique"
    };
    if (score >= 80) return { 
      grade: "A", 
      color: "hsl(142, 70%, 50%)", 
      label: "Excellent",
      gradient: "from-green-400 to-emerald-500",
      icon: <Award className="w-3 h-3" />,
      description: "Performance durable"
    };
    if (score >= 70) return { 
      grade: "B+", 
      color: "hsl(84, 75%, 50%)", 
      label: "Très bon",
      gradient: "from-lime-400 to-green-400",
      icon: <TrendingUp className="w-3 h-3" />,
      description: "Engagement fort"
    };
    if (score >= 60) return { 
      grade: "B", 
      color: "hsl(84, 70%, 55%)", 
      label: "Bon",
      gradient: "from-lime-300 to-green-400",
      icon: <Leaf className="w-3 h-3" />,
      description: "Pratiques vertueuses"
    };
    if (score >= 50) return { 
      grade: "C+", 
      color: "hsl(45, 90%, 55%)", 
      label: "Satisfaisant",
      gradient: "from-amber-300 to-yellow-400",
      icon: <Shield className="w-3 h-3" />,
      description: "En progression"
    };
    if (score >= 40) return { 
      grade: "C", 
      color: "hsl(45, 85%, 60%)", 
      label: "Moyen",
      gradient: "from-amber-400 to-orange-400",
      icon: <TrendingUp className="w-3 h-3" />,
      description: "Améliorations nécessaires"
    };
    if (score >= 30) return { 
      grade: "D", 
      color: "hsl(25, 85%, 60%)", 
      label: "Faible",
      gradient: "from-orange-400 to-red-400",
      icon: <TrendingDown className="w-3 h-3" />,
      description: "Attention requise"
    };
    return { 
      grade: "E", 
      color: "hsl(0, 75%, 55%)", 
      label: "Critique",
      gradient: "from-red-400 to-rose-500",
      icon: <TrendingDown className="w-3 h-3" />,
      description: "Action immédiate"
    };
  };

  const { grade, color, label, gradient, icon, description } = getScoreGrade(score);

  const sizeClasses = {
    sm: "w-12 h-12 text-sm",
    md: "w-16 h-16 text-lg",
    lg: "w-20 h-20 text-xl",
    xl: "w-24 h-24 text-2xl",
  };

  const trendIcons = {
    up: <TrendingUp className="w-3 h-3 text-green-500" />,
    down: <TrendingDown className="w-3 h-3 text-red-500" />,
    stable: <div className="w-3 h-3 bg-gray-400 rounded-full" />,
  };

  // Variant: Default - Badge circulaire classique
  const renderDefault = () => (
    <div className={cn(
      "flex items-center gap-3 transition-all duration-500",
      isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95",
      className
    )}>
      <div
        className={cn(
          "rounded-full flex items-center justify-center font-bold text-white shadow-lg relative overflow-hidden group cursor-pointer",
          sizeClasses[size],
          animated && "hover:scale-105 hover:shadow-xl transition-transform duration-300"
        )}
        style={{ backgroundColor: color }}
        onClick={onClick}
      >
        {/* Effet de brillance */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-50" />
        
        {/* Animation de pulse pour les scores élevés */}
        {score >= 80 && animated && (
          <div className="absolute inset-0 rounded-full animate-pulse bg-white/30" />
        )}
        
        <span className="relative z-10 drop-shadow-sm">{grade}</span>
        
        {/* Tooltip au hover */}
        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
          Score: {score}/100
        </div>
      </div>
      
      {showLabel && (
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-foreground bg-gradient-to-r from-foreground to-gray-600 bg-clip-text text-transparent">
              {displayedScore}/100
            </span>
            {showTrend && trendIcons[trend]}
          </div>
          <span className="text-sm text-muted-foreground flex items-center gap-1">
            {icon}
            {label}
          </span>
        </div>
      )}
    </div>
  );

  // Variant: Modern - Design avec gradient et pourcentage
  const renderModern = () => (
    <div className={cn(
      "group relative transition-all duration-500 cursor-pointer",
      isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95",
      className
    )}
      onClick={onClick}
    >
      <div className={cn(
        "rounded-2xl bg-gradient-to-br p-0.5 shadow-lg",
        `bg-gradient-to-br ${gradient}`
      )}>
        <div className="bg-background rounded-[calc(1rem-2px)] p-4 flex flex-col items-center justify-center">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn(
              "font-bold bg-gradient-to-r bg-clip-text text-transparent",
              `bg-gradient-to-r ${gradient}`
            )}>
              {grade}
            </span>
            {icon}
          </div>
          
          {/* Cercle de progression */}
          <div className="relative w-12 h-12 mb-2">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Cercle de fond */}
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-gray-200"
              />
              {/* Cercle de progression */}
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={251.2}
                strokeDashoffset={251.2 - (251.2 * score) / 100}
                className={gradient.replace('from-', 'text-').split(' ')[0]}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold">{displayedScore}</span>
            </div>
          </div>
          
          <span className="text-xs text-muted-foreground text-center">{label}</span>
        </div>
      </div>
    </div>
  );

  // Variant: Minimal - Design épuré
  const renderMinimal = () => (
    <div className={cn(
      "flex items-center gap-2 transition-all duration-500",
      isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95",
      className
    )}>
      <div
        className={cn(
          "rounded-lg px-3 py-1 font-semibold text-white flex items-center gap-2 shadow-sm",
          animated && "hover:shadow-md transition-all duration-300"
        )}
        style={{ backgroundColor: color }}
        onClick={onClick}
      >
        {icon}
        <span>{grade}</span>
        <span className="text-xs opacity-90">{displayedScore}</span>
      </div>
      
      {showLabel && (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">{label}</span>
          <span className="text-xs text-muted-foreground">{description}</span>
        </div>
      )}
    </div>
  );

  // Variant: Eco - Design nature inspiré écologie
  const renderEco = () => (
    <div className={cn(
      "group relative transition-all duration-500",
      isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95",
      className
    )}
      onClick={onClick}
    >
      <div className="relative">
        {/* Feuille de fond */}
        <div className={cn(
          "rounded-full flex items-center justify-center font-bold text-white shadow-lg transform rotate-45 overflow-hidden",
          sizeClasses[size]
        )}
          style={{ backgroundColor: color }}
        >
          {/* Pattern de feuille */}
          <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-white to-transparent" />
          <div className="absolute w-1/2 h-1/2 bg-white/10 rounded-full -top-2 -left-2" />
          <div className="absolute w-1/3 h-1/3 bg-white/10 rounded-full -bottom-1 -right-1" />
          
          <span className="transform -rotate-45 relative z-10">{grade}</span>
        </div>
        
        {/* Anneau de score */}
        <div className="absolute -inset-2 border-2 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"
          style={{ borderColor: color }}
        />
      </div>
      
      {showLabel && (
        <div className="mt-2 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <span className="text-lg font-bold text-foreground">{displayedScore}</span>
            <span className="text-xs text-muted-foreground">/100</span>
          </div>
          <span className="text-xs text-muted-foreground block">{label}</span>
          <span className="text-xs text-green-600 font-medium">{description}</span>
        </div>
      )}
    </div>
  );

  // Variant: Premium - Design luxueux avec effets
  const renderPremium = () => (
    <div className={cn(
      "group relative transition-all duration-700",
      isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90",
      className
    )}
      onClick={onClick}
    >
      <div className="relative">
        {/* Effet de glow */}
        <div className={cn(
          "absolute inset-0 rounded-full blur-md opacity-50 group-hover:opacity-70 transition-opacity duration-500",
          `bg-gradient-to-r ${gradient}`
        )} />
        
        {/* Badge principal */}
        <div className={cn(
          "rounded-full flex flex-col items-center justify-center font-bold text-white shadow-2xl relative overflow-hidden border-2 border-white/20",
          sizeClasses[size]
        )}
          style={{ backgroundColor: color }}
        >
          {/* Texture métallique */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-white/5" />
          
          {/* Bordure intérieure */}
          <div className="absolute inset-2 rounded-full border border-white/30" />
          
          <span className="relative z-10 drop-shadow-lg text-white">{grade}</span>
          <span className="text-xs opacity-90 mt-1 relative z-10">{displayedScore}</span>
        </div>
        
        {/* Étoiles pour les scores A+ */}
        {score >= 90 && (
          <>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full" />
          </>
        )}
      </div>
      
      {showLabel && (
        <div className="mt-3 text-center space-y-1">
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg font-bold bg-gradient-to-r from-foreground to-gray-700 bg-clip-text text-transparent">
              {displayedScore}/100
            </span>
            {showTrend && trendIcons[trend]}
          </div>
          <span className="text-sm font-medium text-foreground block">{label}</span>
          <span className="text-xs text-muted-foreground block">{description}</span>
        </div>
      )}
    </div>
  );

  // Rendu selon le variant
  const variants = {
    default: renderDefault,
    modern: renderModern,
    minimal: renderMinimal,
    eco: renderEco,
    premium: renderPremium,
  };

  return variants[variant]();
};