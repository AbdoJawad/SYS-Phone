import { 
  type User, type InsertUser, 
  type Appointment, type InsertAppointment,
  type AdminUser, type InsertAdminUser,
  type Product, type InsertProduct,
  type Order, type InsertOrder,
  type HeroSlide, type InsertHeroSlide,
  type SparePart, type InsertSparePart,
  type Review, type InsertReview,
  users, appointments, adminUsers, products, orders, heroSlides, spareParts, reviews
} from "@shared/schema";
import { db } from "./db";
import { eq, avg, count, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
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
  
  createSparePart(sparePart: InsertSparePart): Promise<SparePart>;
  getSparePart(id: string): Promise<SparePart | undefined>;
  getAllSpareParts(): Promise<SparePart[]>;
  updateSparePart(id: string, data: Partial<SparePart>): Promise<SparePart | undefined>;
  deleteSparePart(id: string): Promise<boolean>;
  
  createReview(review: InsertReview): Promise<Review>;
  getReviewsByProductId(productId: string): Promise<(Review & { user: User })[]>;
  getProductRating(productId: string): Promise<{ averageRating: number; totalReviews: number }>;
  getReviewsBySparePartId(sparePartId: string): Promise<(Review & { user: User })[]>;
  getSparePartRating(sparePartId: string): Promise<{ averageRating: number; totalReviews: number }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const [appointment] = await db
      .insert(appointments)
      .values(insertAppointment)
      .returning();
    return appointment;
  }

  async getAppointmentsByUserId(userId: string): Promise<Appointment[]> {
    return await db.select().from(appointments).where(eq(appointments.userId, userId));
  }

  async getAppointment(id: string): Promise<Appointment | undefined> {
    const [appointment] = await db.select().from(appointments).where(eq(appointments.id, id));
    return appointment || undefined;
  }

  async getAllAppointments(): Promise<Appointment[]> {
    return await db.select().from(appointments);
  }

  async updateAppointment(id: string, data: Partial<Appointment>): Promise<Appointment | undefined> {
    const [updated] = await db
      .update(appointments)
      .set(data)
      .where(eq(appointments.id, id))
      .returning();
    return updated || undefined;
  }

  async getAdminUser(id: string): Promise<AdminUser | undefined> {
    const [admin] = await db.select().from(adminUsers).where(eq(adminUsers.id, id));
    return admin || undefined;
  }

  async getAdminUserByUsername(username: string): Promise<AdminUser | undefined> {
    const [admin] = await db.select().from(adminUsers).where(eq(adminUsers.username, username));
    return admin || undefined;
  }

  async createAdminUser(insertAdminUser: InsertAdminUser): Promise<AdminUser> {
    const [admin] = await db
      .insert(adminUsers)
      .values(insertAdminUser)
      .returning();
    return admin;
  }

  async updateAdminPassword(id: string, newPassword: string): Promise<AdminUser | undefined> {
    const [updated] = await db
      .update(adminUsers)
      .set({ password: newPassword })
      .where(eq(adminUsers.id, id))
      .returning();
    return updated || undefined;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db
      .insert(products)
      .values(insertProduct)
      .returning();
    return product;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || undefined;
  }

  async getAllProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async updateProduct(id: string, data: Partial<Product>): Promise<Product | undefined> {
    const [updated] = await db
      .update(products)
      .set(data)
      .where(eq(products.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteProduct(id: string): Promise<boolean> {
    try {
      await db.delete(products).where(eq(products.id, id)).returning();
      return true;
    } catch (error) {
      console.error("Error deleting product:", error);
      return false;
    }
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db
      .insert(orders)
      .values(insertOrder)
      .returning();
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || undefined;
  }

  async getAllOrders(): Promise<Order[]> {
    return await db.select().from(orders);
  }

  async getOrdersByUserId(userId: string): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.userId, userId));
  }

  async updateOrder(id: string, data: Partial<Order>): Promise<Order | undefined> {
    const [updated] = await db
      .update(orders)
      .set(data)
      .where(eq(orders.id, id))
      .returning();
    return updated || undefined;
  }

  async createHeroSlide(insertHeroSlide: InsertHeroSlide): Promise<HeroSlide> {
    const [slide] = await db
      .insert(heroSlides)
      .values(insertHeroSlide)
      .returning();
    return slide;
  }

  async getHeroSlide(id: string): Promise<HeroSlide | undefined> {
    const [slide] = await db.select().from(heroSlides).where(eq(heroSlides.id, id));
    return slide || undefined;
  }

  async getAllHeroSlides(): Promise<HeroSlide[]> {
    return await db.select().from(heroSlides).orderBy(heroSlides.order);
  }

  async getActiveHeroSlides(): Promise<HeroSlide[]> {
    return await db.select().from(heroSlides).where(eq(heroSlides.isActive, true)).orderBy(heroSlides.order);
  }

  async updateHeroSlide(id: string, data: Partial<HeroSlide>): Promise<HeroSlide | undefined> {
    const [updated] = await db
      .update(heroSlides)
      .set(data)
      .where(eq(heroSlides.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteHeroSlide(id: string): Promise<boolean> {
    try {
      await db.delete(heroSlides).where(eq(heroSlides.id, id)).returning();
      return true;
    } catch (error) {
      console.error("Error deleting hero slide:", error);
      return false;
    }
  }

  async createSparePart(insertSparePart: InsertSparePart): Promise<SparePart> {
    const [sparePart] = await db
      .insert(spareParts)
      .values(insertSparePart)
      .returning();
    return sparePart;
  }

  async getSparePart(id: string): Promise<SparePart | undefined> {
    const [sparePart] = await db.select().from(spareParts).where(eq(spareParts.id, id));
    return sparePart || undefined;
  }

  async getAllSpareParts(): Promise<SparePart[]> {
    return await db.select().from(spareParts);
  }

  async updateSparePart(id: string, data: Partial<SparePart>): Promise<SparePart | undefined> {
    const [updated] = await db
      .update(spareParts)
      .set(data)
      .where(eq(spareParts.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteSparePart(id: string): Promise<boolean> {
    try {
      const result = await db.delete(spareParts).where(eq(spareParts.id, id)).returning();
      // Always return true because if the query executes without error, it means success
      // Even if no rows were affected (item already deleted), we consider it a success
      return true;
    } catch (error) {
      console.error("Error deleting spare part:", error);
      return false;
    }
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const [review] = await db
      .insert(reviews)
      .values(insertReview)
      .returning();
    return review;
  }

  async getReviewsByProductId(productId: string): Promise<(Review & { user: User })[]> {
    const result = await db
      .select({
        review: reviews,
        user: users,
      })
      .from(reviews)
      .innerJoin(users, eq(reviews.userId, users.id))
      .where(eq(reviews.productId, productId))
      .orderBy(desc(reviews.createdAt));

    return result.map(r => ({
      ...r.review,
      user: r.user,
    }));
  }

  async getProductRating(productId: string): Promise<{ averageRating: number; totalReviews: number }> {
    const [result] = await db
      .select({
        averageRating: avg(reviews.rating),
        totalReviews: count(reviews.id),
      })
      .from(reviews)
      .where(eq(reviews.productId, productId));

    return {
      averageRating: result.averageRating ? parseFloat(result.averageRating) : 0,
      totalReviews: result.totalReviews ? Number(result.totalReviews) : 0,
    };
  }

  async getReviewsBySparePartId(sparePartId: string): Promise<(Review & { user: User })[]> {
    const result = await db
      .select({
        review: reviews,
        user: users,
      })
      .from(reviews)
      .innerJoin(users, eq(reviews.userId, users.id))
      .where(eq(reviews.sparePartId, sparePartId))
      .orderBy(desc(reviews.createdAt));

    return result.map(r => ({
      ...r.review,
      user: r.user,
    }));
  }

  async getSparePartRating(sparePartId: string): Promise<{ averageRating: number; totalReviews: number }> {
    const [result] = await db
      .select({
        averageRating: avg(reviews.rating),
        totalReviews: count(reviews.id),
      })
      .from(reviews)
      .where(eq(reviews.sparePartId, sparePartId));

    return {
      averageRating: result.averageRating ? parseFloat(result.averageRating) : 0,
      totalReviews: result.totalReviews ? Number(result.totalReviews) : 0,
    };
  }
}

export const storage = new DatabaseStorage();
