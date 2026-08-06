import { NextResponse } from "next/server";
import { requireAdminSession, unauthorizedResponse } from "@/lib/admin-api";
import {
  getProductById,
  updateProduct,
  deleteProduct,
  getFoodLegalByProductId,
  upsertFoodLegal,
} from "@/lib/db/queries";

export async function GET(_request, { params }) {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await params;
  const product = await getProductById(id);
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const food = await getFoodLegalByProductId(id);
  return NextResponse.json({ product, food });
}

export async function PATCH(request, { params }) {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await params;
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  try {
    const { food, ...productData } = body;
    const product = await updateProduct(id, productData);
    if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });

    if (food) {
      await upsertFoodLegal(id, { ...food, name: food.name ?? product.title });
    }

    return NextResponse.json({ product });
  } catch (err) {
    console.error("Error updating product:", err);
    return NextResponse.json({ error: err.message || "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  try {
    const { id } = await params;
    await deleteProduct(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error deleting product:", err);
    return NextResponse.json({ error: err.message || "Failed to delete product" }, { status: 500 });
  }
}
