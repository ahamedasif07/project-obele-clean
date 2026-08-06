import { NextResponse } from "next/server";
import { requireAdminSession, unauthorizedResponse } from "@/lib/admin-api";
import { listProducts, createProduct } from "@/lib/db/queries";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();
  const products = await listProducts();
  return NextResponse.json(products);
}

export async function POST(request) {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const product = await createProduct(body);
  return NextResponse.json(product, { status: 201 });
}
