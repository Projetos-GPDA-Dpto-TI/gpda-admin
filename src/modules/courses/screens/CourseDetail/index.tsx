import { useEffect, useState } from "react";
import {
  Label,
  Pane,
  TextInput,
  Textarea,
  Button,
  Combobox,
  Checkbox,
  DownloadIcon,
  Tooltip,
  toaster,
} from "evergreen-ui";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import CustomButton from "@global-components/CustomButton";
import Loading from "@global-components/Loading";
import Upload from "@global-components/Upload";
import { queryClient } from "@global-libs/react-query";
import { useListCategories } from "@services/categories";
import {
  useCreateCourses,
  useGetCourses,
  useUpdateCourses,
} from "@services/courses";
import { keyListCourses } from "@services/courses/keys";
import { CourseProps } from "@services/courses/types";
import { useListProducts } from "@services/products";
import { Container, Box, MessageError, ContainerForm } from "./styles";

export default function CourseDetail() {
  const router = useRouter();
  const id = parseInt(router?.query?.id as string, 10);
  const productId = parseInt(router?.query?.product_id as string, 10);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CourseProps>({
    defaultValues: {
      title: ``,
      description: ``,
      image: ``,
      price: 0,
      category_id: 0,
      product_id: productId || 0,
      video: ``,
      what_learn: ``,
      visible: true,
    },
  });

  const { data, isLoading } = useGetCourses(id);

  useEffect(() => {
    setValue(`title`, data?.title);
    setValue(`description`, data?.description);
    setValue(`image`, data?.image);
    setValue(`price`, data?.price);
    setValue(`category_id`, data?.category_id);
    setValue(`product_id`, data?.product_id);
    setValue(`video`, data?.video);
    setValue(`visible`, data?.visible);
    setValue(`what_learn`, data?.what_learn);
  }, [data]);

  const categories = useListCategories(1);
  const { data: products } = useListProducts();

  useEffect(() => {
    if (id === 0) {
      setValue(`product_id`, productId || 0);
    }
  }, [id, productId, products]);

  const [isVisible, setIsVisible] = useState(data?.visible);

  const { mutate: update, isLoading: isLoadingUptade } = useUpdateCourses({
    onSuccess: async () => {
      queryClient.refetchQueries(keyListCourses());
      toaster.success(`Atualizado com sucesso`, { id: `courses` });
      router.push(`/courses`);
    },
    onError: () => {
      toaster.danger(`Ocorreu um erro ao atualizar`, { id: `courses` });
      console.log(errors);
    },
  });

  const { mutate: create, isLoading: isLoadingCreate } = useCreateCourses({
    onSuccess: async () => {
      await queryClient.invalidateQueries(keyListCourses());
      toaster.success(`Criado com sucesso`, { id: `courses` });
      reset({
        title: ``,
        description: ``,
        image: ``,
        price: 0,
        category_id: 0,
        product_id: 0,
        video: ``,
        what_learn: ``,
        visible: true,
      });
      router.push(`/courses`);
    },
    onError: () => {
      toaster.danger(`Ocorreu um erro ao criar`, { id: `courses` });
    },
  });

  const onSubmit = (values) => {
    values = { ...values, price: parseFloat(values.price) };
    if (id && id > 0) {
      const value = { ...values, id };
      update(value);
    } else {
      create(values);
    }
  };

  return (
    <Pane>
      <Box>
        {isLoading && <Loading>Carregando...</Loading>}

        {!isLoading && (
          <>
            <Label fontSize="2rem" padding="1.5rem">
              Informações do curso
            </Label>

            <Pane
              display="flex"
              padding="1.5rem"
              marginTop="20px"
              paddingBottom={0}
            >
              <Container onSubmit={handleSubmit(onSubmit)}>
                <Pane display="flex" className="mb-8 space-x-6">
                  <Upload
                    field="image"
                    data={data?.image}
                    setValue={(field, url) => setValue(field, url)}
                    title="Imagem Pricipal"
                  />
                </Pane>

                <ContainerForm>
                  <Label marginTop="15px">Categoria</Label>
                  <Combobox
                    width="50%"
                    openOnFocus
                    height={38}
                    initialSelectedItem={
                      categories?.data?.find(
                        (item) => item.id === data?.category_id
                      )?.name
                    }
                    onChange={(e) => {
                      const category_id = categories?.data?.find(
                        (item) => item.name === e
                      )?.id;
                      setValue(`category_id`, category_id);
                    }}
                    items={categories?.data?.map((item) => item?.name) || []}
                    placeholder="Selecione a categoria"
                  />

                  <Label marginTop="15px">Produto</Label>
                  <Combobox
                    width="50%"
                    openOnFocus
                    height={38}
                    selectedItem={
                      products?.find(
                        (item) => item.id === data?.product_id || productId
                      )?.name
                    }
                    initialSelectedItem={
                      products?.find(
                        (item) => item.id === data?.product_id || productId
                      )?.name
                    }
                    onChange={(e) => {
                      const product_id = products?.find(
                        (item) => item.name === e
                      )?.id;
                      setValue(`product_id`, product_id);
                    }}
                    items={products?.map((item) => item?.name) || []}
                    placeholder="Selecione um produto"
                  />

                  <Label marginTop="15px">Título</Label>
                  <TextInput
                    name="title"
                    width={`100%`}
                    height={38}
                    {...register(`title`, { required: true })}
                  />
                  <MessageError>
                    {errors.title?.type === `required` &&
                      `Este campo é obrigatório`}
                  </MessageError>

                  <div className="flex mt-2">
                    <Upload
                      field="vd"
                      data={data?.video}
                      setValue={(url) => setValue(`video`, url)}
                      acceptType="video"
                      title="Video Introdução (opcional)"
                    />
                    <Tooltip content="Download">
                      <DownloadIcon
                        marginTop="2rem"
                        marginLeft="2rem"
                        size={32}
                        cursor="pointer"
                        color="#1070CA"
                      />
                    </Tooltip>
                  </div>

                  <Label marginTop="15px">Descrição</Label>
                  <Textarea
                    height="45px"
                    name="description"
                    rows={4}
                    {...register(`description`, { required: true })}
                  />
                  <MessageError>
                    {errors.description?.type === `required` &&
                      `Este campo é obrigatório`}
                  </MessageError>

                  <Label marginTop="15px">O que você vai aprender?</Label>
                  <Textarea
                    height="45px"
                    name="what_learn"
                    rows={4}
                    {...register(`what_learn`)}
                  />

                  <Label marginTop="15px">Preço</Label>
                  <TextInput
                    name="price"
                    type="number"
                    width="50%"
                    min={0}
                    step={0.01}
                    height={38}
                    {...register(`price`, { required: true })}
                  />
                  <MessageError>
                    {errors.price?.type === `required` &&
                      `Este campo é obrigatório`}
                  </MessageError>

                  <Checkbox
                    label="Deixar conteúdo visível"
                    name="visible"
                    checked={isVisible}
                    onChange={() => {
                      setValue(`visible`, !isVisible);
                      setIsVisible(!isVisible);
                    }}
                  />

                  <Pane display="flex" marginTop="30px">
                    <Button
                      height={40}
                      marginRight={16}
                      type="button"
                      onClick={() => router.push(`/courses`)}
                    >
                      Cancelar
                    </Button>
                    <CustomButton>
                      {isLoadingCreate || isLoadingUptade
                        ? `SALVANDO`
                        : `SALVAR`}
                    </CustomButton>
                  </Pane>
                </ContainerForm>
              </Container>
            </Pane>
          </>
        )}
      </Box>
    </Pane>
  );
}
