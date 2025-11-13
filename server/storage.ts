import { type User, type InsertUser, type App, type InsertApp, type Transaction, type InsertTransaction } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserCredits(userId: string, credits: number): Promise<User | undefined>;
  
  getAllApps(): Promise<App[]>;
  getFeaturedApps(): Promise<App[]>;
  getHighlightedApps(): Promise<App[]>;
  getApp(id: string): Promise<App | undefined>;
  createApp(app: InsertApp): Promise<App>;
  updateApp(id: string, app: Partial<InsertApp>): Promise<App | undefined>;
  deleteApp(id: string): Promise<boolean>;
  searchApps(query: string): Promise<App[]>;
  
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getUserTransactions(userId: string): Promise<Transaction[]>;
  getTransaction(id: string): Promise<Transaction | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private apps: Map<string, App>;
  private transactions: Map<string, Transaction>;

  constructor() {
    this.users = new Map();
    this.apps = new Map();
    this.transactions = new Map();
    this.seedData();
  }

  private seedData() {
    const adminUser: User = {
      id: randomUUID(),
      username: "admin",
      password: "admin123",
      isAdmin: true,
      credits: 1000,
    };
    this.users.set(adminUser.id, adminUser);

    const sampleApps: App[] = [
      {
        id: randomUUID(),
        name: "Project Manager Pro",
        description: "Streamline your project management with advanced task tracking, team collaboration, and real-time analytics",
        imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
        category: "Productivity",
        creditCost: 15,
        isHighlighted: true,
        isFeatured: true,
        websiteUrl: "https://example.com/project-manager",
        createdBy: adminUser.id,
      },
      {
        id: randomUUID(),
        name: "Analytics Dashboard",
        description: "Comprehensive analytics platform with real-time data visualization and custom reporting",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
        category: "Analytics",
        creditCost: 20,
        isHighlighted: false,
        isFeatured: true,
        websiteUrl: "https://example.com/analytics",
        createdBy: adminUser.id,
      },
      {
        id: randomUUID(),
        name: "Social Connect",
        description: "Build and engage your community with powerful social networking features and engagement tools",
        imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
        category: "Social",
        creditCost: 12,
        isHighlighted: true,
        isFeatured: false,
        websiteUrl: "https://example.com/social",
        createdBy: adminUser.id,
      },
      {
        id: randomUUID(),
        name: "E-Commerce Suite",
        description: "Complete e-commerce solution with inventory management, payment processing, and customer analytics",
        imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
        category: "E-Commerce",
        creditCost: 25,
        isHighlighted: false,
        isFeatured: true,
        websiteUrl: "https://example.com/ecommerce",
        createdBy: adminUser.id,
      },
      {
        id: randomUUID(),
        name: "Content CMS",
        description: "Modern content management system with drag-and-drop builder and SEO optimization",
        imageUrl: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop",
        category: "Content",
        creditCost: 18,
        isHighlighted: false,
        isFeatured: false,
        websiteUrl: "https://example.com/cms",
        createdBy: adminUser.id,
      },
      {
        id: randomUUID(),
        name: "Marketing Automation",
        description: "Automate your marketing campaigns with email sequences, lead scoring, and conversion tracking",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
        category: "Marketing",
        creditCost: 22,
        isHighlighted: true,
        isFeatured: false,
        websiteUrl: "https://example.com/marketing",
        createdBy: adminUser.id,
      },
    ];

    sampleApps.forEach(app => this.apps.set(app.id, app));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      isAdmin: false,
      credits: 100,
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserCredits(userId: string, credits: number): Promise<User | undefined> {
    const user = this.users.get(userId);
    if (!user) return undefined;
    
    user.credits = credits;
    this.users.set(userId, user);
    return user;
  }

  async getAllApps(): Promise<App[]> {
    return Array.from(this.apps.values());
  }

  async getFeaturedApps(): Promise<App[]> {
    return Array.from(this.apps.values()).filter(app => app.isFeatured);
  }

  async getHighlightedApps(): Promise<App[]> {
    return Array.from(this.apps.values()).filter(app => app.isHighlighted);
  }

  async getApp(id: string): Promise<App | undefined> {
    return this.apps.get(id);
  }

  async createApp(insertApp: InsertApp): Promise<App> {
    const id = randomUUID();
    const app: App = { 
      ...insertApp,
      id,
      creditCost: insertApp.creditCost ?? 10,
      isHighlighted: insertApp.isHighlighted ?? false,
      isFeatured: insertApp.isFeatured ?? false,
    };
    this.apps.set(id, app);
    return app;
  }

  async updateApp(id: string, updates: Partial<InsertApp>): Promise<App | undefined> {
    const app = this.apps.get(id);
    if (!app) return undefined;

    const updatedApp = { ...app, ...updates };
    this.apps.set(id, updatedApp);
    return updatedApp;
  }

  async deleteApp(id: string): Promise<boolean> {
    return this.apps.delete(id);
  }

  async searchApps(query: string): Promise<App[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.apps.values()).filter(app => 
      app.name.toLowerCase().includes(lowerQuery) ||
      app.description.toLowerCase().includes(lowerQuery) ||
      app.category.toLowerCase().includes(lowerQuery)
    );
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = {
      ...insertTransaction,
      id,
      appId: insertTransaction.appId ?? null,
      timestamp: new Date(),
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async getUserTransactions(userId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter(t => t.userId === userId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  async getTransaction(id: string): Promise<Transaction | undefined> {
    return this.transactions.get(id);
  }
}

export const storage = new MemStorage();
