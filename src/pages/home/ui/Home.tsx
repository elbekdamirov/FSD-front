import { useFetchProduct } from "@/entities/product";
import { Category } from "@/widgets/categories";
import { Hero } from "@/widgets/hero";
import { ProductList } from "@/widgets/product-list";
import { Seeds } from "@/widgets/seeds";
import { memo } from "react";

export const Home = memo(() => {
  const { data } = useFetchProduct();
  return (
    <div>
      <Hero />
      <Seeds />
      <Category />
      <ProductList data={data?.products} />
    </div>
  );
});
