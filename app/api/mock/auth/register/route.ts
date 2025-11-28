import { NextResponse } from "next/server";

// In-memory user storage (in real app, use database)
let registeredUsers: any[] = [
  {
    id: "customer-1",
    email: "demo@example.com",
    password: "demo123",
    name: "Demo Customer",
    phone: "9876543210",
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// User registration
export async function POST(request: Request) {
  await delay(1000);

  try {
    const body = await request.json();

    if (!body.email || !body.password || !body.name) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing required fields: email, password, name",
        },
        { status: 400 }
      );
    }

    // Check if email already exists
    if (registeredUsers.some((u) => u.email === body.email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Email already registered",
        },
        { status: 409 }
      );
    }

    // Create new user
    const newUser = {
      id: `customer-${registeredUsers.length + 1}`,
      email: body.email,
      password: body.password, // In real app, use bcrypt
      name: body.name,
      phone: body.phone || "",
    };

    registeredUsers.push(newUser);

    // Generate token
    const token = `customer_${newUser.id}_${Date.now()}`;

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful",
        token,
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          userType: "customer",
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Registration failed",
      },
      { status: 400 }
    );
  }
}
