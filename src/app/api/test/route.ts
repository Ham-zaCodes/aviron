import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST() {
  try {
    await connectDB();

    // Create test users
    const testUsers = [
      {
        name: "Test User",
        email: "test@test.com",
        password: "123456",
        role: "customer",
      },
      {
        name: "Admin User",
        email: "admin@test.com",
        password: "admin123",
        role: "admin",
      },
    ];

    // Clear existing test users
    await User.deleteMany({
      email: { $in: ["test@test.com", "admin@test.com"] },
    });

    // Create new test users
    await User.insertMany(testUsers);

    return NextResponse.json({
      message: "Test users created successfully",
      users: [
        { email: "test@test.com", password: "123456", role: "customer" },
        { email: "admin@test.com", password: "admin123", role: "admin" },
      ],
    });
  } catch (error) {
    console.error("Error creating test users:", error);
    return NextResponse.json(
      {
        message: "Error creating test users",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
