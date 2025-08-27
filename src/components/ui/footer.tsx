import { Headphones } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/40 py-8 mt-16">
      <div className="container mx-auto max-w-7xl px-4 flex flex-col items-center justify-center">
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-coral to-primary rounded-full">
            <Headphones className="w-6 h-6 text-white" />
          </div>
          <span className="font-heading font-bold text-xl text-foreground">
            HearU
          </span>
        </div>
        <div className="text-muted-foreground text-xs mt-4">
          &copy; 2025 HearU. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
