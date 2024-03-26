import { useEffect, useReducer } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useToast } from "@global-stores/useToast";
import { queryClient } from "@global-libs/react-query";
import {
  useDeleteArticle,
  useListArticles,
  usePublishArticle,
  useUnPublishArticle,
} from "@services/articles";
import { keyListArticles } from "@services/articles/keys";

const Articles = () => {
  const router = useRouter();
  const [filterValues, setFilterValues] = useReducer(
    (state, newState) => ({ ...state, ...newState }),
    {
      section: ``,
    }
  );

  const { data } = useListArticles(filterValues);
  const setIsToastShown = useToast((state) => state.setToast);
  const setToastInfo = useToast((state) => state.setToastInfo);

  useEffect(() => {
    if (router?.query?.type) {
      setFilterValues({ type: router?.query?.type });
    }
  }, [router.query]);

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

  const { mutate: mutatePublish } = usePublishArticle({
    onSuccess: async () => {
      setToastInfo({
        id: `articles`,
        title: `success`,
        message: `Publicado com sucesso`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
      await queryClient.invalidateQueries(keyListArticles(), {
        active: true,
      });
      console.log(`sucesso`);
    },
    onError: (err) => {
      console.log(`error: `, err);
      setToastInfo({
        id: `articles`,
        title: `error`,
        message: `Ocorreu um erro`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
    },
  });

  const { mutate: mutateUnpublish } = useUnPublishArticle({
    onSuccess: async () => {
      console.log(`sucesso`);
      setToastInfo({
        id: `articles`,
        title: `success`,
        message: `Despublicado com sucesso`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
      await queryClient.invalidateQueries(keyListArticles(), {
        active: true,
      });
    },
    onError: () => {
      console.log(`error`);
      setToastInfo({
        id: `articles`,
        title: `error`,
        message: `Ocorreu um erro`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
    },
  });

  const { mutate: mutateDelete } = useDeleteArticle({
    onSuccess: async () => {
      console.log(`sucesso`);
      setToastInfo({
        id: `articles`,
        title: `success`,
        message: `Deletado com sucesso`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
      await queryClient.invalidateQueries(keyListArticles(), {
        active: true,
      });
    },
    onError: () => {
      console.log(`error`);
      setToastInfo({
        id: `articles`,
        title: `error`,
        message: `Ocorreu um erro`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
    },
  });

  const getArticleSection = (section) => {
    switch (section) {
      case 1:
        return `Default`;
      case 2:
        return `Popular`;
      case 3:
        return `HighLight`;
    }
  };

  const onFilter = (e) => {
    const { name, value } = e.target;
    setFilterValues({ [name]: value });
  };

  return (
    <div className="container relative flex flex-col justify-center px-4 mx-auto mt-10 mb-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl text-white">Notícias</h1>
        <Link href={`/articles/0`} passHref>
          <a className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
            Criar Notícia
          </a>
        </Link>
      </div>
      <div className="flex mb-2">
        <div className="flex flex-col">
          <h2 className="mb-2 text-white">Seção</h2>
          <div className="flex items-center">
            <select
              name="section"
              onChange={onFilter}
              value={filterValues.section}
              className="bg-white rounded-lg text-sm px-5 py-2.5 mr-2 mb-2"
            >
              <option value="" selected>
                Selecionar...
              </option>
              <option value="1">Default</option>
              <option value="2">Popular</option>
              <option value="3">HighLight</option>
            </select>
          </div>
        </div>
      </div>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-400">
          <thead className="text-xs text-gray-400 bg-gray-700">
            <tr>
              <th scope="col" className="px-4 py-3">
                Slug (URL)
              </th>
              <th scope="col" className="px-4 py-3">
                Criado em
              </th>
              <th scope="col" className="px-4 py-3">
                Título
              </th>
              <th scope="col" className="px-4 py-3">
                Publicado
              </th>
              <th scope="col" className="px-4 py-3">
                Seção
              </th>
              <th scope="col" className="px-4 py-3">
                Categoria
              </th>
              <th scope="col" className="px-4 py-3">
                Author
              </th>
              <th scope="col" className="px-2 py-3">
                <span className="sr-only">Açōes</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {data?.map((item) => (
              <tr key={item?.id} className="bg-gray-800 border-gray-700">
                <td className="px-4 py-4 text-white">{item?.slug}</td>
                <td className="px-4 py-4 text-white">
                  {getDate(item?.created_at)}
                </td>
                <td className="px-4 py-4 text-white">{item?.title}</td>
                <td className="px-4 py-4 text-white">
                  {getDate(item?.published_at)}
                </td>
                <td className="px-4 py-4 text-white">
                  {getArticleSection(item?.section)}
                </td>
                <td className="px-4 py-4 text-white">{item?.category?.name}</td>
                <td className="px-4 py-4 text-white">{item?.author?.name}</td>
                <td className="px-2 py-4 text-right text-white">
                  <div className="flex items-center justify-center space-x-4">
                    <Link href={`/articles/${item?.id}`} passHref>
                      <a className="px-4 py-2 text-sm font-medium text-white bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-gray-700 hover:border-gray-600 focus:ring-gray-700">
                        Editar
                      </a>
                    </Link>
                    {item?.published_at ? (
                      <button
                        onClick={() => mutateUnpublish(item.id)}
                        type="button"
                        className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-green-700 focus:ring-green-800"
                      >
                        Despublicar
                      </button>
                    ) : (
                      <button
                        onClick={() => mutatePublish(item?.id)}
                        type="button"
                        className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-green-700 focus:ring-green-800"
                      >
                        Publicar
                      </button>
                    )}
                    <button
                      onClick={() => mutateDelete(item as any)}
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
                  className="px-4 py-4 text-2xl text-center text-white"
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

export default Articles;
