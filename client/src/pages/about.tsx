import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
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
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8" data-testid="text-about-title">
            About EaseMyFlow
          </h1>

          <Card className="mb-8">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-4" data-testid="text-mission-title">
                Our Mission
              </h2>
              <p className="text-muted-foreground mb-6">
                At EaseMyFlow, we believe in making application deployment accessible to everyone.
                Our platform empowers businesses and individuals to deploy powerful applications
                without the complexity of traditional infrastructure management.
              </p>

              <h2 className="text-2xl font-semibold mb-4 mt-8" data-testid="text-story-title">
                Our Story
              </h2>
              <p className="text-muted-foreground mb-6">
                Founded in 2025, EaseMyFlow started with a simple idea: make it easier for people
                to discover and deploy applications that help their businesses grow. Today, we serve
                thousands of users worldwide, offering a curated selection of applications across
                various categories.
              </p>

              <h2 className="text-2xl font-semibold mb-4 mt-8" data-testid="text-values-title">
                Our Values
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-semibold">•</span>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Simplicity:</strong> We make complex technology simple and accessible
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-semibold">•</span>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Reliability:</strong> Your success depends on our uptime and performance
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-semibold">•</span>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Innovation:</strong> We continuously improve and add new features
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-semibold">•</span>
                  <span className="text-muted-foreground">
                    <strong className="text-foreground">Support:</strong> We're here to help you succeed every step of the way
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
