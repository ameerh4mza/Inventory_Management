"use server";

import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const ProductSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.coerce.number().nonnegative("Price must be non-negative"),
  quantity: z.coerce.number().int().min(0, "Quantity must be non-negative"),
  sku: z.string().optional(),
  lowStockAt: z.coerce.number().int().min(0).optional(),
});

export async function deleteProduct(formData: FormData) {
  const user = await getCurrentUser();
  const id = String(formData.get("id") || "");

  await prisma.product.deleteMany({
    where: { id: id, userId: user.id },
  });
}

export async function createProduct(formData: FormData) {
  const user = await getCurrentUser();

  const parsed = ProductSchema.safeParse({
    name: formData.get("name"),
    price: formData.get("price"),
    quantity: formData.get("quantity"),
    sku: formData.get("sku") || undefined,
    lowStockAt: formData.get("lowStockAt") || undefined,
  });

  if (!parsed.success) {
    throw new Error("Validation failed");
  }
  const dataToCreate = {
    ...parsed.data,
    price: parsed.data.price.toString(),
    userId: user.id,
  };

  try {
    await prisma.product.create({
      data: dataToCreate,
    });
  } catch (e) {
    console.error("createProduct failed", e);
    const message = e instanceof Error ? e.message : String(e);
    throw new Error(`Failed to create product: ${message}`);
  }
  redirect("/inventory");
}
