import { useQuery } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Coins, History, User as UserIcon, LogOut } from "lucide-react";
import type { Transaction, User } from "@shared/schema";

export default function Portal() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setLocation("/login");
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [setLocation]);

  const { data: userDetails } = useQuery<Omit<User, "password">>({
    queryKey: ["/api/users", user?.id],
    enabled: !!user?.id,
  });

  const { data: transactions = [] } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions", user?.id],
    enabled: !!user?.id,
  });

  const handleLogout = () => {
    localStorage.removeItem("user");
    setLocation("/");
  };

  if (!user) {
    return null;
  }

  const currentCredits = userDetails?.credits ?? user.credits;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary" data-testid="link-home">
              EaseMyFlow
            </Link>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-base" data-testid="badge-credits">
                <Coins className="h-4 w-4 mr-1" />
                {currentCredits} credits
              </Badge>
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
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-portal-title">
            Welcome, {user.username}!
          </h1>
          <p className="text-muted-foreground">
            Manage your account and view your credit history
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card data-testid="card-credits">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
              <CardTitle className="text-sm font-medium">Available Credits</CardTitle>
              <Coins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-credits-value">
                {currentCredits}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Use credits to deploy apps
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-transactions">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
              <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
              <History className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-transactions-value">
                {transactions.length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Lifetime activity
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-account">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
              <CardTitle className="text-sm font-medium">Account Type</CardTitle>
              <UserIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-account-type">
                {user.isAdmin ? "Admin" : "User"}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Your access level
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle data-testid="text-history-title">Transaction History</CardTitle>
            <CardDescription>View all your credit transactions</CardDescription>
          </CardHeader>
          <CardContent>
            {transactions.length === 0 ? (
              <p className="text-center py-8 text-muted-foreground" data-testid="text-no-transactions">
                No transactions yet
              </p>
            ) : (
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 rounded-lg border"
                    data-testid={`transaction-${transaction.id}`}
                  >
                    <div className="flex-1">
                      <p className="font-medium" data-testid={`text-transaction-description-${transaction.id}`}>
                        {transaction.description}
                      </p>
                      <p className="text-sm text-muted-foreground" data-testid={`text-transaction-date-${transaction.id}`}>
                        {new Date(transaction.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge
                        variant={transaction.type === "purchase" ? "default" : "secondary"}
                        data-testid={`badge-transaction-type-${transaction.id}`}
                      >
                        {transaction.type}
                      </Badge>
                      <span
                        className={`font-semibold ${
                          transaction.amount > 0 ? "text-green-600" : "text-red-600"
                        }`}
                        data-testid={`text-transaction-amount-${transaction.id}`}
                      >
                        {transaction.amount > 0 ? "+" : ""}
                        {transaction.amount}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Need More Credits?</CardTitle>
              <CardDescription>Purchase additional credits to deploy more apps</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/pricing">
                <Button data-testid="button-buy-credits">
                  View Pricing Plans
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
