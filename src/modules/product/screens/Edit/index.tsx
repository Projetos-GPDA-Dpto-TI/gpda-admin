import Link from "next/link";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import Upload from "@global-components/Upload";
import { Product } from "@entities/Product";
import {
  useCreateProduct,
  useGetProduct,
  useUpdateProduct,
} from "@services/products";

const Home = () => {
  const router = useRouter();
  const id = parseInt(router?.query?.id as string, 10);

  const { data: product } = useGetProduct(id, {
    onSuccess: (item) => {
      setValue(`name`, item.name);
      setValue(`description`, item.description);
      setValue(`price`, item.price);
      setValue(`image`, item.image);
      setValue(`type`, item.type);
      setValue(`image`, item.image);
      setValue(`has_first_steps`, item.has_first_steps);
      setValue(`has_course`, item.has_course);
      setValue(`has_qa`, item.has_qa);
      setValue(`has_report`, item.has_report);
      setValue(`has_wallet`, item.has_wallet);
    },
  });

  const {
    handleSubmit,
    register,
    setValue,
    watch,
    formState: { errors },
  } = useForm<Partial<Product>>({
    defaultValues: {
      name: ``,
      description: ``,
      price: 0,
      image: ``,
      type: 1,
      has_first_steps: false,
      has_course: false,
      has_qa: false,
      has_report: false,
      has_wallet: false,
    },
    mode: `onChange`,
  });

  const watchType = watch(`type`);

  const { mutate: mutateCreate, isLoading: isLoadingCreate } = useCreateProduct(
    {
      onSuccess: async () => {
        router.push(`/products`);
      },
      onError: () => {
        console.log(`error`);
      },
    }
  );

  const { mutate: mutateUpdate, isLoading: isLoadingUpdate } = useUpdateProduct(
    {
      onSuccess: async () => {
        router.push(`/products`);
      },
      onError: () => {
        console.log(`error`);
      },
    }
  );

  const onSubmit = (values) => {
    values.type = parseInt(values.type as string, 10);
    values.price = parseFloat(values.price as string);

    if (id) {
      values.id = id;
      mutateUpdate(values);
    } else {
      mutateCreate(values);
    }
  };

  return (
    <div className="container relative flex flex-col justify-center mx-auto mt-5">
      <Link href={`/products`} passHref>
        <a className="font-medium mx-[152px] mb-8 text-white hover:underline">
          {`<-`} voltar
        </a>
      </Link>
      <h1 className="mx-[152px] text-2xl text-left text-white mb-10">
        {id ? `Editar` : `Criar`} Produto
      </h1>
      <form
        className="flex flex-col items-center justify-center"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <Upload
          field="image"
          data={product?.image}
          setValue={(field, url) => setValue(field, url)}
          title="Imagem Pricipal"
        />
        <div className="w-full max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">Nome</span>
          <input
            className={`${
              errors.name?.type === `required` && `border-red-500`
            } input-indent-sm text-sm w-full bg-[#2d333b] h-10 outline-none rounded mt-2 placeholder-subtitle text-white py-[15px] px-2.5`}
            type="text"
            {...register(`name`, { required: true })}
          />
          <div className="mt-1 text-xs text-danger">
            {errors.name?.type === `required` && `Este campo é obrigatório`}
          </div>
        </div>
        <div className="w-full max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">Descrição</span>
          <textarea
            rows={6}
            className={`${
              errors.description?.type === `required` && `border-red-500`
            } input-indent-sm text-sm w-full bg-[#2d333b] h-auto outline-none rounded mt-2 placeholder-subtitle text-white py-[15px] px-2.5`}
            {...register(`description`, { required: true })}
          ></textarea>
          <div className="mt-1 text-xs text-danger">
            {errors.description?.type === `required` &&
              `Este campo é obrigatório`}
          </div>
        </div>
        <div className="w-full max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">Preço</span>
          <input
            className={`${
              errors.price?.type === `required` && `border-red-500`
            } input-indent-sm text-sm w-full bg-[#2d333b] h-10 outline-none rounded mt-2 placeholder-subtitle text-white py-[15px] px-2.5`}
            type="number"
            {...register(`price`, { required: true })}
          />
          <div className="mt-1 text-xs text-danger">
            {errors.price?.type === `required` && `Este campo é obrigatório`}
          </div>
        </div>
        <div className="w-full flex flex-col max-w-[1224px] mb-6">
          <span className="text-xl font-medium text-white">Tipo</span>
          <select
            className="w-40 h-10 px-2 mt-2 font-light text-gray-500 rounded"
            name="type"
            {...register(`type`, { required: true })}
          >
            <option value="1" selected>
              Combo
            </option>
            <option value="2">Curso</option>
            <option value="3">Alerta</option>
          </select>
          <div className="mt-1 text-xs text-danger">
            {errors.price?.type === `required` && `Este campo é obrigatório`}
          </div>
        </div>
        {parseInt(watchType.toString(), 10) === 1 && (
          <>
            <div className="w-full max-w-[1224px] mb-2">
              <div className="flex items-center mb-4">
                <input
                  id="has_first_steps"
                  type="checkbox"
                  {...register(`has_first_steps`)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
                <label
                  htmlFor="has_first_steps"
                  className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                  Primeiros Passos?
                </label>
              </div>
            </div>
            <div className="w-full max-w-[1224px] mb-2">
              <div className="flex items-center mb-4">
                <input
                  id="has_report"
                  type="checkbox"
                  {...register(`has_report`)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
                <label
                  htmlFor="has_report"
                  className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                  Tem Relatório?
                </label>
              </div>
            </div>
            <div className="w-full max-w-[1224px] mb-2">
              <div className="flex items-center mb-4">
                <input
                  id="has_wallet"
                  type="checkbox"
                  {...register(`has_wallet`)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
                <label
                  htmlFor="has_wallet"
                  className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                  Tem Carteira?
                </label>
              </div>
            </div>
            <div className="w-full max-w-[1224px] mb-2">
              <div className="flex items-center mb-4">
                <input
                  id="has_course"
                  type="checkbox"
                  {...register(`has_course`)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
                <label
                  htmlFor="has_course"
                  className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                  Tem Curso?
                </label>
              </div>
            </div>
            <div className="w-full max-w-[1224px] mb-2">
              <div className="flex items-center mb-4">
                <input
                  id="has_qa"
                  type="checkbox"
                  {...register(`has_qa`)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
                <label
                  htmlFor="has_qa"
                  className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                  Tem Perguntas e Respostas?
                </label>
              </div>
            </div>
          </>
        )}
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

export default Home;
