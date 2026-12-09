import React from "react";
import ProductHeader from "./components/ProductHeader";
import CategoryGrid from "./containers/CategoryGrid";
import { getAllCategories } from "@/app/api/inventory/inventoryService";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse aerospace consumables by category: sealants, adhesives, coatings, tapes and more, supplied with CoC and full traceability.",
};

export default async function ProductsPage() {
  const categories = await getAllCategories();

  return (
    <main className="bg-white">
      <ProductHeader />
      <CategoryGrid categories={categories} />
    </main>
  );
}