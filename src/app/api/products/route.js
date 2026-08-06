import { NextResponse } from "next/server";
import { listProducts, createProduct } from "@/lib/db/queries";

export async function GET() {
  const products = await listProducts({ activeOnly: true });
  return NextResponse.json(products);
}
