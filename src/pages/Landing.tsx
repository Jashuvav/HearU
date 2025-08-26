import { Button } from "@/components/ui/button";
import { FeatureCard } from "@/components/ui/feature-card";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { PageLayout } from "@/components/layouts/page-layout";
import { Link } from "react-router-dom";
import { Heart, Shield, Users, Video, UserCheck, MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-intergenerational.jpg";

export default function Landing() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="font-heading font-bold text-5xl lg:text-6xl leading-tight text-foreground">
                  Bridging Generations,{" "}
                  <span className="bg-gradient-brand bg-clip-text text-transparent">
                    One Conversation at a Time
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Connect seniors with younger generations for meaningful conversations 
                  and lasting friendships. Combat loneliness through safe, joyful 
                  intergenerational connections.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="coral" asChild>
                  <Link to="/signup">Join Our Community</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/about">Learn How It Works</Link>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">
                    Safe & Secure
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <UserCheck className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">
                    Verified Users
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-coral" />
                  <span className="text-sm font-medium text-muted-foreground">
                    1,000+ Connections
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-card-lg">
                <img
                  src={heroImage}
                  alt="Elderly woman having a video call with a young child, both smiling warmly"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-sunny text-sunny-foreground p-3 rounded-full shadow-lg">
                <Video className="w-6 h-6" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-coral text-coral-foreground p-3 rounded-full shadow-lg">
                <MessageCircle className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-secondary/50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-heading font-bold text-4xl lg:text-5xl text-foreground">
              Meaningful Connections Made Simple
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our platform is designed to be accessible for all ages, with features 
              that prioritize safety, simplicity, and genuine human connection.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Users}
              title="Smart Matching"
              description="Connect with people who share your interests and values through our thoughtful matching system."
            />
            <FeatureCard
              icon={Video}
              title="Easy Video Calls"
              description="Start face-to-face conversations with large, simple controls designed for all ages."
            />
            <FeatureCard
              icon={Shield}
              title="Safety First"
              description="Verified profiles, secure connections, and parental controls ensure a safe environment for everyone."
            />
            <FeatureCard
              icon={Heart}
              title="Combat Loneliness"
              description="Build meaningful relationships that brighten your day and create lasting friendships."
            />
            <FeatureCard
              icon={UserCheck}
              title="Accessible Design"
              description="Large buttons, clear text, and intuitive navigation make it easy for everyone to connect."
            />
            <FeatureCard
              icon={MessageCircle}
              title="Meaningful Conversations"
              description="Share stories, learn from each other, and discover the joy of intergenerational friendships."
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-heading font-bold text-4xl lg:text-5xl text-foreground">
              Stories That Warm the Heart
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real connections, real impact. Hear from our community members about 
              the friendships that have brightened their lives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard
              name="Margaret Thompson"
              role="Senior, 78"
              content="I've met the most wonderful young people through this platform. My weekly calls with Emma have become the highlight of my week. It's like having a granddaughter nearby!"
            />
            <TestimonialCard
              name="David Chen"
              role="Parent & User, 42"
              content="My kids love talking with Mr. Peterson about his war stories and life experiences. It's incredible how these conversations have enriched our whole family."
            />
            <TestimonialCard
              name="Sarah Wilson"
              role="Activity Director"
              content="This platform has transformed our care facility. Our residents are more engaged and happier than ever. The technology is so simple that everyone can use it."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-brand">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <div className="space-y-6">
            <h2 className="font-heading font-bold text-4xl lg:text-5xl text-white">
              Ready to Make a Connection?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Join thousands of people already building meaningful relationships 
              across generations. Your next friendship is just a conversation away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/signup">Start Connecting Today</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="flex items-center justify-center w-8 h-8 bg-gradient-brand rounded-lg">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="font-heading font-bold text-lg">
                  Generations Connect
                </span>
              </div>
              <p className="text-background/70">
                Bridging hearts across ages through meaningful conversations.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-background/70">
                <li><Link to="/about" className="hover:text-background transition-colors">How It Works</Link></li>
                <li><Link to="/safety" className="hover:text-background transition-colors">Safety</Link></li>
                <li><Link to="/pricing" className="hover:text-background transition-colors">Pricing</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-background/70">
                <li><Link to="/help" className="hover:text-background transition-colors">Help Center</Link></li>
                <li><Link to="/contact" className="hover:text-background transition-colors">Contact Us</Link></li>
                <li><Link to="/accessibility" className="hover:text-background transition-colors">Accessibility</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-background/70">
                <li><Link to="/privacy" className="hover:text-background transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-background transition-colors">Terms of Service</Link></li>
                <li><Link to="/cookies" className="hover:text-background transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/70">
            <p>&copy; 2024 Generations Connect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </PageLayout>
  );
}