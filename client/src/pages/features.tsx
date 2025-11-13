import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Shield, TrendingUp, Users, Puzzle, HeadphonesIcon } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: "Instant Deployment",
      description: "Deploy applications instantly with just a few clicks. No complex setup required.",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security and 99.9% uptime guarantee for all your deployments.",
    },
    {
      icon: TrendingUp,
      title: "Scalable Solutions",
      description: "Scale your applications effortlessly as your business grows.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Work together seamlessly with built-in collaboration tools.",
    },
    {
      icon: Puzzle,
      title: "Wide App Selection",
      description: "Choose from hundreds of pre-configured applications across all categories.",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      description: "Get help whenever you need it with our dedicated support team.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="text-2xl font-bold text-primary" data-testid="link-home">
            EaseMyFlow
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-features-title">
            Powerful Features
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-features-subtitle">
            Everything you need to deploy and manage applications with confidence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl" data-testid={`text-feature-title-${index}`}>
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription data-testid={`text-feature-description-${index}`}>
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
