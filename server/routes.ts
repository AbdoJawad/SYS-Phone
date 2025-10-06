import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertAppointmentSchema, 
  insertAdminUserSchema,
  insertProductSchema,
  insertOrderSchema,
  insertHeroSlideSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {

  app.post("/api/appointments", async (req, res) => {
    try {
      const validatedData = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.createAppointment(validatedData);
      res.json(appointment);
    } catch (error) {
      res.status(400).json({ error: "Invalid appointment data" });
    }
  });

  app.get("/api/appointments/user/:userId", async (req, res) => {
    try {
      const appointments = await storage.getAppointmentsByUserId(req.params.userId);
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch appointments" });
    }
  });

  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const admin = await storage.getAdminUserByUsername(username);
      
      if (!admin || admin.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      res.json({ id: admin.id, username: admin.username });
    } catch (error) {
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/admin/register", async (req, res) => {
    try {
      const validatedData = insertAdminUserSchema.parse(req.body);
      const admin = await storage.createAdminUser(validatedData);
      res.json({ id: admin.id, username: admin.username });
    } catch (error) {
      res.status(400).json({ error: "Registration failed" });
    }
  });

  app.patch("/api/admin/password", async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const adminId = req.body.adminId || req.headers['x-admin-id'];
      
      if (!adminId) {
        return res.status(401).json({ error: "Non autorisé" });
      }

      const admin = await storage.getAdminUser(adminId as string);
      
      if (!admin || admin.password !== currentPassword) {
        return res.status(401).json({ error: "Mot de passe actuel incorrect" });
      }

      const updated = await storage.updateAdminPassword(admin.id, newPassword);
      res.json({ success: true, username: updated?.username });
    } catch (error) {
      res.status(500).json({ error: "Échec de la mise à jour du mot de passe" });
    }
  });

  app.get("/api/admin/appointments", async (req, res) => {
    try {
      const appointments = await storage.getAllAppointments();
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch appointments" });
    }
  });

  app.patch("/api/admin/appointments/:id", async (req, res) => {
    try {
      const updated = await storage.updateAppointment(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: "Appointment not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Failed to update appointment" });
    }
  });

  app.post("/api/admin/products", async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      res.json(product);
    } catch (error) {
      res.status(400).json({ error: "Invalid product data" });
    }
  });

  app.get("/api/admin/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.patch("/api/admin/products/:id", async (req, res) => {
    try {
      const updated = await storage.updateProduct(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Failed to update product" });
    }
  });

  app.delete("/api/admin/products/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: "Failed to delete product" });
    }
  });

  app.get("/api/admin/orders", async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  app.patch("/api/admin/orders/:id", async (req, res) => {
    try {
      const updated = await storage.updateOrder(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Failed to update order" });
    }
  });

  app.post("/api/admin/hero-slides", async (req, res) => {
    try {
      const validatedData = insertHeroSlideSchema.parse(req.body);
      const slide = await storage.createHeroSlide(validatedData);
      res.json(slide);
    } catch (error) {
      res.status(400).json({ error: "Invalid slide data" });
    }
  });

  app.get("/api/admin/hero-slides", async (req, res) => {
    try {
      const slides = await storage.getAllHeroSlides();
      res.json(slides);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch slides" });
    }
  });

  app.get("/api/hero-slides", async (req, res) => {
    try {
      const slides = await storage.getActiveHeroSlides();
      res.json(slides);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch slides" });
    }
  });

  app.patch("/api/admin/hero-slides/:id", async (req, res) => {
    try {
      const updated = await storage.updateHeroSlide(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: "Slide not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Failed to update slide" });
    }
  });

  app.delete("/api/admin/hero-slides/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteHeroSlide(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Slide not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: "Failed to delete slide" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
