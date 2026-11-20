import ProductCard, { ProductProps } from "./ProductCard";

export default function ProductGrid({ products }: { products: ProductProps[] }) {
  if (!products || products.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {products.map((product, index) => (
        <ProductCard key={product.id || product._id || index} product={product} />
      ))}
    </div>
  );
}