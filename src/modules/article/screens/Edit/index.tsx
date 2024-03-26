import { useEffect, useState } from "react";
import { toaster } from "evergreen-ui";
import Link from "next/link";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import Upload from "@global-components/Upload";
import { Article } from "@entities/Article";
import {
  useGetArticle,
  useCreateArticle,
  useUpdateArticle,
} from "@services/articles";
import { useListCategories } from "@services/categories";

const EditArticle = () => {
  const router = useRouter();
  const id = parseInt(router?.query?.id as string, 10);
  const [content, setContent] = useState(``);
  const [data, setData] = useState([{ children: [{ text: `` }] }]);

  const { data: categories } = useListCategories(2);

  const { data: article } = useGetArticle(id, {
    onSuccess: (item) => {

      setValue(`title`, item.title);
      setValue(`short_description`, item.short_description);
      setValue(`slug`, item.slug);
      setValue(`section`, item.section);
      setValue(`image`, item.image);
      setValue(`category_id`, item.category_id);

      if (item.data) {
        setData(JSON.parse(item.data));
      }

      if (item.content)
      setContent(item.content);
    },
  });

  useEffect(() => {
    if (!id) {
      setData([{ children: [{ text: `` }] }]);
    }
  }, [id]);

  const {
    handleSubmit,
    register,
    setValue,
    formState: { errors },
  } = useForm<Partial<Article>>({
    defaultValues: {
      title: ``,
      content: ``,
      short_description: ``,
      slug: ``,
      tags: ``,
      image: ``,
      section: 1,
      category_id: undefined,
    },
    mode: `onChange`,
  });

  const { mutate: mutateCreate, isLoading: isLoadingCreate } = useCreateArticle(
    {
      onSuccess: async () => {
        if (router.query?.redirectUrl) {
          router.push(router.query.redirectUrl as string);
        } else {
          router.push(`/articles`);
        }
      },
      onError: (err) => {
        if (err?.response?.data) {
          toaster.danger(err.response.data.message, { id: `groups` });
        }
      },
    }
  );

  const { mutate: mutateUpdate, isLoading: isLoadingUpdate } = useUpdateArticle(
    {
      onSuccess: async () => {
        if (router.query?.redirectUrl) {
          router.push(router.query.redirectUrl as string);
        } else {
          router.push(`/articles`);
        }
      },
      onError: (err) => {
        if (err?.response?.data) {
          toaster.danger(err.response.data.message, { id: `groups` });
        }
      },
    }
  );

  const onSubmit = (values) => {
    values.section = parseInt(values.section as string, 10);
    values.category_id = parseInt(values.category_id as string, 10);

    if (content) {
      values.content = content;
    }
    if (data) {
      values.data = JSON.stringify(data);
    }

    if (id) {
      values.id = id;
      mutateUpdate(values);
    } else {
      mutateCreate(values);
    }
  };

  return (
    <div className="container relative flex flex-col items-center justify-center mx-auto mt-5 mb-20">
      <div className="max-w-[1224px] px-6 w-full ">
        <Link href={`/articles`} passHref>
          <a className="!mt-10 font-medium text-white  hover:underline">
            {`<-`} voltar
          </a>
        </Link>
        <h1 className="my-6 text-2xl text-left text-white md:my-10 ">
          {id ? `Editar` : `Criar`} Notícia
        </h1>
      </div>

      <form
        className="flex flex-col items-center justify-center w-full"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <Upload
          field="image"
          data={article?.image}
          setValue={(field, url) => setValue(field, url)}
          title="Imagem Pricipal"
        />
        <div className="w-full px-6 max-w-[1224px] mb-6">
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
        <div className="w-full px-6 max-w-[1224px] mb-6">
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
        <div className="w-full px-6 max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">
            Slug (URL){` `}
            <span className="text-base text-gray-300">
              *não pode ter espaço e caracteres especiais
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
        <div className="w-full px-6 max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">Seção</span>
          <select
            {...register(`section`)}
            className="mt-2 border text-sm rounded-lg block w-full p-2.5 bg-[#2d333b] border-gray-600 placeholder-gray-400 text-white "
          >
            <option value="1" selected>
              Default
            </option>
            <option value="2">Popular</option>
            <option value="3">HighLight</option>
          </select>
        </div>
        <div className="w-full px-6 max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">Categoria</span>
          <select
            {...register(`category_id`, { required: true })}
            className="mt-2 border text-sm rounded-lg block w-full p-2.5 bg-[#2d333b] border-gray-600 placeholder-gray-400 text-white "
          >
            <option value="" selected>
              Selecione categoria...
            </option>
            {categories?.map((category) => (
              <option key={category?.id} value={category?.id}>
                {category?.name}
              </option>
            ))}
          </select>
          <div className="mt-1 text-xs text-danger">
            {errors.category_id?.type === `required` &&
              `Este campo é obrigatório`}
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

export default EditArticle;
