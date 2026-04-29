import { ProductType } from "./products-types";

export const products: ProductType[] = Array.from({ length: 200 }).map(
  (_, i) => ({
    id: i,
    name: `상품 ${i}`,
    price: Math.floor(Math.random() * 10000),
    image: `https://picsum.photos/seed/${i}/600/600`,
  }),
);
