import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();
    await User.deleteMany({}); // Clear existing users

    const users = await User.create([
      {
        name: "Ali (Admin Profile)",
        email: "admin@aviron.com",
        password: "password123",
        role: "admin",
      },
      {
        name: "Hamza (Customer Profile)",
        email: "customer@aviron.com",
        password: "password123",
        role: "customer",
      },
    ]);

    return NextResponse.json({
      success: true,
      message:
        "Accounts generated! admin@aviron.com and customer@aviron.com ready.",
      users: users.map((u) => ({ name: u.name, email: u.email, role: u.role })),
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 },
    );
  }
}
