import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();

    const users = await User.find({}, { password: 0 }); // Exclude password from response
    const userCount = await User.countDocuments();

    return NextResponse.json({
      message: "Users in database",
      count: userCount,
      users: users.map((user) => ({
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      })),
    });
  } catch (error) {
    console.error("Error checking users:", error);
    const errorMessage =
      error instanceof Error
        ? error instanceof Error
          ? error.message
          : String(error)
        : String(error);
    return NextResponse.json(
      { message: "Error checking users", error: errorMessage },
      { status: 500 },
    );
  }
}
