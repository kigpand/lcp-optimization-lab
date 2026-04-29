/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { products as mock } from "./mock";
import ProductList from "./ProductList";
import ProductsFilter from "./ProductsFilter";
import { ProductType } from "./products-types";

export default function Page() {
  const [products, setProducts] = useState<ProductType[]>([]);

  useEffect(() => {
    setTimeout(() => {
      setProducts(mock);
    }, 1500);
  }, []);

  return (
    <main>
      <img
        alt="img"
        src="https://picsum.photos/1200/600"
        style={{ width: "100%" }}
      />

      <ProductsFilter />

      <ProductList products={products} />
    </main>
  );
}
