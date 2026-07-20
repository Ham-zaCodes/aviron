import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import mongoose from "mongoose";

export async function GET() {
  try {
    await connectDB();

    const db = mongoose.connection.db;
    if (!db) {
      throw new Error("MongoDB connection is not established.");
    }
    const collection = db.collection("products");

    // List all current indexes
    const indexes = await collection.indexes();
    console.log("Current indexes:", indexes);

    // Drop the bad slug index
    try {
      await collection.dropIndex("slug_1");
      console.log("✅ Dropped slug_1 index");
    } catch (e: any) {
      console.log("⚠️ slug_1 index not found or already dropped:", e.message);
    }

    // Confirm remaining indexes
    const remainingIndexes = await collection.indexes();
    console.log("Remaining indexes:", remainingIndexes);

    return NextResponse.json({
      success: true,
      message: "slug_1 index dropped successfully",
      remainingIndexes,
    });
  } catch (error: any) {
    console.error(
      "❌ Fix index error:",
      error instanceof Error ? error.message : String(error),
    );
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 },
    );
  }
}
