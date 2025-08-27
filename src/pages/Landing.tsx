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
			<section className="py-16 lg:py-24">
				<div className="container mx-auto max-w-7xl px-4">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
						<div>
							<div className="space-y-6 mb-8">
								<h1 className="font-heading font-bold text-5xl lg:text-6xl text-foreground mb-4">Bridge Generations, Build Friendships</h1>
								<p className="text-xl text-muted-foreground max-w-xl">Connect across ages with safe video calls, fun games, and meaningful conversations. Designed for seniors, kids, and families.</p>
							</div>
							<div className="flex items-center space-x-2">
								<UserCheck className="w-5 h-5 text-primary" />
								<span className="text-sm font-medium text-muted-foreground">Verified Users</span>
							</div>
							<div className="flex items-center space-x-2">
								<Heart className="w-5 h-5 text-coral" />
								<span className="text-sm font-medium text-muted-foreground">1,000+ Connections</span>
							</div>
						</div>
						<div className="relative">
							<div className="relative rounded-2xl overflow-hidden shadow-card-lg">
								<img src={heroImage} alt="Elderly woman having a video call with a young child, both smiling warmly" className="w-full h-auto" />
								<div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
							</div>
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

			{/* Games Section */}
			<section className="py-16 lg:py-24 bg-white dark:bg-background">
				<div className="container mx-auto max-w-5xl px-4">
					<div className="text-center space-y-4 mb-16">
						<h2 className="font-heading font-bold text-4xl lg:text-5xl text-foreground">Play & Connect</h2>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto">Enjoy interactive games designed for all ages. Play chess, slice fruits, or race cars—fun for everyone!</p>
					</div>
					<div className="grid md:grid-cols-3 gap-8">
						<div className="rounded-2xl shadow-card-lg border border-muted bg-gradient-to-br from-secondary/10 to-white p-8 flex flex-col items-center hover:shadow-xl transition-all duration-200">
							<h3 className="font-bold text-2xl mb-2">Chess</h3>
							<p className="text-muted-foreground mb-4">Play classic chess and challenge your mind.</p>
							<Button size="lg" variant="outline" asChild>
								<Link to="/games/chess">Play Now</Link>
							</Button>
						</div>
						<div className="rounded-2xl shadow-card-lg border-2 border-secondary bg-gradient-to-br from-secondary/10 to-white p-8 flex flex-col items-center hover:shadow-xl transition-all duration-200 scale-100 hover:scale-105">
							<h3 className="font-bold text-2xl mb-2 text-secondary">Fruit Slice</h3>
							<p className="text-muted-foreground mb-4">Slice falling fruits and test your reflexes!</p>
							<Button size="lg" variant="secondary" asChild>
								<Link to="/games/fruit-slice">Play Now</Link>
							</Button>
						</div>
						<div className="rounded-2xl shadow-card-lg border border-muted bg-gradient-to-br from-secondary/10 to-white p-8 flex flex-col items-center hover:shadow-xl transition-all duration-200">
							<h3 className="font-bold text-2xl mb-2">Car Racing</h3>
							<p className="text-muted-foreground mb-4">Race cars and see who wins!</p>
							<Button size="lg" variant="outline" asChild>
								<Link to="/games/racing">Play Now</Link>
							</Button>
						</div>
					</div>
				</div>
			</section>
			{/* Features Section */}
			<section className="py-16 lg:py-24 bg-secondary/50">
				<div className="container mx-auto max-w-7xl px-4">
					<div className="text-center space-y-4 mb-16">
						<h2 className="font-heading font-bold text-4xl lg:text-5xl text-foreground">Meaningful Connections Made Simple</h2>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto">Our platform is designed to be accessible for all ages, with features that prioritize safety, simplicity, and genuine human connection.</p>
					</div>
					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
						<FeatureCard icon={Users} title="Smart Matching" description="Connect with people who share your interests and values through our thoughtful matching system." />
						<FeatureCard icon={Video} title="Easy Video Calls" description="Start face-to-face conversations with large, simple controls designed for all ages." />
						<FeatureCard icon={Shield} title="Safety First" description="Verified profiles, secure connections, and parental controls ensure a safe environment for everyone." />
						<FeatureCard icon={Heart} title="Combat Loneliness" description="Build meaningful relationships that brighten your day and create lasting friendships." />
						<FeatureCard icon={UserCheck} title="Accessible Design" description="Large buttons, clear text, and intuitive navigation make it easy for everyone to connect." />
						<FeatureCard icon={MessageCircle} title="Meaningful Conversations" description="Share stories, learn from each other, and discover the joy of intergenerational friendships." />
					</div>
				</div>
			</section>

			{/* Testimonials Section */}
			<section className="py-16 lg:py-24">
				<div className="container mx-auto max-w-7xl px-4">
					<div className="text-center space-y-4 mb-16">
						<h2 className="font-heading font-bold text-4xl lg:text-5xl text-foreground">Stories That Warm the Heart</h2>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto">Real connections, real impact. Hear from our community members about the friendships that have brightened their lives.</p>
					</div>
					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
						<TestimonialCard name="Margaret Thompson" role="Senior, 78" content="I've met the most wonderful young people through this platform. My weekly calls with Emma have become the highlight of my week. It's like having a granddaughter nearby!" />
						<TestimonialCard name="David Chen" role="Parent & User, 42" content="My kids love talking with Mr. Peterson about his war stories and life experiences. It's incredible how these conversations have enriched our whole family." />
						<TestimonialCard name="Sarah Wilson" role="Activity Director" content="This platform has transformed our care facility. Our residents are more engaged and happier than ever. The technology is so simple that everyone can use it." />
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-16 lg:py-24 bg-gradient-brand">
				<div className="container mx-auto max-w-4xl px-4 text-center">
					<h2 className="font-heading font-bold text-4xl lg:text-5xl text-background mb-6">Ready to Build a Bridge?</h2>
					<p className="text-xl text-background/80 mb-8">Sign up today and start connecting across generations. Friendship is just a click away!</p>
					<Button size="lg" variant="secondary" asChild>
						<Link to="/auth">Get Started</Link>
					</Button>
				</div>
			</section>

			{/* Footer Section */}
			<footer className="bg-foreground text-background py-12">
				<div className="container mx-auto max-w-4xl px-4 text-center">
					<p className="text-lg">&copy; {new Date().getFullYear()} Bridge Connections. All rights reserved.</p>
				</div>
			</footer>
		</PageLayout>
	);
}
