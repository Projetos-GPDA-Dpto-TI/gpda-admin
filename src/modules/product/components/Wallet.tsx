import { Product } from "@entities/Product";

type Prop = {
  product: Partial<Product>;
};

export default function Wallet({ product }: Prop) {
  return (
    <div className="flex flex-col p-4 mt-2 bg-gray-800 rounded-lg">
      <h2 className="text-2xl text-white">Carteira em breve</h2>
      <p className="text-white">{product.name}</p>
    </div>
  );
}
