import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { App } from "@shared/schema";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: featuredApps = [], isLoading: featuredLoading } = useQuery<App[]>({
    queryKey: ["/api/apps/featured"],
  });

  const { data: allApps = [], isLoading: allAppsLoading } = useQuery<App[]>({
    queryKey: ["/api/apps"],
  });

  const { data: searchResults, isLoading: searchLoading } = useQuery<App[]>({
    queryKey: ["/api/apps/search", searchQuery],
    enabled: searchQuery.length > 0,
  });

  const displayedApps = searchQuery.length > 0 ? searchResults : allApps;
  const highlightedApps = allApps.filter(app => app.isHighlighted);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary" data-testid="link-home">
              EaseMyFlow
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/pricing" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-pricing">
                Pricing
              </Link>
              <Link href="/features" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-features">
                Features
              </Link>
              <Link href="/about" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-about">
                About
              </Link>
              <Link href="/login">
                <Button variant="outline" data-testid="button-login">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button data-testid="button-register">
                  Sign Up
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold tracking-tight mb-4" data-testid="text-hero-title">
                Discover Amazing Apps
              </h1>
              <p className="text-xl text-muted-foreground mb-8" data-testid="text-hero-subtitle">
                Browse and deploy powerful applications with just a few credits
              </p>
            </div>

            {featuredApps.length > 0 && (
              <div className="mb-16">
                <h2 className="text-3xl font-semibold mb-6" data-testid="text-featured-title">
                  Featured Apps
                </h2>
                {featuredLoading ? (
                  <div className="flex justify-center py-12">
                    <div className="animate-pulse text-muted-foreground">Loading featured apps...</div>
                  </div>
                ) : (
                  <Carousel className="w-full max-w-5xl mx-auto" data-testid="carousel-featured">
                    <CarouselContent>
                      {featuredApps.map((app) => (
                        <CarouselItem key={app.id} className="md:basis-1/2 lg:basis-1/3">
                          <Card className="hover-elevate h-full" data-testid={`card-featured-${app.id}`}>
                            <CardHeader className="p-0">
                              <div className="aspect-video w-full overflow-hidden rounded-t-xl">
                                <img 
                                  src={app.imageUrl} 
                                  alt={app.name}
                                  className="w-full h-full object-cover"
                                  data-testid={`img-app-${app.id}`}
                                />
                              </div>
                            </CardHeader>
                            <CardContent className="p-6">
                              <div className="flex items-start justify-between mb-2">
                                <CardTitle className="text-xl" data-testid={`text-app-name-${app.id}`}>
                                  {app.name}
                                </CardTitle>
                                <Badge variant="secondary" data-testid={`badge-category-${app.id}`}>
                                  {app.category}
                                </Badge>
                              </div>
                              <CardDescription className="line-clamp-2" data-testid={`text-app-description-${app.id}`}>
                                {app.description}
                              </CardDescription>
                            </CardContent>
                            <CardFooter className="p-6 pt-0 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <Badge data-testid={`badge-credits-${app.id}`}>
                                  {app.creditCost} credits
                                </Badge>
                                {app.isHighlighted && (
                                  <Badge variant="destructive" data-testid={`badge-highlighted-${app.id}`}>
                                    Popular
                                  </Badge>
                                )}
                              </div>
                              <Button variant="outline" size="sm" asChild data-testid={`button-view-${app.id}`}>
                                <a href={app.websiteUrl} target="_blank" rel="noopener noreferrer">
                                  View App
                                </a>
                              </Button>
                            </CardFooter>
                          </Card>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                  </Carousel>
                )}
              </div>
            )}

            <div className="mb-8">
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for apps..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search"
                />
              </div>
            </div>
          </div>
        </section>

        {highlightedApps.length > 0 && searchQuery.length === 0 && (
          <section className="py-12 bg-accent/20">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-semibold mb-6" data-testid="text-highlighted-title">
                Popular Apps
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {highlightedApps.map((app) => (
                  <Card key={app.id} className="hover-elevate flex flex-col" data-testid={`card-highlighted-${app.id}`}>
                    <CardHeader className="p-0">
                      <div className="aspect-video w-full overflow-hidden rounded-t-xl">
                        <img 
                          src={app.imageUrl} 
                          alt={app.name}
                          className="w-full h-full object-cover"
                          data-testid={`img-highlighted-${app.id}`}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <CardTitle className="text-xl" data-testid={`text-highlighted-name-${app.id}`}>
                          {app.name}
                        </CardTitle>
                        <Badge variant="secondary" data-testid={`badge-highlighted-category-${app.id}`}>
                          {app.category}
                        </Badge>
                      </div>
                      <CardDescription className="line-clamp-3" data-testid={`text-highlighted-description-${app.id}`}>
                        {app.description}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="p-6 pt-0 flex items-center justify-between gap-2 flex-wrap">
                      <Badge data-testid={`badge-highlighted-credits-${app.id}`}>
                        {app.creditCost} credits
                      </Badge>
                      <Button variant="outline" size="sm" asChild data-testid={`button-highlighted-view-${app.id}`}>
                        <a href={app.websiteUrl} target="_blank" rel="noopener noreferrer">
                          View App
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-semibold mb-6" data-testid="text-all-apps-title">
              {searchQuery ? `Search Results for "${searchQuery}"` : "All Apps"}
            </h2>
            {(allAppsLoading || searchLoading) ? (
              <div className="flex justify-center py-12">
                <div className="animate-pulse text-muted-foreground">Loading apps...</div>
              </div>
            ) : displayedApps && displayedApps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedApps.map((app) => (
                  <Card key={app.id} className="hover-elevate flex flex-col" data-testid={`card-app-${app.id}`}>
                    <CardHeader className="p-0">
                      <div className="aspect-video w-full overflow-hidden rounded-t-xl">
                        <img 
                          src={app.imageUrl} 
                          alt={app.name}
                          className="w-full h-full object-cover"
                          data-testid={`img-all-${app.id}`}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 flex-1">
                      <div className="flex items-start justify-between mb-2 gap-2 flex-wrap">
                        <CardTitle className="text-xl" data-testid={`text-all-name-${app.id}`}>
                          {app.name}
                        </CardTitle>
                        <Badge variant="secondary" data-testid={`badge-all-category-${app.id}`}>
                          {app.category}
                        </Badge>
                      </div>
                      <CardDescription className="line-clamp-3" data-testid={`text-all-description-${app.id}`}>
                        {app.description}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="p-6 pt-0 flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge data-testid={`badge-all-credits-${app.id}`}>
                          {app.creditCost} credits
                        </Badge>
                        {app.isHighlighted && (
                          <Badge variant="destructive" data-testid={`badge-all-popular-${app.id}`}>
                            Popular
                          </Badge>
                        )}
                      </div>
                      <Button variant="outline" size="sm" asChild data-testid={`button-all-view-${app.id}`}>
                        <a href={app.websiteUrl} target="_blank" rel="noopener noreferrer">
                          View App
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground" data-testid="text-no-results">
                  No apps found. Try a different search term.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t bg-card mt-auto">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-4" data-testid="text-footer-brand">
                EaseMyFlow
              </h3>
              <p className="text-sm text-muted-foreground">
                Discover and deploy amazing apps with ease.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/features" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-features">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-pricing">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-about">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Account</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-login">
                    Login
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-register">
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link href="/portal" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-portal">
                    User Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p data-testid="text-copyright">
              © 2025 EaseMyFlow. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
