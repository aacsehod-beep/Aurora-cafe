import { NextResponse } from "next/server";

// Dummy users data
const customers = [
  {
    id: "customer-1",
    email: "demo@example.com",
    password: "demo123",
    name: "Demo Customer",
    phone: "9876543210",
  },
  {
    id: "customer-2",
    email: "user@example.com",
    password: "password123",
    name: "John Doe",
    phone: "9876543211",
  },
];

const admins = [
  {
    id: "admin-1",
    email: "admin@example.com",
    password: "admin123",
    name: "Admin",
    role: "admin",
  },
  {
    id: "admin-2",
    email: "manager@example.com",
    password: "manager123",
    name: "Manager",
    role: "manager",
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// User login
export async function POST(request: Request) {
  await delay(800);

  try {
    const body = await request.json();

    if (!body.email || !body.password) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing required fields: email, password",
        },
        { status: 400 }
      );
    }

    const userType = body.userType || "customer";

    // Find user based on type
    let user: any;
    if (userType === "admin") {
      user = admins.find((u) => u.email === body.email && u.password === body.password);
    } else {
      user = customers.find((u) => u.email === body.email && u.password === body.password);
    }

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password",
        },
        { status: 401 }
      );
    }

    // Generate token
    const token = `${userType}_${user.id}_${Date.now()}`;

    return NextResponse.json(
      {
        success: true,
        message: "Login successful",
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          userType,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Login failed",
      },
      { status: 400 }
    );
  }
}
