import { useEffect, useReducer } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useToast } from "@global-stores/useToast";
import { queryClient } from "@global-libs/react-query";
import {
  useDeletePost,
  useListPosts,
  usePublishPost,
  useUnPublishPost,
} from "@services/posts";
import { keyListPosts } from "@services/posts/keys";

const Articles = () => {
  const router = useRouter();
  const [filterValues, setFilterValues] = useReducer(
    (state, newState) => ({ ...state, ...newState }),
    {
      type: ``,
      contentType: ``,
    }
  );

  const { data } = useListPosts(filterValues);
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

  const { mutate: mutatePublish } = usePublishPost({
    onSuccess: async () => {
      setToastInfo({
        id: `articles`,
        title: `success`,
        message: `Publicado com sucesso`,
        positions: `topCenter`,
        swipeDirection: `up`,
      });
      setIsToastShown(true);
      await queryClient.invalidateQueries(keyListPosts(), {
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

  const { mutate: mutateUnpublish } = useUnPublishPost({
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
      await queryClient.invalidateQueries(keyListPosts(), {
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

  const { mutate: mutateDelete } = useDeletePost({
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
      await queryClient.invalidateQueries(keyListPosts(), {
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

  const getPostType = (type) => {
    switch (type) {
      case 1:
        return `Relatório`;
      case 2:
        return `Primeiros Passos`;
      case 3:
        return `QA`;
    }
  };

  const getPostContentType = (type) => {
    switch (type) {
      case 1:
        return `Texto`;
      case 2:
        return `Link`;
    }
  };

  const onFilter = (e) => {
    const { name, value } = e.target;
    setFilterValues({ [name]: value });
  };

  return (
    <div className="container relative flex flex-col justify-center px-4 mx-auto mt-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl text-white">Posts</h1>
        <Link href={`/posts/0`} passHref>
          <a className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
            Criar Post
          </a>
        </Link>
      </div>
      <div className="flex mb-2">
        <div className="flex flex-col">
          <h2 className="mb-2 text-white">Tipo</h2>
          <div className="flex items-center">
            <select
              name="type"
              onChange={onFilter}
              value={filterValues.type}
              className="bg-white rounded-lg text-sm px-5 py-2.5 mr-2 mb-2"
            >
              <option value="" selected>
                Selecionar...
              </option>
              <option value="1">Relatório</option>
              <option value="2">Primeiros Passos</option>
              <option value="3">QA</option>
            </select>
          </div>
        </div>
        <div className="flex flex-col">
          <h2 className="mb-2 text-white">Tipo Conteúdo</h2>
          <div className="flex items-center">
            <select
              name="contentType"
              onChange={onFilter}
              value={filterValues.contentType}
              className="bg-white rounded-lg text-sm px-5 py-2.5 mr-2 mb-2"
            >
              <option value="" selected>
                Selecionar...
              </option>
              <option value="1">Texto</option>
              <option value="2">Link</option>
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
                Tipo
              </th>
              <th scope="col" className="px-4 py-3">
                Tipo Conteúdo
              </th>
              <th scope="col" className="px-4 py-3">
                Produto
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
            {data?.map((post) => (
              <tr key={post.id} className="bg-gray-800 border-gray-700">
                <td className="px-4 py-4 text-white">{post.slug}</td>
                <td className="px-4 py-4 text-white">
                  {getDate(post.created_at)}
                </td>
                <td className="px-4 py-4 text-white">{post.title}</td>
                <td className="px-4 py-4 text-white">
                  {getDate(post.published_at)}
                </td>
                <td className="px-4 py-4 text-white">
                  {getPostType(post.type)}
                </td>
                <td className="px-4 py-4 text-white">
                  {getPostContentType(post.content_type)}
                </td>
                <td className="px-4 py-4 text-white">{post.product?.name}</td>
                <td className="px-4 py-4 text-white">{post.author.name}</td>
                <td className="px-2 py-4 text-right text-white">
                  <div className="flex items-center justify-center space-x-4">
                    <Link href={`/posts/${post.id}`} passHref>
                      <a className="px-4 py-2 text-sm font-medium text-white bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-gray-700 hover:border-gray-600 focus:ring-gray-700">
                        Editar
                      </a>
                    </Link>
                    {post.published_at ? (
                      <button
                        onClick={() => mutateUnpublish(post.id)}
                        type="button"
                        className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-green-700 focus:ring-green-800"
                      >
                        Despublicar
                      </button>
                    ) : (
                      <button
                        onClick={() => mutatePublish(post.id)}
                        type="button"
                        className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-green-700 focus:ring-green-800"
                      >
                        Publicar
                      </button>
                    )}
                    <button
                      onClick={() => mutateDelete(post)}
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
