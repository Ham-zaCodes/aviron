import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    let query: any = {};

    if (category && category !== "All") {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    console.error("❌ GET /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    // ✅ Log exactly what is being sent
    console.log("📦 Product POST body received:", body);

    // ✅ Validate required fields manually before hitting Mongoose
    const requiredFields = [
      "name",
      "description",
      "price",
      "category",
      "image",
    ];
    const missingFields = requiredFields.filter(
      (field) => !body[field] || body[field] === "",
    );

    if (missingFields.length > 0) {
      console.error("❌ Missing fields:", missingFields);
      return NextResponse.json(
        { error: `Missing required fields: ${missingFields.join(", ")}` },
        { status: 400 },
      );
    }

    const newProduct = await Product.create(body);
    console.log("✅ Product created:", newProduct._id);
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error: any) {
    // ✅ Log the FULL error
    console.error(
      "❌ POST /api/products error:",
      error instanceof Error ? error.message : String(error),
    );
    console.error("❌ Full error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : String(error) || "Failed to create product",
      },
      { status: 500 },
    );
  }
}
