import "dotenv/config";
import { db } from "./db";
import { spareParts } from "../shared/schema";

async function checkSpareParts() {
  try {
    console.log("Fetching all spare parts...\n");
    
    const allParts = await db.select().from(spareParts);
    
    console.log(`Found ${allParts.length} spare part(s):\n`);
    
    for (const part of allParts) {
      console.log("─────────────────────────────────");
      console.log("ID:", part.id);
      console.log("Name:", part.name);
      console.log("Category:", part.category);
      console.log("Type:", part.type);
      console.log("Price:", part.price);
      console.log("Stock:", part.stockQuantity);
      console.log("─────────────────────────────────\n");
    }
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error checking spare parts:", error);
    process.exit(1);
  }
}

checkSpareParts();