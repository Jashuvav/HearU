import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="group bg-card rounded-lg p-6 shadow-card hover:shadow-card-lg transition-all duration-300 border border-border/50 hover:border-primary/20">
      <div className="flex items-center justify-center w-12 h-12 bg-gradient-brand rounded-lg mb-4 group-hover:scale-105 transition-transform">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="font-heading font-semibold text-xl mb-2 text-card-foreground">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}