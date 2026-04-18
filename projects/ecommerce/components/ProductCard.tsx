import Link from "next/link";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
};

export default function ProductCard({
  id,
  name,
  price,
}: ProductCardProps) {
  return (
    <Link
      href={`/product/${id}`}
      className="block bg-white rounded-xl shadow-sm hover:shadow-md transition p-6"
    >
      <h2 className="text-lg font-semibold">{name}</h2>
      <p className="mt-2 text-gray-600">${price.toFixed(2)}</p>
    </Link>
  );
}