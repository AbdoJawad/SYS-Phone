import "dotenv/config";
import { db } from "./db";
import { adminUsers } from "../shared/schema";
import bcrypt from "bcryptjs";

async function checkAdmin() {
  try {
    console.log("Checking all admin users in database...\n");
    
    const admins = await db.select().from(adminUsers);
    
    if (admins.length === 0) {
      console.log("❌ No admin users found in database!");
      process.exit(1);
    }
    
    console.log(`Found ${admins.length} admin user(s):\n`);
    
    for (const admin of admins) {
      console.log("─────────────────────────────────");
      console.log("ID:", admin.id);
      console.log("Username:", admin.username);
      console.log("Password Hash:", admin.password.substring(0, 30) + "...");
      console.log("Created At:", admin.createdAt);
      
      // Test password verification
      const testPassword = "SYS-Admin-01061982";
      const isValid = await bcrypt.compare(testPassword, admin.password);
      console.log(`Password check for "${testPassword}":`, isValid ? "✅ VALID" : "❌ INVALID");
      console.log("─────────────────────────────────\n");
    }
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error checking admins:", error);
    process.exit(1);
  }
}

checkAdmin();