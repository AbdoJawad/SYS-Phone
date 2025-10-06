import { 
  type User, type InsertUser, 
  type Appointment, type InsertAppointment,
  type AdminUser, type InsertAdminUser,
  type Product, type InsertProduct,
  type Order, type InsertOrder,
  type HeroSlide, type InsertHeroSlide
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  getAppointmentsByUserId(userId: string): Promise<Appointment[]>;
  getAppointment(id: string): Promise<Appointment | undefined>;
  getAllAppointments(): Promise<Appointment[]>;
  updateAppointment(id: string, data: Partial<Appointment>): Promise<Appointment | undefined>;
  
  getAdminUser(id: string): Promise<AdminUser | undefined>;
  getAdminUserByUsername(username: string): Promise<AdminUser | undefined>;
  createAdminUser(user: InsertAdminUser): Promise<AdminUser>;
  updateAdminPassword(id: string, newPassword: string): Promise<AdminUser | undefined>;
  
  createProduct(product: InsertProduct): Promise<Product>;
  getProduct(id: string): Promise<Product | undefined>;
  getAllProducts(): Promise<Product[]>;
  updateProduct(id: string, data: Partial<Product>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getAllOrders(): Promise<Order[]>;
  getOrdersByUserId(userId: string): Promise<Order[]>;
  updateOrder(id: string, data: Partial<Order>): Promise<Order | undefined>;
  
  createHeroSlide(slide: InsertHeroSlide): Promise<HeroSlide>;
  getHeroSlide(id: string): Promise<HeroSlide | undefined>;
  getAllHeroSlides(): Promise<HeroSlide[]>;
  getActiveHeroSlides(): Promise<HeroSlide[]>;
  updateHeroSlide(id: string, data: Partial<HeroSlide>): Promise<HeroSlide | undefined>;
  deleteHeroSlide(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private appointments: Map<string, Appointment>;
  private adminUsers: Map<string, AdminUser>;
  private products: Map<string, Product>;
  private orders: Map<string, Order>;
  private heroSlides: Map<string, HeroSlide>;

  constructor() {
    this.users = new Map();
    this.appointments = new Map();
    this.adminUsers = new Map();
    this.products = new Map();
    this.orders = new Map();
    this.heroSlides = new Map();
    
    const defaultAdminId = randomUUID();
    const defaultAdmin: AdminUser = {
      id: defaultAdminId,
      username: "admin",
      password: "admin123",
      createdAt: new Date(),
    };
    this.adminUsers.set(defaultAdminId, defaultAdmin);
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
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const id = randomUUID();
    const appointment: Appointment = {
      ...insertAppointment,
      id,
      status: insertAppointment.status || "pending",
      createdAt: new Date(),
    };
    this.appointments.set(id, appointment);
    return appointment;
  }

  async getAppointmentsByUserId(userId: string): Promise<Appointment[]> {
    return Array.from(this.appointments.values()).filter(
      (appointment) => appointment.userId === userId,
    );
  }

  async getAppointment(id: string): Promise<Appointment | undefined> {
    return this.appointments.get(id);
  }

  async getAllAppointments(): Promise<Appointment[]> {
    return Array.from(this.appointments.values());
  }

  async updateAppointment(id: string, data: Partial<Appointment>): Promise<Appointment | undefined> {
    const appointment = this.appointments.get(id);
    if (!appointment) return undefined;
    const updated = { ...appointment, ...data };
    this.appointments.set(id, updated);
    return updated;
  }

  async getAdminUser(id: string): Promise<AdminUser | undefined> {
    return this.adminUsers.get(id);
  }

  async getAdminUserByUsername(username: string): Promise<AdminUser | undefined> {
    return Array.from(this.adminUsers.values()).find(
      (user) => user.username === username,
    );
  }

  async createAdminUser(insertAdminUser: InsertAdminUser): Promise<AdminUser> {
    const id = randomUUID();
    const adminUser: AdminUser = { 
      ...insertAdminUser, 
      id,
      createdAt: new Date(),
    };
    this.adminUsers.set(id, adminUser);
    return adminUser;
  }

  async updateAdminPassword(id: string, newPassword: string): Promise<AdminUser | undefined> {
    const admin = this.adminUsers.get(id);
    if (!admin) return undefined;
    const updated = { ...admin, password: newPassword };
    this.adminUsers.set(id, updated);
    return updated;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      stock: insertProduct.stock ?? 0,
      imageUrl: insertProduct.imageUrl ?? null,
      createdAt: new Date(),
    };
    this.products.set(id, product);
    return product;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async updateProduct(id: string, data: Partial<Product>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    const updated = { ...product, ...data };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      status: insertOrder.status || "pending",
      createdAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async getOrdersByUserId(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.userId === userId,
    );
  }

  async updateOrder(id: string, data: Partial<Order>): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    const updated = { ...order, ...data };
    this.orders.set(id, updated);
    return updated;
  }

  async createHeroSlide(insertHeroSlide: InsertHeroSlide): Promise<HeroSlide> {
    const id = randomUUID();
    const heroSlide: HeroSlide = {
      ...insertHeroSlide,
      id,
      isActive: insertHeroSlide.isActive ?? true,
      createdAt: new Date(),
    };
    this.heroSlides.set(id, heroSlide);
    return heroSlide;
  }

  async getHeroSlide(id: string): Promise<HeroSlide | undefined> {
    return this.heroSlides.get(id);
  }

  async getAllHeroSlides(): Promise<HeroSlide[]> {
    return Array.from(this.heroSlides.values()).sort((a, b) => a.order - b.order);
  }

  async getActiveHeroSlides(): Promise<HeroSlide[]> {
    return Array.from(this.heroSlides.values())
      .filter(slide => slide.isActive)
      .sort((a, b) => a.order - b.order);
  }

  async updateHeroSlide(id: string, data: Partial<HeroSlide>): Promise<HeroSlide | undefined> {
    const slide = this.heroSlides.get(id);
    if (!slide) return undefined;
    const updated = { ...slide, ...data };
    this.heroSlides.set(id, updated);
    return updated;
  }

  async deleteHeroSlide(id: string): Promise<boolean> {
    return this.heroSlides.delete(id);
  }
}

export const storage = new MemStorage();
