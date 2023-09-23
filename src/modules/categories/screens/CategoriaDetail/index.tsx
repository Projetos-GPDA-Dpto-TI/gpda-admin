import {
  Label,
  Pane,
  TextInput,
  Textarea,
  Button,
  toaster,
} from "evergreen-ui";

import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import Container from "@global-components/Container";
import CustomButton from "@global-components/CustomButton";
import Loading from "@global-components/Loading";
import { queryClient } from "@global-libs/react-query";
import {
  useCreateCategories,
  useGetCategories,
  useUpdateCategories,
} from "@services/categories";
import { keyListCategories } from "@services/categories/keys";
import { ContainerForm, MessageError } from "./styles";

export default function CategoryDetail() {
  const router = useRouter();
  const id = parseInt(router?.query?.id as string, 10);
  const { data, isLoading } = useGetCategories(id, {
    onSuccess: (item) => {
      setValue(`name`, item?.name);
      setValue(`description`, item?.description);
      setValue(`type`, item?.type);
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<typeof data>({
    defaultValues: {
      name: ``,
      description: ``,
      type: 1,
    },
  });

  const { mutate: update, isLoading: isLoadingUptade } = useUpdateCategories({
    onSuccess: async () => {
      await queryClient.invalidateQueries(keyListCategories(0));
      await queryClient.invalidateQueries(keyListCategories(1));
      toaster.success(`Atualizado com sucesso`, { id: `categories` });
      reset({
        name: ``,
        description: ``,
        type: 1,
      });
      router.push(`/categories`);
    },
    onError: () => {
      toaster.danger(`Ocorreu um erro ao atualizar`, { id: `categories` });
      console.log(errors);
    },
  });

  const { mutate: create, isLoading: isLoadingCreate } = useCreateCategories({
    onSuccess: async () => {
      await queryClient.invalidateQueries(keyListCategories(0));
      await queryClient.invalidateQueries(keyListCategories(1));
      toaster.success(`Criado com sucesso`, { id: `categories` });
      reset({
        name: ``,
        description: ``,
        type: 1,
      });
      router.push(`/categories`);
    },
    onError: () => {
      toaster.danger(`Ocorreu um erro ao criar`, { id: `categories` });
    },
  });

  const onSubmit = (values) => {
    values.type = parseInt(values.type as string, 10);

    if (id && id > 0) {
      const value = { ...values, id };
      update(value);
    } else {
      create(values);
    }
  };

  return (
    <Pane>
      <Container title="Categoria">
        {isLoading && <Loading>Carregando...</Loading>}

        {!isLoading && (
          <>
            <Pane display="flex" padding="1rem">
              <ContainerForm onSubmit={handleSubmit(onSubmit)}>
                <Label color="#fff" marginBottom={4}>
                  Nome
                </Label>
                <TextInput
                  width="100%"
                  name="name"
                  height={38}
                  placeholder="Nome"
                  {...register(`name`, { required: true })}
                />
                <MessageError>
                  {errors.name?.type === `required` &&
                    `Este campo é obrigatório`}
                </MessageError>

                <Label color="#fff" marginBottom={4} marginTop="15px">
                  Descrição (Opcional)
                </Label>
                <Textarea
                  height="45px"
                  name="description"
                  placeholder="Descrição"
                  rows={4}
                  {...register(`description`)}
                />

                <Label color="#fff" marginBottom={4} marginTop="15px">
                  Tipo
                </Label>
                <select
                  className="h-10 px-2 font-light text-gray-500 rounded"
                  name="type"
                  {...register(`type`, { required: true })}
                >
                  <option value="1" selected>
                    Curso
                  </option>
                  <option value="2">Post</option>
                </select>
                <MessageError>
                  {errors.type?.type === `required` &&
                    `Este campo é obrigatório`}
                </MessageError>

                <Pane display="flex" marginTop="30px">
                  <Button
                    height={40}
                    marginRight={16}
                    type="button"
                    onClick={() => router.push(`/categories`)}
                  >
                    Cancelar
                  </Button>
                  <CustomButton>
                    {isLoadingUptade || isLoadingCreate ? `SALVANDO` : `SALVAR`}
                  </CustomButton>
                </Pane>
              </ContainerForm>
            </Pane>
          </>
        )}
      </Container>
    </Pane>
  );
}
