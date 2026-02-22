import "dotenv/config";
import { db } from "./db";
import { adminUsers } from "../shared/schema";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";

async function createAdmin() {
  try {
    console.log("Creating admin user...");
    
    const username = "Admin-SYS-Phone";
    const password = "SYS-Admin-01061982";
    const hashedPassword = await bcrypt.hash(password, 10);

    // Check if admin already exists
    const existingAdmin = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.username, username))
      .limit(1);

    if (existingAdmin.length > 0) {
      console.log("Admin user already exists. Updating password...");
      
      await db
        .update(adminUsers)
        .set({ 
          password: hashedPassword
        })
        .where(eq(adminUsers.username, username));
      
      console.log("✅ Admin password updated successfully!");
    } else {
      console.log("Creating new admin user...");
      
      await db.insert(adminUsers).values({
        username: username,
        password: hashedPassword,
      });
      
      console.log("✅ Admin user created successfully!");
    }

    console.log("\nAdmin credentials:");
    console.log("Username:", username);
    console.log("Password:", password);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating admin:", error);
    process.exit(1);
  }
}

createAdmin();
