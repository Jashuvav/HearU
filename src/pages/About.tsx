import { PageLayout } from "@/components/layouts/page-layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Users, Shield, Video } from "lucide-react";

export default function About() {
  return (
    <PageLayout>
      <div className="container mx-auto max-w-4xl px-4 py-16">
        <div className="text-center space-y-6 mb-16">
          <h1 className="font-heading font-bold text-5xl lg:text-6xl text-foreground">
            How Generations Connect Works
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform makes it simple and safe for people of all ages to connect, 
            share stories, and build meaningful relationships that enrich lives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-coral text-coral-foreground rounded-full">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-2xl text-foreground">Simple Registration</h3>
                <p className="text-muted-foreground">
                  Sign up with your email or Google account and tell us about your interests.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-2xl text-foreground">Smart Matching</h3>
                <p className="text-muted-foreground">
                  Our system connects you with people who share your interests and values.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-sunny text-sunny-foreground rounded-full">
                <Video className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-2xl text-foreground">Easy Video Calls</h3>
                <p className="text-muted-foreground">
                  Start conversations with large, simple controls designed for all ages.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-accent text-accent-foreground rounded-full">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-2xl text-foreground">Safe Environment</h3>
                <p className="text-muted-foreground">
                  All users are verified, and we maintain a secure, monitored platform.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-8 shadow-card-lg">
            <h3 className="font-heading font-semibold text-2xl text-foreground mb-6">
              Ready to Make New Friends?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of people already building meaningful relationships across generations.
            </p>
            <div className="space-y-4">
              <Button size="lg" variant="coral" className="w-full" asChild>
                <Link to="/signup">Get Started Today</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full" asChild>
                <Link to="/">Back to Home</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}