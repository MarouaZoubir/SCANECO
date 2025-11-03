import { cn } from "@/lib/utils";

interface ScoreBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export const ScoreBadge = ({ score, size = "md", showLabel = true }: ScoreBadgeProps) => {
  const getScoreGrade = (score: number): { grade: string; color: string; label: string } => {
    if (score >= 80) return { grade: "A", color: "hsl(var(--score-a))", label: "Excellent" };
    if (score >= 60) return { grade: "B", color: "hsl(var(--score-b))", label: "Bon" };
    if (score >= 40) return { grade: "C", color: "hsl(var(--score-c))", label: "Moyen" };
    return { grade: "D", color: "hsl(var(--score-d))", label: "Faible" };
  };

  const { grade, color, label } = getScoreGrade(score);

  const sizeClasses = {
    sm: "w-12 h-12 text-lg",
    md: "w-16 h-16 text-2xl",
    lg: "w-20 h-20 text-3xl",
  };

  return (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          "rounded-full flex items-center justify-center font-bold text-white shadow-lg",
          sizeClasses[size]
        )}
        style={{ backgroundColor: color }}
      >
        {grade}
      </div>
      {showLabel && (
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-foreground">{score}/100</span>
          <span className="text-sm text-muted-foreground">{label}</span>
        </div>
      )}
    </div>
  );
};
