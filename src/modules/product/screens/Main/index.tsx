import Image from "next/image";
import Link from "next/link";
import { useToast } from "@global-stores/useToast";
import { queryClient } from "@global-libs/react-query";
import {
  useListProducts,
  usePublishProduct,
  useUnPublishProduct,
  useDeleteProduct,
} from "@services/products";
import { keyListProducts } from "@services/products/keys";
import { IMAGE_URL } from "@configs/environment";

const Products = () => {
  const { data } = useListProducts();
  const setIsToastShown = useToast((state) => state.setToast);
  const setToastInfo = useToast((state) => state.setToastInfo);

  const getDate = (date) => {
    if (!date) {
      return ``;
    }

    return new Date(date).toLocaleDateString(`pt-BR`, {
      hour: `2-digit`,
      minute: `2-digit`,
      year: `numeric`,
      month: `2-digit`,
      day: `2-digit`,
    });
  };

  const { mutate: mutatePublish } = usePublishProduct({
    onSuccess: async () => {
      setToastInfo({
        id: `products`,
        title: `success`,
        message: `Publicado com sucesso`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
      await queryClient.invalidateQueries(keyListProducts(), {
        active: true,
      });
      console.log(`sucesso`);
    },
    onError: (err) => {
      console.log(`error: `, err);
      setToastInfo({
        id: `products`,
        title: `error`,
        message: `Ocorreu um erro`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
    },
  });

  const { mutate: mutateUnpublish } = useUnPublishProduct({
    onSuccess: async () => {
      console.log(`sucesso`);
      setToastInfo({
        id: `products`,
        title: `success`,
        message: `Despublicado com sucesso`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
      await queryClient.invalidateQueries(keyListProducts(), {
        active: true,
      });
    },
    onError: () => {
      console.log(`error`);
      setToastInfo({
        id: `products`,
        title: `error`,
        message: `Ocorreu um erro`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
    },
  });

  const { mutate: mutateDelete } = useDeleteProduct({
    onSuccess: async () => {
      console.log(`sucesso`);
      setToastInfo({
        id: `products`,
        title: `success`,
        message: `Deletado com sucesso`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
      await queryClient.invalidateQueries(keyListProducts(), {
        active: true,
      });
    },
    onError: () => {
      console.log(`error`);
      setToastInfo({
        id: `products`,
        title: `error`,
        message: `Ocorreu um erro`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
    },
  });

  const formatType = (type) => {
    switch (type) {
      case 1:
        return `Combo`;
      case 2:
        return `Curso`;
      case 3:
        return `Alerta`;
    }
  };

  return (
    <div className="container relative flex flex-col justify-center px-4 mx-auto mt-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl text-white">Produto</h1>
        <Link href={`/products/0`} passHref>
          <a className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
            Criar Produto
          </a>
        </Link>
      </div>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-400">
          <thead className="text-xs text-gray-400 bg-gray-700">
            <tr>
              <th scope="col" className="px-4 py-3">
                Imagem
              </th>
              <th scope="col" className="px-4 py-3">
                ID
              </th>
              <th scope="col" className="px-4 py-3">
                Criado em
              </th>
              <th scope="col" className="px-4 py-3">
                Nome
              </th>
              <th scope="col" className="px-4 py-3">
                Preço
              </th>
              <th scope="col" className="px-4 py-3">
                Tipo
              </th>
              <th scope="col" className="px-4 py-3">
                Modulos
              </th>
              <th scope="col" className="px-4 py-3">
                Publico em
              </th>
              <th scope="col" className="px-2 py-3">
                <span className="sr-only">Açōes</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {data?.map((product) => (
              <tr key={product.id} className="bg-gray-800 border-gray-700">
                <td className="px-4 py-4 text-white">
                  {product?.image ? (
                    <Image
                      src={`${IMAGE_URL}/${product?.image}/public`}
                      alt={product.name}
                      className="object-cover w-full h-full"
                      width={80}
                      height={80}
                    />
                  ) : (
                    `-`
                  )}
                </td>
                <td className="px-4 py-4 text-white">{product.id}</td>
                <td className="px-4 py-4 text-white">
                  {getDate(product.created_at)}
                </td>
                <td className="px-4 py-4 text-white">{product.name}</td>
                <td className="px-4 py-4 text-white">{product.price}</td>
                <td className="px-4 py-4 text-white">
                  {formatType(product.type)}
                </td>
                <td className="px-4 py-4 text-white">
                  {product.type === 1 ? (
                    <div className="flex flex-col">
                      <span>
                        Tem Primeiro Passos:{` `}
                        {product.has_first_steps ? `Sim` : `Não`}
                      </span>
                      <span>
                        Tem Relatório: {product.has_report ? `Sim` : `Não`}
                      </span>
                      <span>
                        Tem Carteira: {product.has_wallet ? `Sim` : `Não`}
                      </span>
                      <span>
                        Tem Curso: {product.has_course ? `Sim` : `Não`}
                      </span>
                      <span>Tem Q&A: {product.has_qa ? `Sim` : `Não`}</span>
                    </div>
                  ) : (
                    `-`
                  )}
                </td>
                <td className="px-4 py-4 text-white">
                  {getDate(product.published_at)}
                </td>
                <td className="px-2 py-4 text-right text-white">
                  <div className="flex items-center justify-center space-x-4">
                    <Link href={`/products/${product.id}/view`} passHref>
                      <a className="px-4 py-2 text-sm font-medium text-white bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-gray-700 hover:border-gray-600 focus:ring-gray-700">
                        Detalhe
                      </a>
                    </Link>
                    <Link href={`/products/${product.id}`} passHref>
                      <a className="px-4 py-2 text-sm font-medium text-white bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-gray-700 hover:border-gray-600 focus:ring-gray-700">
                        Editar
                      </a>
                    </Link>
                    {product.published_at ? (
                      <button
                        onClick={() => mutateUnpublish(product.id)}
                        type="button"
                        className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-green-700 focus:ring-green-800"
                      >
                        Despublicar
                      </button>
                    ) : (
                      <button
                        onClick={() => mutatePublish(product.id)}
                        type="button"
                        className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-green-700 focus:ring-green-800"
                      >
                        Publicar
                      </button>
                    )}
                    <button
                      onClick={() => mutateDelete(product)}
                      type="button"
                      className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-red-700 focus:ring-red-900"
                    >
                      Deletar
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {data?.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-4 text-xl text-center text-white"
                >
                  Nenhum registro encontrado
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Products;
