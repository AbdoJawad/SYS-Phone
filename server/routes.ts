import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcryptjs";
import { 
  insertAppointmentSchema, 
  insertAdminUserSchema,
  insertUserSchema,
  insertProductSchema,
  insertOrderSchema,
  insertHeroSlideSchema,
  insertSparePartSchema,
  insertReviewSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {

  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { email, password, firstName, lastName } = req.body;
      
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ error: "Adresse e-mail déjà utilisée" });
      }

      const username = email.split('@')[0];
      
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({
        username,
        email,
        firstName,
        lastName,
        password: hashedPassword,
      });
      req.session.userId = user.id;
      res.json({ 
        id: user.id, 
        username: user.username, 
        email: user.email, 
        firstName: user.firstName, 
        lastName: user.lastName 
      });
    } catch (error) {
      console.error('Signup error:', error);
      res.status(400).json({ error: "Échec de l'inscription" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        return res.status(401).json({ error: "Identifiants invalides" });
      }

      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({ error: "Identifiants invalides" });
      }
      
      req.session.userId = user.id;
      res.json({ 
        id: user.id, 
        username: user.username, 
        email: user.email, 
        firstName: user.firstName, 
        lastName: user.lastName 
      });
    } catch (error) {
      res.status(500).json({ error: "Échec de la connexion" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Échec de la déconnexion" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/auth/user", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Non authentifié" });
    }
    
    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    
    res.json({ 
      id: user.id, 
      username: user.username, 
      email: user.email, 
      firstName: user.firstName, 
      lastName: user.lastName 
    });
  });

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

  app.put("/api/appointments/:id/request-modification", async (req, res) => {
    try {
      const { id } = req.params;
      const { modificationRequest } = req.body;
      
      const updated = await storage.updateAppointment(id, {
        modificationRequest,
        modificationStatus: "pending"
      });
      
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to request modification" });
    }
  });

  app.put("/api/appointments/:id/request-cancellation", async (req, res) => {
    try {
      const { id } = req.params;
      
      const updated = await storage.updateAppointment(id, {
        cancellationRequested: true,
        cancellationStatus: "pending"
      });
      
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to request cancellation" });
    }
  });

  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const admin = await storage.getAdminUserByUsername(username);
      
      if (!admin) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      const isValidPassword = await bcrypt.compare(password, admin.password);
      if (!isValidPassword) {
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

  app.put("/api/admin/appointments/:id/approve-modification", async (req, res) => {
    try {
      const { id } = req.params;
      const updated = await storage.updateAppointment(id, {
        modificationStatus: "approved",
      });
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to approve modification" });
    }
  });

  app.put("/api/admin/appointments/:id/reject-modification", async (req, res) => {
    try {
      const { id } = req.params;
      const updated = await storage.updateAppointment(id, {
        modificationRequest: null,
        modificationStatus: "rejected",
      });
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to reject modification" });
    }
  });

  app.put("/api/admin/appointments/:id/approve-cancellation", async (req, res) => {
    try {
      const { id } = req.params;
      const updated = await storage.updateAppointment(id, {
        cancellationStatus: "approved",
        status: "cancelled",
      });
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to approve cancellation" });
    }
  });

  app.put("/api/admin/appointments/:id/reject-cancellation", async (req, res) => {
    try {
      const { id } = req.params;
      const updated = await storage.updateAppointment(id, {
        cancellationRequested: false,
        cancellationStatus: "rejected",
      });
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to reject cancellation" });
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
      // Convert numeric fields to strings for decimal columns
      const dataToValidate = {
        ...req.body,
        price: String(req.body.price),
        originalPrice: req.body.originalPrice ? String(req.body.originalPrice) : undefined,
      };
      
      const validatedData = insertProductSchema.parse(dataToValidate);
      const product = await storage.createProduct(validatedData);
      res.json(product);
    } catch (error) {
      console.error("Product validation error:", error);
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
      // Convert numeric fields to strings for decimal columns
      const dataToUpdate = {
        ...req.body,
        price: req.body.price ? String(req.body.price) : undefined,
        originalPrice: req.body.originalPrice ? String(req.body.originalPrice) : undefined,
      };
      
      const updated = await storage.updateProduct(req.params.id, dataToUpdate);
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

  app.post("/api/products/:id/reviews", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Vous devez être connecté pour laisser un avis" });
    }

    try {
      const validatedData = insertReviewSchema.parse({
        ...req.body,
        productId: req.params.id,
        userId: req.session.userId,
      });
      const review = await storage.createReview(validatedData);
      res.json(review);
    } catch (error) {
      res.status(400).json({ error: "Données d'avis invalides" });
    }
  });

  app.get("/api/products/:id/reviews", async (req, res) => {
    try {
      const reviews = await storage.getReviewsByProductId(req.params.id);
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ error: "Échec de la récupération des avis" });
    }
  });

  app.get("/api/products/:id/rating", async (req, res) => {
    try {
      const rating = await storage.getProductRating(req.params.id);
      res.json(rating);
    } catch (error) {
      res.status(500).json({ error: "Échec de la récupération de la note" });
    }
  });

  app.post("/api/spare-parts/:id/reviews", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Vous devez être connecté pour laisser un avis" });
    }

    try {
      const validatedData = insertReviewSchema.parse({
        ...req.body,
        sparePartId: req.params.id,
        itemType: "spare_part",
        userId: req.session.userId,
      });
      const review = await storage.createReview(validatedData);
      res.json(review);
    } catch (error) {
      res.status(400).json({ error: "Données d'avis invalides" });
    }
  });

  app.get("/api/spare-parts/:id/reviews", async (req, res) => {
    try {
      const reviews = await storage.getReviewsBySparePartId(req.params.id);
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ error: "Échec de la récupération des avis" });
    }
  });

  app.get("/api/spare-parts/:id/rating", async (req, res) => {
    try {
      const rating = await storage.getSparePartRating(req.params.id);
      res.json(rating);
    } catch (error) {
      res.status(500).json({ error: "Échec de la récupération de la note" });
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

  app.post("/api/admin/spare-parts", async (req, res) => {
    try {
      console.log("Received spare part data:", req.body);
      
      // Convert numeric fields to strings for decimal columns
      const dataToValidate = {
        ...req.body,
        price: String(req.body.price),
        originalPrice: req.body.originalPrice ? String(req.body.originalPrice) : undefined,
      };
      
      const validatedData = insertSparePartSchema.parse(dataToValidate);
      const sparePart = await storage.createSparePart(validatedData);
      res.json(sparePart);
    } catch (error) {
      console.error("Spare part validation error:", error);
      if (error instanceof Error) {
        res.status(400).json({ error: "Invalid spare part data", details: error.message });
      } else {
        res.status(400).json({ error: "Invalid spare part data" });
      }
    }
  });

  app.get("/api/admin/spare-parts", async (req, res) => {
    try {
      const spareParts = await storage.getAllSpareParts();
      res.json(spareParts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch spare parts" });
    }
  });

  app.get("/api/spare-parts", async (req, res) => {
    try {
      const spareParts = await storage.getAllSpareParts();
      res.json(spareParts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch spare parts" });
    }
  });

  app.get("/api/spare-parts/:id", async (req, res) => {
    try {
      const sparePart = await storage.getSparePart(req.params.id);
      if (!sparePart) {
        return res.status(404).json({ error: "Spare part not found" });
      }
      res.json(sparePart);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch spare part" });
    }
  });

  app.patch("/api/admin/spare-parts/:id", async (req, res) => {
    try {
      // Convert numeric fields to strings for decimal columns
      const dataToUpdate = {
        ...req.body,
        price: req.body.price ? String(req.body.price) : undefined,
        originalPrice: req.body.originalPrice ? String(req.body.originalPrice) : undefined,
      };
      
      const updated = await storage.updateSparePart(req.params.id, dataToUpdate);
      if (!updated) {
        return res.status(404).json({ error: "Spare part not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Failed to update spare part" });
    }
  });

  app.delete("/api/admin/spare-parts/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSparePart(req.params.id);
      if (!deleted) {
        return res.status(500).json({ error: "Failed to delete spare part" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Delete error:", error);
      res.status(400).json({ error: "Failed to delete spare part" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
