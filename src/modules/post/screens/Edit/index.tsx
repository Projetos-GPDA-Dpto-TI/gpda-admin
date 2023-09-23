import { useEffect, useState } from "react";
import { toaster } from "evergreen-ui";
import Link from "next/link";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import Upload from "@global-components/Upload";
import { usePostItem } from "@global-stores/usePostItem";
import { Post } from "@entities/Post";
import { useGetPost, useCreatePost, useUpdatePost } from "@services/posts";
import { useListProducts } from "@services/products";
import Editor from "@article/screens/Edit/components/Editor";

type Props = {
  item: Partial<Post>;
  external: boolean;
};

const EditPost = ({ item, external }: Props) => {
  const router = useRouter();
  const setShowPostItem = usePostItem((state) => state.setShowPostItem);
  const id = external ? item?.id : parseInt(router?.query?.id as string, 10);
  const [content, setContent] = useState(``);
  const [data, setData] = useState(null);
  const [contentError, setContentError] = useState(false);

  const { data: products } = useListProducts();

  const { data: post } = useGetPost(id, {
    onSuccess: (value) => {
      setValue(`title`, value.title);
      setValue(`short_description`, value.short_description);
      setValue(`slug`, value.slug);
      setValue(`type`, value.type);
      setValue(`content_type`, value.content_type);
      setValue(`link`, value.link);
      setValue(`image`, value.image);
      setValue(`product_id`, value.product_id);
      setContent(value.content);
      setData(JSON.parse(value.data));
    },
  });

  useEffect(() => {
    if (!id) {
      setData([{ children: [{ text: `` }] }]);
      setValue(`type`, item?.type || 1);
      setValue(`product_id`, item?.product_id || null);
    }
  }, [id, item]);

  const {
    handleSubmit,
    register,
    setValue,
    watch,
    formState: { errors },
  } = useForm<Partial<Post>>({
    defaultValues: {
      title: ``,
      content: ``,
      short_description: ``,
      slug: ``,
      image: ``,
      link: ``,
      type: item?.type || null,
      content_type: 1,
      product_id: item?.product_id || null,
    },
    mode: `onChange`,
  });

  const watchContentType = watch(`content_type`);

  const { mutate: mutateCreate, isLoading: isLoadingCreate } = useCreatePost({
    onSuccess: async () => {
      if (item || external) {
        setShowPostItem(false);
      } else {
        router.push(`/posts`);
      }
    },
    onError: (err) => {
      if (err?.response?.data) {
        toaster.danger(err.response.data.message, { id: `groups` });
      }
    },
  });

  const { mutate: mutateUpdate, isLoading: isLoadingUpdate } = useUpdatePost({
    onSuccess: async () => {
      if (item || external) {
        setShowPostItem(false);
      } else {
        router.push(`/posts`);
      }
    },
    onError: (err) => {
      if (err?.response?.data) {
        toaster.danger(err.response.data.message, { id: `groups` });
      }
    },
  });

  const onSubmit = (values) => {
    if (!content || !data) {
      setContentError(true);
      return;
    }

    values.content_type = parseInt(values.content_type as string, 10);
    values.type = parseInt(values.type as string, 10);
    if (values.product_id) {
      values.product_id = parseInt(values.product_id as string, 10);
    } else {
      delete values.product_id;
    }

    if (content) {
      values.content = content;
    }
    if (data) {
      values.data = JSON.stringify(data);
    }

    if (values.content_type === 1) {
      delete values.link;
    }

    if (id) {
      values.id = id;
      mutateUpdate(values);
    } else {
      mutateCreate(values);
    }
  };

  return (
    <div
      className={`container relative flex flex-col pb-6 justify-center mx-auto bg-background ${
        external ? `mt-0 px-8` : `mt-5 px-0`
      }`}
    >
      {!external && (
        <Link href={`/articles`} passHref>
          <a className="font-medium mx-[152px] mb-8 text-white hover:underline">
            {`<-`} voltar
          </a>
        </Link>
      )}
      <h1 className="mx-[152px] text-2xl text-left text-white mb-10">
        {id ? `Editar` : `Criar`} Post
      </h1>
      <form
        className="flex flex-col items-center justify-center"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <Upload
          field="image"
          data={post?.image}
          setValue={(field, url) => setValue(field, url)}
          title="Imagem Pricipal"
        />
        <div className="w-full max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">Título</span>
          <input
            className={`${
              errors.title?.type === `required` && `border-red-500`
            } input-indent-sm text-sm w-full bg-[#2d333b] h-10 outline-none rounded mt-2 placeholder-subtitle text-white py-[15px] px-2.5`}
            type="text"
            {...register(`title`, { required: true })}
          />
          <div className="mt-1 text-xs text-danger">
            {errors.title?.type === `required` && `Este campo é obrigatório`}
          </div>
        </div>
        <div className="w-full max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">
            Descrição curta
          </span>
          <input
            className={`${
              errors.short_description?.type === `required` && `border-red-500`
            } input-indent-sm text-sm w-full bg-[#2d333b] h-10 outline-none rounded mt-2 placeholder-subtitle text-white py-[15px] px-2.5`}
            type="text"
            {...register(`short_description`, { required: true })}
          />
          <div className="mt-1 text-xs text-danger">
            {errors.short_description?.type === `required` &&
              `Este campo é obrigatório`}
          </div>
        </div>
        <div className="w-full max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">
            Slug (URL){` `}
            <span className="text-base text-gray-300">
              *não pode ter espaço
            </span>
          </span>
          <input
            className={`${
              errors.slug?.type === `required` && `border-red-500`
            } input-indent-sm text-sm w-full bg-[#2d333b] h-10 outline-none rounded mt-2 placeholder-subtitle text-white py-[15px] px-2.5`}
            type="text"
            {...register(`slug`, { required: true })}
          />
          <div className="mt-1 text-xs text-danger">
            {errors.slug?.type === `required` && `Este campo é obrigatório`}
          </div>
        </div>
        <div className="w-full max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">Tipo</span>
          <select
            {...register(`type`)}
            className="mt-2 border text-sm rounded-lg block w-full p-2.5 bg-[#2d333b] border-gray-600 placeholder-gray-400 text-white "
          >
            <option value="1">Relatório</option>
            <option value="2">Primeiros Passos</option>
            <option value="3">Perguntas e Respostas</option>
          </select>
        </div>
        <div className="w-full max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">Conteudo Tipo</span>
          <select
            {...register(`content_type`)}
            className="mt-2 border text-sm rounded-lg block w-full p-2.5 bg-[#2d333b] border-gray-600 placeholder-gray-400 text-white "
          >
            <option value="1" selected>
              Texto
            </option>
            <option value="2">Link</option>
          </select>
        </div>
        {parseInt(watchContentType.toString(), 10) === 2 && (
          <div className="w-full max-w-[1224px] mb-6">
            <span className="text-xl font-medium text-white">Link</span>
            <input
              className={`${
                errors.link?.type === `required` && `border-red-500`
              } input-indent-sm text-sm w-full bg-[#2d333b] h-10 outline-none rounded mt-2 placeholder-subtitle text-white py-[15px] px-2.5`}
              type="text"
              {...register(`link`, { required: true })}
            />
            <div className="mt-1 text-xs text-danger">
              {errors.link?.type === `required` && `Este campo é obrigatório`}
            </div>
          </div>
        )}
        <div className="w-full max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">Produto</span>
          <select
            {...register(`product_id`)}
            className="mt-2 border text-sm rounded-lg block w-full p-2.5 bg-[#2d333b] border-gray-600 placeholder-gray-400 text-white"
          >
            <option value="" selected>
              Selecione produto...
            </option>
            {products?.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-6">
          <span className="text-xl font-medium text-white">Conteúdo</span>
          <div className="w-[1224px] mt-2 border border-solid border-[#444c56]">
            {Boolean(data) && (
              <Editor
                data={data}
                setContent={setContent}
                setDataPost={setData}
              />
            )}
          </div>
          <div className="mt-1 text-xs text-danger">
            {Boolean(contentError) && `Este campo é obrigatório`}
          </div>
        </div>
        <button
          disabled={isLoadingCreate || isLoadingUpdate}
          type="submit"
          className="w-full h-10 max-w-xs mt-6 text-sm text-white bg-blue-700 rounded-md outline-none cursor-pointer hover:opacity-90 focus:ring-4 focus:outline-none focus:ring-blue-300 font-semi-bold"
        >
          {isLoadingCreate || isLoadingUpdate ? `Salvando...` : `Salvar`}
        </button>
      </form>
    </div>
  );
};

export default EditPost;
