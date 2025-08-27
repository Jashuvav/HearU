import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { ReactNode } from "react";

interface PageLayoutProps {
  children: ReactNode;
  showNavbar?: boolean;
}

export function PageLayout({ children, showNavbar = true }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showNavbar && <Navbar />}
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}