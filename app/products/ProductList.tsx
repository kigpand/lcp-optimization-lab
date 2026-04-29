/* eslint-disable @next/next/no-img-element */
import { ProductType } from "./products-types";

type Props = {
  products: ProductType[];
};

export default function ProductList({ products }: Props) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
      {products.map((p) => (
        <div key={p.id}>
          <img src={p.image} width={200} height={200} alt="img" />
          <p>{p.name}</p>
          <p>{p.price}</p>
        </div>
      ))}
    </div>
  );
}
