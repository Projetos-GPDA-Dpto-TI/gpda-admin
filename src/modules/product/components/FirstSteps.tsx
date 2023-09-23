import { useEffect } from "react";
import { toaster } from "evergreen-ui";
import { ArrowCircleDown, ArrowCircleUp } from "styled-icons/material-outlined";
import { usePostItem } from "@global-stores/usePostItem";
import { queryClient } from "@global-libs/react-query";
import { Product } from "@entities/Product";
import {
  useDeletePost,
  useListPosts,
  usePublishPost,
  useUnPublishPost,
  useUpdatePost,
} from "@services/posts";
import { keyListPosts } from "@services/posts/keys";

type Prop = {
  product: Partial<Product>;
};

export default function FirstSteps({ product }: Prop) {
  const { data } = useListPosts({ type: `2` }, `order-asc`);
  const setPostItem = usePostItem((state) => state.setPostItem);
  const setShowPostItem = usePostItem((state) => state.setShowPostItem);
  const showPostItem = usePostItem((state) => state.show);

  useEffect(() => {
    if (!showPostItem) {
      queryClient.invalidateQueries(keyListPosts(`2`));
    }
  }, [showPostItem]);

  const { mutate: mutateUpdate } = useUpdatePost({
    onSuccess: async () => {
      return queryClient.invalidateQueries(keyListPosts(`2`));
    },
    onError: (err) => {
      if (err?.response?.data) {
        toaster.danger(err.response.data.message, { id: `groups` });
      }
    },
  });

  const { mutate: mutatePublish } = usePublishPost({
    onSuccess: async () => {
      await queryClient.invalidateQueries(keyListPosts(`2`), {
        active: true,
      });
      toaster.success(`Publicado com sucesso`, { id: `groups` });
    },
    onError: (err) => {
      if (err?.response?.data) {
        toaster.danger(err.response.data.message, { id: `groups` });
      } else {
        toaster.danger(`Erro ao publicar`, { id: `groups` });
      }
    },
  });

  const { mutate: mutateUnpublish } = useUnPublishPost({
    onSuccess: async () => {
      await queryClient.invalidateQueries(keyListPosts(`2`), {
        active: true,
      });
      toaster.success(`Despublicado com sucesso`, { id: `groups` });
    },
    onError: (err) => {
      if (err?.response?.data) {
        toaster.danger(err.response.data.message, { id: `groups` });
      } else {
        toaster.danger(`Erro ao despublicar`, { id: `groups` });
      }
    },
  });

  const { mutate: mutateDelete } = useDeletePost({
    onSuccess: async () => {
      await queryClient.invalidateQueries(keyListPosts(`2`), {
        active: true,
      });
      toaster.success(`Deletado com sucesso`, { id: `groups` });
    },
    onError: (err) => {
      if (err?.response?.data) {
        toaster.danger(err.response.data.message, { id: `groups` });
      } else {
        toaster.danger(`Erro ao deletar`, { id: `groups` });
      }
    },
  });

  async function onMove(current, next) {
    await Promise.all([mutateUpdate(current), mutateUpdate(next)]);
  }

  return (
    <div className="flex flex-col p-4 mt-2 bg-gray-800 rounded-lg">
      <div className="flex">
        <button
          onClick={() => {
            setShowPostItem(true);
            setPostItem({
              type: 2,
              product_id: product?.id,
            });
          }}
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 mb-2"
        >
          Criar Post
        </button>
      </div>
      <div className="flex flex-col mt-6">
        {data?.map((item, idx) => (
          <div key={item.id} className="flex items-center w-full">
            <div className="flex min-w-[6rem] mr-2 space-x-1">
              {idx > 0 && (
                <ArrowCircleUp
                  onClick={() =>
                    onMove(
                      { order: idx - 1, id: item.id },
                      { order: idx, id: data[idx - 1].id }
                    )
                  }
                  className="cursor-pointer"
                  size={40}
                  color="#fff"
                />
              )}
              {idx !== data?.length - 1 && (
                <ArrowCircleDown
                  onClick={() => {
                    onMove(
                      { order: idx + 1, id: item.id },
                      { order: idx, id: data[idx + 1].id }
                    );
                  }}
                  className="cursor-pointer"
                  size={40}
                  color="#fff"
                />
              )}
            </div>
            <div className="flex flex-col w-full p-4 my-2 bg-gray-700 border-gray-500 rounded border-1">
              <h3 className="text-xl text-white">
                {item.order} - {item.title}
              </h3>
              <p className="text-sm text-gray-300">{item.short_description}</p>
            </div>
            <div className="flex ml-6 space-x-4 min-w-[19rem]">
              <button
                onClick={() => {
                  setShowPostItem(true);
                  setPostItem(item);
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:ring-blue-300"
              >
                Editar
              </button>
              {item.published_at ? (
                <button
                  onClick={() => mutateUnpublish(item.id)}
                  type="button"
                  className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-green-700 focus:ring-green-800"
                >
                  Despublicar
                </button>
              ) : (
                <button
                  onClick={() => mutatePublish(item.id)}
                  type="button"
                  className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-green-700 focus:ring-green-800"
                >
                  Publicar
                </button>
              )}
              <button
                onClick={() => mutateDelete(item)}
                type="button"
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg focus:outline-none focus:ring-4 hover:bg-red-700 focus:ring-red-900"
              >
                Deletar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
