import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$9",
      credits: 100,
      features: [
        "100 credits per month",
        "Access to all apps",
        "Basic support",
        "Email notifications",
      ],
    },
    {
      name: "Professional",
      price: "$29",
      credits: 350,
      features: [
        "350 credits per month",
        "Access to all apps",
        "Priority support",
        "Email notifications",
        "Advanced analytics",
        "Team collaboration",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$99",
      credits: 1500,
      features: [
        "1500 credits per month",
        "Access to all apps",
        "24/7 dedicated support",
        "Email notifications",
        "Advanced analytics",
        "Team collaboration",
        "Custom integrations",
        "API access",
      ],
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
          <h1 className="text-4xl font-bold mb-4" data-testid="text-pricing-title">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground" data-testid="text-pricing-subtitle">
            Choose the plan that works best for you
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`flex flex-col ${plan.popular ? "border-primary shadow-lg" : ""}`}
              data-testid={`card-plan-${plan.name.toLowerCase()}`}
            >
              <CardHeader>
                {plan.popular && (
                  <div className="text-primary font-semibold text-sm mb-2" data-testid="badge-popular">
                    Most Popular
                  </div>
                )}
                <CardTitle className="text-2xl" data-testid={`text-plan-name-${plan.name.toLowerCase()}`}>
                  {plan.name}
                </CardTitle>
                <CardDescription>
                  <span className="text-4xl font-bold text-foreground" data-testid={`text-plan-price-${plan.name.toLowerCase()}`}>
                    {plan.price}
                  </span>
                  /month
                </CardDescription>
                <p className="text-sm text-muted-foreground mt-2" data-testid={`text-plan-credits-${plan.name.toLowerCase()}`}>
                  {plan.credits} credits included
                </p>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm" data-testid={`text-feature-${index}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  data-testid={`button-select-${plan.name.toLowerCase()}`}
                >
                  Get Started
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
