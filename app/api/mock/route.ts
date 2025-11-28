import { NextResponse } from "next/server";

export async function GET() {
  // Mock data for testing
  const mockData = {
    status: "success",
    message: "Mock API endpoint",
    data: {
      items: [],
      orders: [],
    },
  };

  return NextResponse.json(mockData);
}

export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json(
    {
      status: "success",
      message: "Mock POST received",
      received: body,
    },
    { status: 201 }
  );
}
