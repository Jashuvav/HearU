import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  avatarUrl?: string;
  rating?: number;
}

export function TestimonialCard({ 
  name, 
  role, 
  content, 
  avatarUrl, 
  rating = 5 
}: TestimonialCardProps) {
  return (
    <div className="bg-card rounded-lg p-6 shadow-card border border-border/50">
      {/* Rating Stars */}
      <div className="flex items-center space-x-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-sunny text-sunny" />
        ))}
      </div>
      
      {/* Testimonial Content */}
      <blockquote className="text-card-foreground mb-4 italic leading-relaxed">
        "{content}"
      </blockquote>
      
      {/* Author Info */}
      <div className="flex items-center space-x-3">
        <Avatar className="w-10 h-10">
          <AvatarImage src={avatarUrl} alt={name} />
          <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
            {name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="font-semibold text-card-foreground">{name}</div>
          <div className="text-sm text-muted-foreground">{role}</div>
        </div>
      </div>
    </div>
  );
}