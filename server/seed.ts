import { db } from "./db";
import { adminUsers } from "@shared/schema";
import { eq } from "drizzle-orm";

async function seed() {
  const existing = await db.select().from(adminUsers).where(eq(adminUsers.username, "admin"));
  
  if (existing.length === 0) {
    await db.insert(adminUsers).values({
      username: "admin",
      password: "admin123",
    });
    console.log("Default admin user created (username: admin, password: admin123)");
  } else {
    console.log("Admin user already exists");
  }
}

seed().catch(console.error);
