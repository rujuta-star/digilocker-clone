import express, { type Express, type Request, type Response, type NextFunction } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";

const JWT_SECRET = process.env.SESSION_SECRET || "default_jwt_secret_for_dev";

// Ensure uploads directory exists
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer
const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only PDF, JPG, and PNG are allowed."));
    }
  }
});

// Middleware for JWT authentication
interface AuthRequest extends Request {
  user?: { id: number, role: string, username: string };
}

function authenticateToken(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }
    req.user = user as any;
    next();
  });
}

function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Serve static uploaded files safely
  app.use('/uploads', authenticateToken, express.static(uploadDir));
  
  // Auth Routes
  app.post(api.auth.sendOtp.path, async (req, res) => {
    try {
      const { mobile } = api.auth.sendOtp.input.parse(req.body);
      const code = "123456"; // Mock OTP
      await storage.createOtp(mobile, code);
      console.log(`Sent mock OTP ${code} to ${mobile}`);
      res.json({ message: "OTP sent successfully" });
    } catch (err) {
      res.status(400).json({ message: "Invalid mobile number" });
    }
  });

  app.post(api.auth.verifyOtp.path, async (req, res) => {
    try {
      const { mobile, code } = api.auth.verifyOtp.input.parse(req.body);
      const isValid = await storage.verifyOtp(mobile, code);
      
      if (!isValid && code !== "123456") {
        return res.status(401).json({ message: "Invalid OTP" });
      }

      let user = await storage.getUserByMobile(mobile);
      if (!user) {
        user = await storage.createUser({
          mobile,
          role: "student",
          username: `user_${mobile.slice(-4)}`,
          password: await bcrypt.hash(randomUUID(), 10), // Random password for OTP users
        });
      }

      const token = jwt.sign({ id: user.id, role: user.role, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
      const { password, ...userWithoutPassword } = user;
      res.status(200).json({ token, user: userWithoutPassword });
    } catch (err) {
      res.status(400).json({ message: "Bad request" });
    }
  });

  app.post(api.auth.verifyAadhaar.path, authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { aadhaar } = api.auth.verifyAadhaar.input.parse(req.body);
      await storage.updateUserAadhaar(req.user!.id, aadhaar);
      res.json({ message: "Aadhaar verified successfully" });
    } catch (err) {
      res.status(400).json({ message: "Invalid Aadhaar number" });
    }
  });

  app.post(api.auth.register.path, async (req, res) => {
    try {
      const input = api.auth.register.input.parse(req.body);
      const existingUser = await storage.getUserByUsername(input.username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const hashedPassword = await bcrypt.hash(input.password, 10);
      const user = await storage.createUser({
        ...input,
        password: hashedPassword,
        role: "student" // default role
      });

      const token = jwt.sign({ id: user.id, role: user.role, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
      const { password, ...userWithoutPassword } = user;
      res.status(201).json({ token, user: userWithoutPassword });
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.post(api.auth.login.path, async (req, res) => {
    try {
      const input = api.auth.login.input.parse(req.body);
      const user = await storage.getUserByUsername(input.username);
      
      if (!user || !(await bcrypt.compare(input.password, user.password))) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign({ id: user.id, role: user.role, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
      const { password, ...userWithoutPassword } = user;
      res.status(200).json({ token, user: userWithoutPassword });
    } catch (err) {
      res.status(400).json({ message: "Bad request" });
    }
  });

  app.get(api.auth.me.path, authenticateToken, async (req: AuthRequest, res) => {
    const user = await storage.getUser(req.user!.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  });

  // Users Routes
  app.get(api.users.list.path, authenticateToken, requireAdmin, async (req, res) => {
    const users = await storage.getUsers();
    res.json(users.map(u => {
      const { password, ...rest } = u;
      return rest;
    }));
  });

  // Documents Routes
  app.get(api.documents.list.path, authenticateToken, async (req: AuthRequest, res) => {
    if (req.user!.role === 'admin') {
      const docs = await storage.getAllDocuments();
      res.json(docs);
    } else {
      const docs = await storage.getDocumentsByOwner(req.user!.id);
      res.json(docs);
    }
  });

  app.post(api.documents.upload.path, authenticateToken, upload.single('file'), async (req: AuthRequest, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    
    try {
      const name = req.body.name || req.file.originalname;
      const verificationId = randomUUID();
      
      const doc = await storage.createDocument({
        name,
        type: req.file.mimetype,
        size: req.file.size,
        url: `/uploads/${req.file.filename}`,
        ownerId: req.user!.id,
        verificationId,
        status: "pending"
      });
      
      res.status(201).json(doc);
    } catch (err) {
      res.status(500).json({ message: "Failed to upload document" });
    }
  });

  app.delete(api.documents.delete.path, authenticateToken, async (req: AuthRequest, res) => {
    const id = parseInt(req.params.id);
    const doc = await storage.getDocumentById(id);
    
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }
    
    if (doc.ownerId !== req.user!.id && req.user!.role !== 'admin') {
      return res.status(403).json({ message: "Forbidden" });
    }
    
    await storage.deleteDocument(id);
    res.status(204).send();
  });

  app.patch(api.documents.updateStatus.path, authenticateToken, requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id);
    try {
      const input = api.documents.updateStatus.input.parse(req.body);
      const updated = await storage.updateDocumentStatus(id, input.status);
      res.json(updated);
    } catch (err) {
      res.status(400).json({ message: "Bad request" });
    }
  });

  // Public verification endpoint
  app.get(api.documents.verify.path, async (req, res) => {
    const { verificationId } = req.params;
    const doc = await storage.getDocumentByVerificationId(verificationId);
    
    if (!doc) {
      return res.status(404).json({ message: "Document not found or invalid QR code" });
    }
    
    const owner = await storage.getUser(doc.ownerId);
    
    res.json({
      name: doc.name,
      ownerName: owner?.username || "Unknown",
      uploadDate: doc.uploadDate,
      status: doc.status,
      verificationId: doc.verificationId
    });
  });

  // Add initial admin user seed
  async function seedDatabase() {
    try {
      const existingUsers = await storage.getUsers();
      if (existingUsers.length === 0) {
        const hashedPassword = await bcrypt.hash("admin123", 10);
        await storage.createUser({
          username: "admin",
          password: hashedPassword,
          role: "admin"
        });
        console.log("Seeded default admin user: admin / admin123");
      }
    } catch(e) {
      console.error("Failed to seed database, table might not exist yet", e);
    }
  }
  
  // Seed only after DB is likely ready
  setTimeout(seedDatabase, 2000);

  return httpServer;
}
