import Link from "next/link";
import { Product } from "@entities/Product";
import { useListProductCourses } from "@services/products";

type Prop = {
  product: Partial<Product>;
};

export default function Course({ product }: Prop) {
  const { data } = useListProductCourses(product?.id);

  return (
    <div className="flex flex-col p-4 mt-2 bg-gray-800 rounded-lg">
      <div className="flex">
        <Link href={`/courses`} passHref>
          <a className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 mb-2">
            Adicionar Curso
          </a>
        </Link>
        <Link
          href={`/courses/0/edicao?product_id=${product?.id}&redirectUrl=/products/${product?.id}/view?tab=courses`}
          passHref
        >
          <a className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 mb-2">
            Criar Curso
          </a>
        </Link>
      </div>
      <div className="flex flex-col mt-6">
        {data?.map((item) => (
          <div
            key={item.id}
            className="flex flex-col w-full p-4 my-2 bg-gray-700 border-gray-500 rounded border-1"
          >
            <h3 className="text-xl text-white">{item.title}</h3>
            <p className="text-sm text-gray-300">{item.description}</p>
          </div>
        ))}
        {!data?.length && (
          <div className="flex flex-col w-full p-4 my-2 bg-gray-700 border-gray-500 rounded border-1">
            <h3 className="text-xl text-white">Nenhum curso cadastrado</h3>
            <p className="text-sm text-gray-300">
              Para adicionar um curso, clique no botão acima.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
