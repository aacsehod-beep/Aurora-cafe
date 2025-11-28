import { NextResponse } from "next/server";

// Dummy menu data
const menuItems = [
  {
    id: 1,
    name: "Espresso",
    category: "Coffee",
    price: 3.5,
    description: "Classic double shot espresso",
    image: "/menu/espresso.jpg",
    available: true,
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Coffee",
    price: 4.5,
    description: "Espresso with steamed milk and foam",
    image: "/menu/cappuccino.jpg",
    available: true,
  },
  {
    id: 3,
    name: "Latte",
    category: "Coffee",
    price: 4.75,
    description: "Smooth espresso with silky milk",
    image: "/menu/latte.jpg",
    available: true,
  },
  {
    id: 4,
    name: "Americano",
    category: "Coffee",
    price: 3.75,
    description: "Espresso diluted with hot water",
    image: "/menu/americano.jpg",
    available: true,
  },
  {
    id: 5,
    name: "Croissant",
    category: "Pastry",
    price: 3.0,
    description: "Buttery, flaky French pastry",
    image: "/menu/croissant.jpg",
    available: true,
  },
  {
    id: 6,
    name: "Blueberry Muffin",
    category: "Pastry",
    price: 3.5,
    description: "Fresh blueberry muffin",
    image: "/menu/muffin.jpg",
    available: true,
  },
  {
    id: 7,
    name: "Iced Coffee",
    category: "Cold Drinks",
    price: 4.0,
    description: "Chilled espresso with ice",
    image: "/menu/iced-coffee.jpg",
    available: true,
  },
  {
    id: 8,
    name: "Chai Tea Latte",
    category: "Tea",
    price: 4.5,
    description: "Spiced chai with steamed milk",
    image: "/menu/chai-latte.jpg",
    available: true,
  },
];

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET() {
  await delay(800);

  return NextResponse.json(
    {
      status: "success",
      message: "Menu items retrieved successfully",
      data: menuItems,
      count: menuItems.length,
    },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  await delay(500);

  try {
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.category || !body.price) {
      return NextResponse.json(
        {
          status: "error",
          message: "Missing required fields: name, category, price",
        },
        { status: 400 }
      );
    }

    // Create new menu item
    const newItem = {
      id: menuItems.length + 1,
      ...body,
      available: body.available !== false,
    };

    menuItems.push(newItem);

    return NextResponse.json(
      {
        status: "success",
        message: "Menu item created successfully",
        data: newItem,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to create menu item",
      },
      { status: 400 }
    );
  }
}
