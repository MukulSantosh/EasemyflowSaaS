import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Plus, Pencil, Trash2, LogOut, Star, TrendingUp } from "lucide-react";
import type { App } from "@shared/schema";
import { Checkbox } from "@/components/ui/checkbox";

export default function Admin() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<any>(null);
  const { toast } = useToast();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<App | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setLocation("/login");
      return;
    }
    const userData = JSON.parse(storedUser);
    if (!userData.isAdmin) {
      setLocation("/portal");
      return;
    }
    setUser(userData);
  }, [setLocation]);

  const { data: apps = [] } = useQuery<App[]>({
    queryKey: ["/api/apps"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const result = await apiRequest("POST", "/api/apps", data);
      return result.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/apps"] });
      setIsCreateOpen(false);
      toast({
        title: "App created",
        description: "The app has been created successfully",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const result = await apiRequest("PATCH", `/api/apps/${id}`, data);
      return result.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/apps"] });
      setEditingApp(null);
      toast({
        title: "App updated",
        description: "The app has been updated successfully",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const result = await apiRequest("DELETE", `/api/apps/${id}`);
      return result.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/apps"] });
      toast({
        title: "App deleted",
        description: "The app has been deleted successfully",
      });
    },
  });

  const handleLogout = () => {
    localStorage.removeItem("user");
    setLocation("/");
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary" data-testid="link-home">
              EaseMyFlow Admin
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              data-testid="button-logout"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2" data-testid="text-admin-title">
              App Management
            </h1>
            <p className="text-muted-foreground">
              Create, edit, and manage all apps
            </p>
          </div>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-create-app">
                <Plus className="h-4 w-4 mr-2" />
                Create App
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <AppForm
                onSubmit={(data) => createMutation.mutate({ ...data, createdBy: user.id })}
                onCancel={() => setIsCreateOpen(false)}
                isLoading={createMutation.isPending}
              />
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-6">
          {apps.map((app) => (
            <Card key={app.id} className="hover-elevate" data-testid={`card-app-${app.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <CardTitle data-testid={`text-app-name-${app.id}`}>{app.name}</CardTitle>
                      <Badge variant="secondary" data-testid={`badge-category-${app.id}`}>
                        {app.category}
                      </Badge>
                      {app.isFeatured && (
                        <Badge data-testid={`badge-featured-${app.id}`}>
                          <Star className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                      {app.isHighlighted && (
                        <Badge variant="destructive" data-testid={`badge-highlighted-${app.id}`}>
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Popular
                        </Badge>
                      )}
                    </div>
                    <CardDescription data-testid={`text-app-description-${app.id}`}>
                      {app.description}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setEditingApp(app)}
                          data-testid={`button-edit-${app.id}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <AppForm
                          app={editingApp}
                          onSubmit={(data) => updateMutation.mutate({ id: app.id, data })}
                          onCancel={() => setEditingApp(null)}
                          isLoading={updateMutation.isPending}
                        />
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => deleteMutation.mutate(app.id)}
                      data-testid={`button-delete-${app.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-muted-foreground">
                    Credits: <strong className="text-foreground">{app.creditCost}</strong>
                  </span>
                  <span className="text-muted-foreground">
                    URL: <a href={app.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{app.websiteUrl}</a>
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}

function AppForm({
  app,
  onSubmit,
  onCancel,
  isLoading,
}: {
  app?: App | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading: boolean;
}) {
  const [formData, setFormData] = useState({
    name: app?.name || "",
    description: app?.description || "",
    imageUrl: app?.imageUrl || "",
    category: app?.category || "",
    creditCost: app?.creditCost || 10,
    websiteUrl: app?.websiteUrl || "",
    isHighlighted: app?.isHighlighted || false,
    isFeatured: app?.isFeatured || false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle data-testid="text-form-title">
          {app ? "Edit App" : "Create New App"}
        </DialogTitle>
        <DialogDescription>
          {app ? "Update the app details below" : "Fill in the details to create a new app"}
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            data-testid="input-name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
            data-testid="input-description"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="imageUrl">Image URL</Label>
          <Input
            id="imageUrl"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            required
            data-testid="input-image-url"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
              data-testid="input-category"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="creditCost">Credit Cost</Label>
            <Input
              id="creditCost"
              type="number"
              value={formData.creditCost}
              onChange={(e) => setFormData({ ...formData, creditCost: parseInt(e.target.value) })}
              required
              data-testid="input-credit-cost"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="websiteUrl">Website URL</Label>
          <Input
            id="websiteUrl"
            value={formData.websiteUrl}
            onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
            required
            data-testid="input-website-url"
          />
        </div>
        <div className="flex gap-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="isFeatured"
              checked={formData.isFeatured}
              onCheckedChange={(checked) => setFormData({ ...formData, isFeatured: checked as boolean })}
              data-testid="checkbox-featured"
            />
            <Label htmlFor="isFeatured">Featured</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="isHighlighted"
              checked={formData.isHighlighted}
              onCheckedChange={(checked) => setFormData({ ...formData, isHighlighted: checked as boolean })}
              data-testid="checkbox-highlighted"
            />
            <Label htmlFor="isHighlighted">Popular</Label>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel} data-testid="button-cancel">
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading} data-testid="button-submit">
            {isLoading ? "Saving..." : app ? "Update App" : "Create App"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
}
